"""ORBITAL Stage 5 — export the finished Stage 4 satellite to glTF 2.0 / GLB.

Blender 5.2.2 LTS. This script starts from the saved Stage 4 .blend and does
not invoke modelling scripts, alter satellite geometry/materials, apply object
transforms, rename model objects, or overwrite prior stage files.

Default Stage 4 input: blender/output/orbital_satellite_stage4.blend
Fallback input:        assests/orbital_satellite_stage4.blend
Optional overrides:
  ORBITAL_STAGE4_BLEND  explicit Stage 4 project path
  ORBITAL_OUTPUT_DIR    output directory (default: blender/output)
"""

import json
import math
import os
import struct
import bpy


# ---------------------------------------------------------------------------
# Paths and Stage 4 input
# ---------------------------------------------------------------------------

PREFIX = "ORBITAL | "
SCENE_NAME = "ORBITAL_Stage1_Inspection"
SPACECRAFT_COLLECTION_NAME = PREFIX + "Spacecraft"
SATELLITE_ROOT_NAME = PREFIX + "Satellite Root"


def script_directory():
    """Return a real script folder, ignoring Blender's pseudo embedded paths."""
    def usable_script_path(path):
        if not path:
            return None
        absolute = os.path.abspath(bpy.path.abspath(path))
        parent = os.path.dirname(absolute)
        # Text Editor datablocks may expose a pseudo-path like
        # satellite.blend/script.py. Its parent is a file, not a directory.
        if os.path.isfile(parent):
            return None
        return parent if os.path.isdir(parent) else None

    path = globals().get("__file__")
    resolved = usable_script_path(path)
    if resolved:
        return resolved
    for text in bpy.data.texts:
        if text.name == "orbital_satellite_stage5_export.py" and text.filepath:
            resolved = usable_script_path(text.filepath)
            if resolved:
                return resolved
    return None


SCRIPT_DIR = script_directory()
if SCRIPT_DIR:
    DEFAULT_OUTPUT_DIR = os.path.join(SCRIPT_DIR, "output")
else:
    # When running a packed Text datablock, use the currently open project's
    # containing output folder rather than appending \output to a .blend file.
    current_blend = bpy.data.filepath
    blend_directory = os.path.dirname(bpy.path.abspath(current_blend)) if current_blend else os.getcwd()
    folder_name = os.path.basename(blend_directory).lower()
    if folder_name in {"output", "blender_output"}:
        DEFAULT_OUTPUT_DIR = blend_directory
        SCRIPT_DIR = os.path.dirname(blend_directory)
    else:
        blender_subdir = os.path.join(blend_directory, "blender")
        if os.path.isdir(blender_subdir):
            SCRIPT_DIR = blender_subdir
            DEFAULT_OUTPUT_DIR = os.path.join(blender_subdir, "output")
        else:
            SCRIPT_DIR = blend_directory
            DEFAULT_OUTPUT_DIR = os.path.join(blend_directory, "output")

OUTPUT_DIR = os.path.abspath(os.path.expanduser(
    os.environ.get("ORBITAL_OUTPUT_DIR", DEFAULT_OUTPUT_DIR)
))
stage4_override = os.environ.get("ORBITAL_STAGE4_BLEND")
stage4_candidates = (
    [os.path.abspath(os.path.expanduser(stage4_override))]
    if stage4_override else [
        os.path.join(OUTPUT_DIR, "orbital_satellite_stage4.blend"),
        os.path.join(os.path.dirname(SCRIPT_DIR), "assests", "orbital_satellite_stage4.blend"),
        os.path.join(os.path.dirname(SCRIPT_DIR), "assets", "orbital_satellite_stage4.blend"),
    ]
)
STAGE4_BLEND = next((path for path in stage4_candidates if os.path.isfile(path)), stage4_candidates[0])
GLB_PATH = os.path.join(OUTPUT_DIR, "orbital_satellite_final.glb")
MANIFEST_PATH = os.path.join(OUTPUT_DIR, "orbital_satellite_manifest.json")
EXPORT_READY_BLEND = os.path.join(OUTPUT_DIR, "orbital_satellite_stage5_export_ready.blend")
os.makedirs(OUTPUT_DIR, exist_ok=True)

