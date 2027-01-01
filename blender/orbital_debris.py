"""Generate and export a varied ORBITAL space-debris asset as a GLB.

Standalone Blender 5.2.2 LTS script. It creates procedural, red-accented
spacecraft fragments in a dedicated collection and exports only those objects.
Existing scene objects and project files are not cleared or saved over.
"""

import math
import os
import random
import bpy
from mathutils import Euler, Vector


# -----------------------------------------------------------------------------
# Project-relative output and safe, repeatable collection setup
# -----------------------------------------------------------------------------

COLLECTION_NAME = "ORBITAL | Space Debris"
GENERATOR_TAG = "orbital_debris_generator"
SEED = 52022
FRAGMENT_COUNT = 22


def get_script_directory():
    """Resolve the saved script location, including Blender Text Editor runs."""
    candidates = []
    script_path = globals().get("__file__")
    if script_path:
        candidates.append(bpy.path.abspath(script_path))
    for text in bpy.data.texts:
        if text.name == "orbital_debris.py" and text.filepath:
            candidates.append(bpy.path.abspath(text.filepath))
    for candidate in candidates:
        candidate = os.path.abspath(candidate)
        if os.path.isfile(candidate):
            return os.path.dirname(candidate)

    # Fallback for a packed/unsaved text block: infer the project root from the
    # currently open blend, or use Blender's current working directory.
    blend_path = bpy.data.filepath
    base = os.path.dirname(bpy.path.abspath(blend_path)) if blend_path else os.getcwd()
    if os.path.basename(base).lower() == "blender":
        return base
    nested_blender = os.path.join(base, "blender")
    return nested_blender if os.path.isdir(nested_blender) else base


SCRIPT_DIR = get_script_directory()
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR) if os.path.basename(SCRIPT_DIR).lower() == "blender" else SCRIPT_DIR
OUTPUT_PATH = os.path.join(PROJECT_ROOT, "assests", "blender", "glb", "orbital_debris.glb")
os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)

old_collection = bpy.data.collections.get(COLLECTION_NAME)
if old_collection is not None:
    if old_collection.get(GENERATOR_TAG) != "orbital_debris.py":
        raise RuntimeError(
            f"A collection named {COLLECTION_NAME!r} already exists and is not owned by this script; "
            "it was left untouched. Rename it or remove it manually before running."
        )
    for old_object in list(old_collection.objects):
        bpy.data.objects.remove(old_object, do_unlink=True)
    bpy.data.collections.remove(old_collection, do_unlink=True)
    for old_mesh in list(bpy.data.meshes):
        if old_mesh.get(GENERATOR_TAG) == "orbital_debris.py":
            bpy.data.meshes.remove(old_mesh, do_unlink=True)
    for old_material in list(bpy.data.materials):
        if old_material.get(GENERATOR_TAG) == "orbital_debris.py":
            bpy.data.materials.remove(old_material, do_unlink=True)

COLLECTION = bpy.data.collections.new(COLLECTION_NAME)
COLLECTION[GENERATOR_TAG] = "orbital_debris.py"
bpy.context.scene.collection.children.link(COLLECTION)


# -----------------------------------------------------------------------------
# Purpose-built materials: dark spacecraft alloy with unmistakable red paint
# -----------------------------------------------------------------------------


def make_material(name, color, metallic, roughness, *, coat=0.0, emission=None):
    material = bpy.data.materials.new(name)
    material[GENERATOR_TAG] = "orbital_debris.py"
    material.diffuse_color = (*color, 1.0)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1.0)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    coat_input = shader.inputs.get("Coat Weight")
    if coat_input is not None:
        coat_input.default_value = coat
    if emission:
        color_input = shader.inputs.get("Emission Color")
        if color_input is None:
            color_input = shader.inputs.get("Emission")
        strength_input = shader.inputs.get("Emission Strength")
        if color_input is not None:
            color_input.default_value = (*emission, 1.0)
        if strength_input is not None:
            strength_input.default_value = 0.12
    return material