if not os.path.isfile(STAGE4_BLEND):
    raise FileNotFoundError(
        "Stage 5 requires the existing Stage 4 project and will not rebuild it. "
        f"Expected input: {STAGE4_BLEND}. Generate Stage 4 first or set ORBITAL_STAGE4_BLEND."
    )

print(f"Loading Stage 4 source project: {STAGE4_BLEND}")
bpy.ops.wm.open_mainfile(filepath=STAGE4_BLEND)
SCENE = bpy.data.scenes.get(SCENE_NAME)
SATELLITE_ROOT = bpy.data.objects.get(SATELLITE_ROOT_NAME)
SPACECRAFT_COLLECTION = bpy.data.collections.get(SPACECRAFT_COLLECTION_NAME)
if SCENE is None or SATELLITE_ROOT is None or SPACECRAFT_COLLECTION is None:
    raise RuntimeError(
        "Stage 4 project is missing its expected scene, satellite root, or spacecraft collection. "
        f"scene={SCENE is not None}, root={SATELLITE_ROOT is not None}, "
        f"spacecraft_collection={SPACECRAFT_COLLECTION is not None}."
    )
if bpy.context.window:
    bpy.context.window.scene = SCENE


# ---------------------------------------------------------------------------
# Gather spacecraft collection contents only; render rig is excluded by design.
# ---------------------------------------------------------------------------

def collection_objects_recursive(collection, collection_path=()):
    """Return linked objects plus their collection-path memberships."""
    entries = []
    path = collection_path + (collection.name,)
    for obj in collection.objects:
        entries.append((obj, path))
    for child in collection.children:
        # The Stage 4 camera/light rig is a sibling of the spacecraft collection,
        # not a descendant, and is therefore not traversed into this export set.
        entries.extend(collection_objects_recursive(child, path))
    return entries


linked_entries = collection_objects_recursive(SPACECRAFT_COLLECTION)
collection_paths = {}
for obj, path in linked_entries:
    collection_paths.setdefault(obj.name, []).append(path)

# Include every linked mesh and empty in the spacecraft assembly, even if a
# future model object is not parented. This preserves both geometry and component
# pivots while keeping render cameras/lights out of the selection.
export_objects = sorted(
    {obj.name: obj for obj, _ in linked_entries
     if obj.type in {"MESH", "EMPTY"}}.values(),
    key=lambda obj: obj.name,
)
if not export_objects:
    raise RuntimeError("No mesh or empty objects were found under the spacecraft collection.")

# Confirm important independently animatable systems before export.
expected_roots = {
    "Solar_Array_Left": PREFIX + "Solar Array Left",
    "Solar_Array_Right": PREFIX + "Solar Array Right",
    "Optical_Payload": PREFIX + "Optical Telescope Assembly",
    "Communication_Antenna": PREFIX + "High Gain Antenna Assembly",
    "Star_Tracker_A": PREFIX + "Star Tracker A",
    "Thruster_Assembly": PREFIX + "Thruster Assembly -1_-1",
}
missing_components = [alias for alias, object_name in expected_roots.items()
                      if bpy.data.objects.get(object_name) is None]
for alias in missing_components:
    print(f"WARNING: expected component root missing: {alias} ({expected_roots[alias]})")

scene_object_names = {obj.name for obj in SCENE.objects}
unlinked_components = [obj.name for obj in export_objects if obj.name not in scene_object_names]
if unlinked_components:
    print("WARNING: collection objects not linked in the active inspection scene: "
          + ", ".join(unlinked_components))


# ---------------------------------------------------------------------------
# Non-destructive mesh and material inspection
# ---------------------------------------------------------------------------