MAT_GUNMETAL = make_material("Debris | Graphite titanium", (0.045, 0.055, 0.068), 0.88, 0.30)
MAT_DARK = make_material("Debris | Scorched alloy", (0.012, 0.018, 0.024), 0.72, 0.43)
MAT_RED = make_material("Debris | Signal red enamel", (0.62, 0.018, 0.032), 0.62, 0.29, coat=0.22)
MAT_RED_DARK = make_material("Debris | Oxidized red coating", (0.25, 0.009, 0.018), 0.72, 0.39)
MAT_EDGE = make_material("Debris | Exposed bright alloy", (0.24, 0.29, 0.33), 0.91, 0.24)
MAT_COPPER = make_material("Debris | Heat-stained copper", (0.31, 0.085, 0.045), 0.82, 0.31)
MAT_INDICATOR = make_material(
    "Debris | Red indicator", (0.42, 0.005, 0.012), 0.28, 0.24,
    emission=(0.55, 0.004, 0.009),
)

MATERIALS = [MAT_GUNMETAL, MAT_DARK, MAT_RED, MAT_RED_DARK, MAT_EDGE, MAT_COPPER, MAT_INDICATOR]


def register_mesh(name, vertices, faces, materials, material_indices=None):
    mesh = bpy.data.meshes.new(name + " Mesh")
    mesh[GENERATOR_TAG] = "orbital_debris.py"
    mesh.from_pydata(vertices, [], faces)
    mesh.materials.clear()
    for material in materials:
        mesh.materials.append(material)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    COLLECTION.objects.link(obj)
    obj[GENERATOR_TAG] = "orbital_debris.py"
    if material_indices:
        for polygon, index in zip(mesh.polygons, material_indices):
            polygon.material_index = index
    return obj


def add_bevel(obj, width, segments=2):
    bevel = obj.modifiers.new("Light-catching worn edges", "BEVEL")
    bevel.width = max(0.002, width)
    bevel.segments = segments
    bevel.limit_method = "ANGLE"
    bevel.angle_limit = math.radians(24)
    bevel.profile = 0.5
    normal = obj.modifiers.new("Weighted corner normals", "WEIGHTED_NORMAL")
    normal.keep_sharp = True
    return obj


def box_mesh(name, location, dimensions, material, rotation=None, bevel=0.025):
    hx, hy, hz = (max(0.003, float(value) * 0.5) for value in dimensions)
    vertices = [
        (-hx, -hy, -hz), (hx, -hy, -hz), (hx, hy, -hz), (-hx, hy, -hz),
        (-hx, -hy, hz), (hx, -hy, hz), (hx, hy, hz), (-hx, hy, hz),
    ]
    faces = [
        (0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
        (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7),
    ]
    obj = register_mesh(name, vertices, faces, [material])
    obj.location = location
    if rotation is not None:
        obj.rotation_euler = rotation
    if bevel:
        add_bevel(obj, min(bevel, min(dimensions) * 0.22))
    return obj


def beam_between(name, start, end, width, material, depth=None, bevel=None):
    start, end = Vector(start), Vector(end)
    direction = end - start
    if direction.length < 0.001:
        return None
    obj = box_mesh(
        name,
        (start + end) * 0.5,
        (max(0.006, width if depth is None else depth), max(0.006, width), direction.length),
        material,
        direction.to_track_quat("Z", "Y").to_euler(),
        bevel if bevel is not None else width * 0.18,
    )
    return obj


def cylinder_mesh(name, location, radius, depth, material, rotation=None, sides=9):
    vertices = []
    for z in (-depth * 0.5, depth * 0.5):
        for i in range(sides):
            angle = 2.0 * math.pi * i / sides
            vertices.append((radius * math.cos(angle), radius * math.sin(angle), z))
    faces = [tuple(reversed(range(sides))), tuple(range(sides, sides * 2))]
    faces.extend((i, (i + 1) % sides, (i + 1) % sides + sides, i + sides) for i in range(sides))
    obj = register_mesh(name, vertices, faces, [material])
    obj.location = location
    if rotation is not None:
        obj.rotation_euler = rotation
    add_bevel(obj, min(radius * 0.12, depth * 0.08), segments=1)
    return obj


def irregular_plate(name, location, dimensions, rng, rotation=None, *, red_ratio=0.68):
    """A thick, triangulated, jagged plate with exposed metal cut edges."""
    width, height, thickness = dimensions
    count = rng.randint(6, 10)
    start_angle = rng.uniform(-0.25, 0.25)
    outline = []
    for i in range(count):
        angle = start_angle + (2.0 * math.pi * i / count)
        radius = rng.uniform(0.73, 1.13)
        outline.append((math.cos(angle) * width * 0.5 * radius,
                       math.sin(angle) * height * 0.5 * radius))

    vertices = [(x, y, thickness * 0.5) for x, y in outline]
    vertices += [(x * rng.uniform(0.94, 1.04), y * rng.uniform(0.94, 1.04), -thickness * 0.5)
                 for x, y in outline]
    vertices.append((rng.uniform(-0.08, 0.08) * width,
                     rng.uniform(-0.08, 0.08) * height, thickness * 0.5))
    center_top = count * 2
    faces, indices = [], []
    for i in range(count):
        faces.append((center_top, i, (i + 1) % count))
        indices.append(2 if rng.random() < red_ratio else (0 if rng.random() < 0.72 else 3))
    for i in range(count):
        faces.append((i, count + i, count + ((i + 1) % count), (i + 1) % count))
        indices.append(4 if rng.random() < 0.55 else 1)
    # A separate triangulated underside gives the shard a real, readable edge.
    bottom_center = len(vertices)
    vertices.append((0.0, 0.0, -thickness * 0.5))
    for i in range(count):
        faces.append((bottom_center, count + ((i + 1) % count), count + i))
        indices.append(0 if rng.random() < 0.45 else 1)

    obj = register_mesh(name, vertices, faces, MATERIALS, indices)
    obj.location = location
    if rotation is not None:
        obj.rotation_euler = rotation
    add_bevel(obj, min(thickness * 0.12, width * 0.018, height * 0.018), segments=1)
    return obj, outline


def add_panel_ribs(label, origin, rotation, width, height, rng, *, count=None):
    """Add uneven stiffeners, snapped rails and exposed red panel traces."""
    q = rotation.to_quaternion() if isinstance(rotation, Euler) else rotation
    rib_count = count if count is not None else rng.randint(2, 4)
    for i in range(rib_count):
        x = -width * 0.36 + width * 0.72 * (i / max(1, rib_count - 1))
        span = height * rng.uniform(0.42, 0.88)
        local_a = Vector((x, -span * 0.5, rng.uniform(0.02, 0.07)))
        local_b = Vector((x + rng.uniform(-0.07, 0.07) * width, span * 0.5,
                          rng.uniform(0.02, 0.07)))
        a = Vector(origin) + q @ local_a
        b = Vector(origin) + q @ local_b
        beam_between(f"{label} | fractured stiffener {i + 1:02d}", a, b,
                     rng.uniform(0.018, 0.045) * min(width, height),
                     rng.choice((MAT_EDGE, MAT_GUNMETAL, MAT_RED_DARK)))

    # Broken border rail pieces deliberately stop short rather than forming a
    # clean, perfect frame around the irregular panel.
    if rng.random() < 0.78:
        for side in (-1, 1):
            if rng.random() < 0.68:
                y0 = rng.uniform(-0.43, -0.15) * height
                y1 = rng.uniform(0.14, 0.44) * height
                x = side * width * rng.uniform(0.39, 0.48)
                a = Vector(origin) + q @ Vector((x, y0, 0.035))
                b = Vector(origin) + q @ Vector((x + rng.uniform(-0.05, 0.05) * width, y1, 0.035))
                beam_between(f"{label} | torn edge rail", a, b,
                             rng.uniform(0.015, 0.032) * min(width, height), MAT_EDGE)


def add_fragment(origin, index, kind, rng):
    """Build one coherent piece from varied meshes instead of a repeated primitive."""
    label = f"Debris {index:02d} | {kind.title()}"
    rotation = Euler((rng.uniform(-math.pi, math.pi), rng.uniform(-math.pi, math.pi),
                      rng.uniform(-math.pi, math.pi)), "XYZ")
    rot_q = rotation.to_quaternion()
    main_scale = rng.uniform(0.72, 1.28)
    width = rng.uniform(0.72, 1.38) * main_scale
    height = rng.uniform(0.62, 1.22) * main_scale
    plate_origin = Vector(origin)

    if kind in {"panel", "solar-array", "antenna"}:
        plate, outline = irregular_plate(
            label + " | jagged red composite panel", plate_origin,
            (width, height, rng.uniform(0.055, 0.12) * main_scale), rng, rotation,
            red_ratio=0.79 if kind == "solar-array" else 0.63,
        )
        add_panel_ribs(label, plate_origin, rotation, width, height, rng,
                       count=rng.randint(2, 5) if kind == "solar-array" else None)
        if kind == "solar-array":
            # Short, offset cell traces evoke torn photovoltaic substrate without
            # making the object a pristine rectangular solar panel.
            for j in range(rng.randint(3, 6)):
                y = rng.uniform(-0.34, 0.34) * height
                x0, x1 = rng.uniform(-0.37, -0.12) * width, rng.uniform(0.10, 0.37) * width
                a = plate_origin + rot_q @ Vector((x0, y, 0.075))
                b = plate_origin + rot_q @ Vector((x1, y + rng.uniform(-0.025, 0.025) * height, 0.075))
                beam_between(f"{label} | exposed cell trace {j + 1:02d}", a, b,
                             rng.uniform(0.009, 0.018) * main_scale, rng.choice((MAT_RED, MAT_EDGE, MAT_DARK)),
                             depth=0.012 * main_scale, bevel=0.002)
        elif kind == "antenna":
            attach = plate_origin + rot_q @ Vector((rng.uniform(-0.2, 0.2) * width,
                                                      rng.uniform(-0.15, 0.15) * height, 0.06))
            tip_local = Vector((rng.choice((-1, 1)) * width * rng.uniform(0.55, 0.95),
                                rng.uniform(0.35, 0.8) * height, rng.uniform(0.35, 0.8)))
            tip = plate_origin + rot_q @ tip_local
            beam_between(label + " | snapped antenna mast", attach, tip,
                         width * 0.035, MAT_EDGE, depth=width * 0.035)
            cylinder_mesh(label + " | antenna feed collar", attach,
                          width * 0.065, width * 0.11, MAT_COPPER, rotation)
        else:
            # A few clipped corners receive dark fracture inserts for a layered,
            # torn laminate appearance.
            for j in range(rng.randint(1, 3)):
                local = Vector((rng.uniform(-0.33, 0.33) * width,
                                rng.uniform(-0.33, 0.33) * height, 0.075))
                at = plate_origin + rot_q @ local
                box_mesh(f"{label} | fractured laminate insert {j + 1}", at,
                         (width * rng.uniform(0.12, 0.24), height * 0.045, 0.018),
                         rng.choice((MAT_DARK, MAT_RED_DARK, MAT_COPPER)),
                         (rotation.x, rotation.y, rotation.z + rng.uniform(-0.6, 0.6)), 0.004)

    elif kind == "truss":
        # Bent, open structure built from snapped beams, not a solid bar.
        points = [Vector((rng.uniform(-0.34, 0.34) * width,
                          rng.uniform(-0.3, 0.3) * height,
                          rng.uniform(-0.24, 0.24) * width)) for _ in range(5)]
        for j in range(5):
            a = plate_origin + rot_q @ points[j]
            b = plate_origin + rot_q @ points[(j + 1) % len(points)]
            beam_between(f"{label} | fractured spar {j + 1:02d}", a, b,
                         width * rng.uniform(0.045, 0.085), rng.choice((MAT_GUNMETAL, MAT_EDGE, MAT_RED_DARK)))
        for j in range(3):
            a = plate_origin + rot_q @ points[j]
            b = plate_origin + rot_q @ points[j + 2]
            if rng.random() < 0.8:
                beam_between(f"{label} | broken cross brace {j + 1:02d}", a, b,
                             width * 0.035, MAT_COPPER if j == 1 else MAT_DARK)
        for j, point in enumerate(points):
            if rng.random() < 0.8:
                at = plate_origin + rot_q @ point
                cylinder_mesh(f"{label} | torn joint {j + 1:02d}", at,
                              width * 0.055, width * 0.09, MAT_EDGE, rotation)

    elif kind in {"bus", "thruster"}:
        body_dims = (width * rng.uniform(0.48, 0.78), height * rng.uniform(0.44, 0.75),
                     width * rng.uniform(0.35, 0.62))
        body = box_mesh(label + " | fractured equipment bus", plate_origin, body_dims,
                        MAT_GUNMETAL if kind == "bus" else MAT_DARK, rotation,
                        bevel=min(body_dims) * 0.10)
        # Red armor patches and raised, mismatched access panels.
        for j in range(rng.randint(2, 4)):
            local = Vector((rng.uniform(-0.27, 0.27) * body_dims[0],
                            -body_dims[1] * 0.51,
                            rng.uniform(-0.25, 0.25) * body_dims[2]))
            at = plate_origin + rot_q @ local
            patch = box_mesh(f"{label} | red armor fragment {j + 1:02d}", at,
                             (body_dims[0] * rng.uniform(0.18, 0.37), 0.025 * main_scale,
                              body_dims[2] * rng.uniform(0.18, 0.36)),
                             MAT_RED if j == 0 else MAT_RED_DARK,
                             rotation, bevel=0.006)
        # Exposed conduits along one side and ragged structural tabs.
        for j in range(rng.randint(2, 4)):
            x = rng.uniform(-0.42, 0.42) * body_dims[0]
            z = rng.uniform(-0.42, 0.42) * body_dims[2]
            a = plate_origin + rot_q @ Vector((x, 0, z))
            b = plate_origin + rot_q @ Vector((x + rng.uniform(-0.08, 0.08),
                                                -body_dims[1] * rng.uniform(0.55, 0.95),
                                                z + rng.uniform(-0.06, 0.06)))
            beam_between(f"{label} | severed conduit {j + 1:02d}", a, b,
                         width * 0.025, rng.choice((MAT_COPPER, MAT_EDGE, MAT_RED_DARK)))
        if kind == "thruster":
            axis_local = Vector((rng.uniform(-0.25, 0.25), 0, -body_dims[2] * 0.5))
            nozzle_at = plate_origin + rot_q @ axis_local
            nozzle_rot = rot_q @ Euler((math.pi * 0.5, 0, rng.uniform(-0.3, 0.3)), "XYZ").to_quaternion()
            cylinder_mesh(label + " | torn thruster nozzle", nozzle_at,
                          width * 0.18, width * 0.32, MAT_COPPER,
                          nozzle_rot.to_euler(), sides=11)
            cylinder_mesh(label + " | dark nozzle interior", nozzle_at + rot_q @ Vector((0, -width * 0.09, 0)),
                          width * 0.11, width * 0.025, MAT_DARK,
                          nozzle_rot.to_euler(), sides=11)
        else:
            # A damaged solar-wing stub remains attached to many bus fragments.
            stub = plate_origin + rot_q @ Vector((body_dims[0] * 0.48, 0, 0))
            stub_end = stub + rot_q @ Vector((width * 0.40, rng.uniform(-0.18, 0.18), width * 0.10))
            beam_between(label + " | snapped array hinge", stub, stub_end,
                         width * 0.08, MAT_EDGE)
            irregular_plate(label + " | attached panel remnant", stub_end,
                            (width * 0.52, height * 0.31, width * 0.05), rng,
                            rotation, red_ratio=0.74)

    else:  # mixed fragment
        irregular_plate(label + " | torn shell shard", plate_origin,
                        (width, height * 0.78, width * 0.10), rng, rotation, red_ratio=0.54)
        offset = rot_q @ Vector((width * 0.20, -height * 0.16, width * 0.12))
        box_mesh(label + " | detached instrument housing", plate_origin + offset,
                 (width * 0.35, height * 0.28, width * 0.28), MAT_GUNMETAL,
                 rotation, bevel=width * 0.035)
        for j in range(rng.randint(2, 4)):
            start = plate_origin + rot_q @ Vector((rng.uniform(-0.36, 0.36) * width,
                                                    rng.uniform(-0.25, 0.25) * height, 0))
            end = start + rot_q @ Vector((rng.uniform(-0.35, 0.35) * width,
                                          rng.uniform(-0.35, 0.35) * height,
                                          rng.uniform(0.18, 0.48) * width))
            beam_between(f"{label} | protruding torn strut {j + 1:02d}", start, end,
                         width * 0.038, MAT_EDGE if j % 2 else MAT_RED_DARK)

    # A sparse red locator is integrated into the assembly, not used as a light.
    if index % 4 == 0:
        marker_at = plate_origin + rot_q @ Vector((width * 0.18, -height * 0.14, width * 0.22))
        box_mesh(label + " | red locator tab", marker_at,
                 (width * 0.09, width * 0.045, width * 0.025), MAT_INDICATOR,
                 rotation, bevel=width * 0.008)


# -----------------------------------------------------------------------------
# Assemble a loose but readable orbital debris cluster with deterministic variety
# -----------------------------------------------------------------------------

rng = random.Random(SEED)
KINDS = ("panel", "truss", "bus", "solar-array", "antenna", "thruster", "mixed")
for fragment_index in range(1, FRAGMENT_COUNT + 1):
    # Slightly denser center and wider peripheral pieces makes a legible cluster
    # in a Three.js viewer while keeping each silhouette separate.
    direction = Vector((rng.uniform(-1.0, 1.0), rng.uniform(-1.0, 1.0), rng.uniform(-1.0, 1.0)))
    if direction.length < 0.001:
        direction = Vector((1, 0, 0))
    direction.normalize()
    radius = (rng.random() ** 0.72) * 5.7
    center = direction * radius
    kind = KINDS[(fragment_index - 1) % len(KINDS)]
    add_fragment(center, fragment_index, kind, rng)


# -----------------------------------------------------------------------------
# Export just this generated collection's mesh objects as a glTF 2.0 binary
# -----------------------------------------------------------------------------

export_objects = [obj for obj in COLLECTION.objects if obj.type == "MESH"]
if not export_objects:
    raise RuntimeError("No debris meshes were generated; refusing to write an empty GLB.")

bpy.ops.object.select_all(action="DESELECT")
for obj in export_objects:
    obj.select_set(True)
bpy.context.view_layer.objects.active = export_objects[0]

result = bpy.ops.export_scene.gltf(
    filepath=OUTPUT_PATH,
    export_format="GLB",
    use_selection=True,
    export_apply=True,
    export_materials="EXPORT",
)
if "FINISHED" not in result or not os.path.isfile(OUTPUT_PATH):
    raise RuntimeError(f"glTF export failed: {OUTPUT_PATH}")

print("ORBITAL debris generation complete")
print(f"  Collection: {COLLECTION.name}")
print(f"  Mesh objects: {len(export_objects)}")
print(f"  GLB: {OUTPUT_PATH}")