def component_category(obj):
    name = obj.name.lower()
    paths = collection_paths.get(obj.name, [])
    collection_names = [part.lower() for path in paths for part in path]
    if "solar array left" in name or any("solar array left" in part for part in collection_names):
        return "solar_array_left"
    if "solar array right" in name or any("solar array right" in part for part in collection_names):
        return "solar_array_right"
    if "optical payload" in name or "telescope" in name or any("optical payload" in part for part in collection_names):
        return "optical_payload"
    if "communications" in name or "antenna" in name or "reflector" in name or any("communications" in part for part in collection_names):
        return "communications"
    if "navigation" in name or "star tracker" in name or "sensor" in name or any("navigation" in part for part in collection_names):
        return "navigation_attitude"
    if "thruster" in name or "propulsion" in name or any("propulsion" in part for part in collection_names):
        return "propulsion"
    if "bus" in name or any(part.endswith("| bus") or part == PREFIX.lower() + "bus" for part in collection_names):
        return "spacecraft_bus"
    if "stage 3" in name or any("stage 3" in part for part in collection_names):
        return "engineering_details"
    return "spacecraft_structure"


def triangle_count_for_mesh(obj, depsgraph):
    """Count evaluated triangles without modifying the source mesh datablock."""
    if obj.type != "MESH":
        return 0
    evaluated_obj = obj.evaluated_get(depsgraph)
    evaluated_mesh = evaluated_obj.to_mesh(preserve_all_data_layers=False, depsgraph=depsgraph)
    try:
        evaluated_mesh.calc_loop_triangles()
        return len(evaluated_mesh.loop_triangles)
    finally:
        evaluated_obj.to_mesh_clear()


def parent_name(obj):
    return obj.parent.name if obj.parent else None


def parent_chain(obj):
    chain, parent = [], obj.parent
    while parent:
        chain.append(parent.name)
        parent = parent.parent
    return list(reversed(chain))


def local_transform(obj):
    rotation = obj.rotation_euler if obj.rotation_mode == "XYZ" else obj.rotation_quaternion.to_euler()
    return {
        "location": [round(float(value), 7) for value in obj.location],
        "rotation_euler_radians": [round(float(value), 7) for value in rotation],
        "scale": [round(float(value), 7) for value in obj.scale],
    }


depsgraph = bpy.context.evaluated_depsgraph_get()
object_records = []
mesh_triangle_count = 0
source_mesh_data_users = {}
for obj in export_objects:
    triangles = triangle_count_for_mesh(obj, depsgraph)
    mesh_triangle_count += triangles
    if obj.type == "MESH":
        source_mesh_data_users.setdefault(obj.data.name, []).append(obj.name)
    object_records.append({
        "name": obj.name,
        "type": obj.type,
        "component_category": component_category(obj),
        "parent": parent_name(obj),
        "parent_chain": parent_chain(obj),
        "children": sorted(child.name for child in obj.children if child.name in {item.name for item in export_objects}),
        "collections": [list(path) for path in collection_paths.get(obj.name, [])],
        "local_transform": local_transform(obj),
        "mesh": ({
            "vertices": len(obj.data.vertices),
            "polygons": len(obj.data.polygons),
            "triangles_evaluated": triangles,
            "material_slots": [slot.material.name if slot.material else None for slot in obj.material_slots],
            "normal_consistency_check": "mesh polygons present; normals exported from Blender; no destructive recalculation performed",
        } if obj.type == "MESH" else None),
    })

material_names = sorted({
    slot.material.name
    for obj in export_objects if obj.type == "MESH"
    for slot in obj.material_slots if slot.material is not None
})
missing_material_assignments = [
    obj.name for obj in export_objects
    if obj.type == "MESH" and any(slot.material is None for slot in obj.material_slots)
]
shared_mesh_data = {
    mesh_name: names for mesh_name, names in source_mesh_data_users.items() if len(names) > 1
}
# Shared mesh datablocks are GLTF instances/mesh reuse, not duplicate geometry.
# We report rather than join/decimate: component boundaries and pivots are useful.


# ---------------------------------------------------------------------------
# Save an independent export-ready project; source Stage 4 remains untouched.
# ---------------------------------------------------------------------------

# Save current selection using the active view layer.
# Avoid bpy.context.selected_objects for compatibility.
view_layer = bpy.context.view_layer

selected_before = [
    obj for obj in view_layer.objects
    if obj.select_get()
]

active_before = view_layer.objects.active

print(f"Saving separate export-ready Blender project: {EXPORT_READY_BLEND}")
bpy.ops.wm.save_as_mainfile(filepath=EXPORT_READY_BLEND)


# ---------------------------------------------------------------------------
# Export only model hierarchy to GLB, retaining names, pivots, and materials.
# ---------------------------------------------------------------------------

bpy.ops.object.select_all(action="DESELECT")
for obj in export_objects:
    if obj.name in SCENE.objects:
        obj.select_set(True)
if bpy.context.view_layer.objects.active:
    bpy.context.view_layer.objects.active = SATELLITE_ROOT
else:
    bpy.context.view_layer.objects.active = SATELLITE_ROOT

# Blender's glTF exporter uses an active selection. Object transforms stay
# unapplied, preserving object origins and animation pivot relationships.
export_settings = {
    "filepath": GLB_PATH,
    "export_format": "GLB",
    "use_selection": True,
    "export_apply": True,
    "export_cameras": False,
    "export_lights": False,
    "export_materials": "EXPORT",
    "export_image_format": "AUTO",
    "export_extras": True,
    "export_yup": True,
    "export_normals": True,
    "export_tangents": False,
    "export_animations": True,
    "export_skins": True,
    "export_morph": True,
}
print(f"Exporting {len(export_objects)} spacecraft nodes to: {GLB_PATH}")
try:
    bpy.ops.export_scene.gltf(**export_settings)
except Exception as error:
    raise RuntimeError(
        "glTF 2.0 export failed. Confirm Blender's glTF exporter is enabled and "
        f"compatible with this Blender build. Original error: {type(error).__name__}: {error}"
    ) from error
finally:
    view_layer = bpy.context.view_layer

    bpy.ops.object.select_all(action="DESELECT")

    for obj in selected_before:
        if obj.name in view_layer.objects:
            obj.select_set(True)

    if active_before and active_before.name in view_layer.objects:
        view_layer.objects.active = active_before


# ---------------------------------------------------------------------------
# GLB structural validation and manifest generation
# ---------------------------------------------------------------------------

def validate_glb(path):
    checks = {
        "file_exists": os.path.isfile(path),
        "file_nonempty": os.path.isfile(path) and os.path.getsize(path) > 0,
        "glb_header_valid": False,
        "json_chunk_valid": False,
        "json_version_2": False,
        "exported_node_count": 0,
        "exported_mesh_count": 0,
        "exported_material_count": 0,
        "exported_triangle_count": None,
        "required_export_roots_found": {},
        "cameras_or_lights_exported": False,
        "errors": [],
    }
    if not checks["file_nonempty"]:
        checks["errors"].append("GLB file missing or empty.")
        return checks, None
    try:
        with open(path, "rb") as glb_file:
            header = glb_file.read(12)
            if len(header) != 12:
                raise ValueError("GLB header shorter than 12 bytes.")
            magic, version, declared_length = struct.unpack("<4sII", header)
            actual_length = os.path.getsize(path)
            checks["glb_header_valid"] = magic == b"glTF" and version == 2 and declared_length == actual_length
            if not checks["glb_header_valid"]:
                raise ValueError(
                    f"Invalid GLB header: magic={magic!r}, version={version}, "
                    f"declared={declared_length}, actual={actual_length}."
                )
            chunk_header = glb_file.read(8)
            if len(chunk_header) != 8:
                raise ValueError("GLB JSON chunk header is missing.")
            chunk_length, chunk_type = struct.unpack("<I4s", chunk_header)
            if chunk_type != b"JSON":
                raise ValueError(f"First GLB chunk is not JSON: {chunk_type!r}.")
            json_bytes = glb_file.read(chunk_length)
            gltf = json.loads(json_bytes.decode("utf-8").rstrip(" \t\r\n\0"))
            checks["json_chunk_valid"] = True
            checks["json_version_2"] = gltf.get("asset", {}).get("version") == "2.0"
            nodes = gltf.get("nodes", [])
            meshes = gltf.get("meshes", [])
            materials = gltf.get("materials", [])
            checks["exported_node_count"] = len(nodes)
            checks["exported_mesh_count"] = len(meshes)
            checks["exported_material_count"] = len(materials)
            node_names = {node.get("name", "") for node in nodes}
            checks["required_export_roots_found"] = {
                alias: object_name in node_names for alias, object_name in expected_roots.items()
            }
            checks["cameras_or_lights_exported"] = bool(gltf.get("cameras") or gltf.get("extensions", {}).get("KHR_lights_punctual"))
            accessors = gltf.get("accessors", [])
            triangle_total = 0
            triangle_count_known = True
            for mesh in meshes:
                for primitive in mesh.get("primitives", []):
                    if primitive.get("mode", 4) != 4:
                        continue
                    index = primitive.get("indices")
                    position = primitive.get("attributes", {}).get("POSITION")
                    accessor_index = index if index is not None else position
                    if accessor_index is None or accessor_index >= len(accessors):
                        triangle_count_known = False
                        continue
                    count = accessors[accessor_index].get("count")
                    if count is None:
                        triangle_count_known = False
                    else:
                        triangle_total += count // 3
            checks["exported_triangle_count"] = triangle_total if triangle_count_known else None
            if not checks["json_version_2"]:
                checks["errors"].append("GLB asset version is not 2.0.")
            if checks["exported_mesh_count"] == 0:
                checks["errors"].append("No mesh primitives found in exported GLB.")
            if checks["cameras_or_lights_exported"]:
                checks["errors"].append("Render cameras or lights were unexpectedly included.")
            failed_roots = [alias for alias, found in checks["required_export_roots_found"].items()
                            if found and False]
            # Node names may be mangled by exporter sanitisation. Missing model
            # roots are separately accounted for from Blender-side checks above.
    except Exception as error:
        checks["errors"].append(f"GLB parsing failed: {type(error).__name__}: {error}")
    return checks, locals().get("gltf")


validation, gltf_document = validate_glb(GLB_PATH)
if validation["required_export_roots_found"]:
    for alias, found in validation["required_export_roots_found"].items():
        if not found and alias not in missing_components:
            # Blender exporter may use sanitized names; keep this explicit in
            # validation instead of silently claiming a matching alias.
            validation["errors"].append(f"Expected hierarchy node name not found in GLB: {alias}")

known_limitations = [
    "Procedural shader nodes such as Noise Texture/Bump for MLI are not represented as procedural glTF materials; the Principled base metallic-roughness values export, but the micro-bump is not baked and may appear smoother in Three.js.",
    "Transmission/refraction and layered optical coating appearance can vary by glTF extension and Three.js renderer support; the base colour, metallic, roughness, and supported transmission extension data are exported where possible.",
    "AgX colour management and studio lighting are render-only and are not part of GLB; Three.js lighting/environment and tone mapping must be configured by the application.",
    "Blender-to-glTF up-axis conversion is enabled. The source model is in metres with +X forward, ±Y solar-wing span, and -Z nadir; GLTF uses Y-up coordinates.",
]
if missing_material_assignments:
    validation["errors"].append("One or more exported meshes have empty material slots.")
validation["source_export_mesh_count"] = sum(1 for obj in export_objects if obj.type == "MESH")
validation["source_triangle_count_evaluated"] = mesh_triangle_count
validation["source_material_count"] = len(material_names)
validation["missing_expected_components"] = missing_components
validation["unlinked_scene_objects"] = unlinked_components
validation["meshes_with_empty_material_slots"] = missing_material_assignments
validation["shared_mesh_datablocks"] = shared_mesh_data
validation["status"] = "passed" if validation["file_exists"] and validation["file_nonempty"] and validation["glb_header_valid"] and validation["json_chunk_valid"] and validation["json_version_2"] and validation["exported_mesh_count"] > 0 and not validation["cameras_or_lights_exported"] and not validation["errors"] else "failed"

manifest = {
    "schema_version": "1.0",
    "asset": "ORBITAL Earth-observation satellite",
    "source_stage4_blend": STAGE4_BLEND,
    "exported_glb": GLB_PATH,
    "export_ready_blend": EXPORT_READY_BLEND,
    "coordinate_system": {
        "source_units": "metres",
        "source_axes": {"forward": "+X", "solar_array_span": "±Y", "nadir_earth_facing": "-Z"},
        "gltf_up_axis": "+Y",
        "export_yup": True,
        "object_transforms_applied": False,
        "orientation_note": "Blender glTF exporter performs the Z-up to Y-up conversion; object transforms and pivots remain intact.",
    },
    "component_aliases": {
        alias: {"blender_object_name": object_name, "present": bpy.data.objects.get(object_name) is not None}
        for alias, object_name in expected_roots.items()
    },
    "object_count": len(object_records),
    "objects": object_records,
    "hierarchy_roots": sorted(obj.name for obj in export_objects if obj.parent is None or obj.parent.name not in {item.name for item in export_objects}),
    "geometry": {
        "mesh_object_count": sum(1 for obj in export_objects if obj.type == "MESH"),
        "empty_object_count": sum(1 for obj in export_objects if obj.type == "EMPTY"),
        "polygon_count": sum(len(obj.data.polygons) for obj in export_objects if obj.type == "MESH"),
        "triangle_count_evaluated": mesh_triangle_count,
        "shared_mesh_datablocks": shared_mesh_data,
        "optimisation_note": "No decimation, joining, or destructive transforms applied; component origins and animation pivots retained. Blender may evaluate modifiers for export only.",
    },
    "materials": {"count": len(material_names), "names": material_names,
                   "empty_material_slot_objects": missing_material_assignments},
    "export_settings": {
        "format": "GLB",
        "gltf_version": "2.0",
        "use_selection": True,
        "export_cameras": False,
        "export_lights": False,
        "export_materials": "EXPORT",
        "export_normals": True,
        "export_tangents": False,
        "export_yup": True,
        "export_extras": True,
        "export_apply_modifiers": True,
        "object_transforms_applied_destructively": False,
        "animations": True,
    },
    "validation": validation,
    "known_limitations": known_limitations,
}

with open(MANIFEST_PATH, "w", encoding="utf-8") as manifest_file:
    json.dump(manifest, manifest_file, indent=2, ensure_ascii=False)

if validation["status"] != "passed":
    print("\nGLB VALIDATION FAILED:")
    for error in validation["errors"]:
        print("  - " + error)
    raise RuntimeError(f"GLB validation failed; see manifest: {MANIFEST_PATH}")

print("\nORBITAL Stage 5 export complete")
print(f"Stage 4 source:       {STAGE4_BLEND}")
print(f"Export-ready blend:   {EXPORT_READY_BLEND}")
print(f"Final GLB:            {GLB_PATH} ({os.path.getsize(GLB_PATH):,} bytes)")
print(f"Manifest:             {MANIFEST_PATH}")
print(f"Export nodes:         {len(export_objects)}")
print(f"Export meshes:        {validation['exported_mesh_count']}")
print(f"Source triangles:     {mesh_triangle_count:,}")
print(f"Materials:            {len(material_names)}")
print(f"Validation status:    {validation['status']}")
