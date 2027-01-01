"""Generate an integration-ready procedural ORBITAL Sun and export GLB.

Targeted at Blender 5.2.2 LTS. The existing ORBITAL Earth GLB uses a radius
of 1.0 Blender unit. This cinematic Sun uses a restrained radius of 1.25 units
rather than the real 109:1 astronomical ratio, so it reads as a luminous body
without overwhelming the project's established scale.

Run this file from Blender's Scripting workspace or with Blender in background
mode. No external assets, textures, add-ons, or network access are required.
"""

import array
import math
import os
import traceback

import bpy
from mathutils import Vector


# -----------------------------------------------------------------------------
# Project paths and visual scale
# -----------------------------------------------------------------------------

SUN_RADIUS = 1.25  # Earth GLB radius is 1.0; intentionally cinematic, not physical.
SUN_SEGMENTS = 192
SUN_RINGS = 128
TEXTURE_WIDTH = 1024
TEXTURE_HEIGHT = 512
ROOT_COLLECTION_NAME = "ORBITAL | Sun Model"
SCENE_NAME = "ORBITAL Sun"
SCENE_MARKER = "orbital_asset"
SCENE_MARKER_VALUE = "sun"
OBJECT_PREFIX = "ORBITAL_SUN_"


def find_project_root():
    """Resolve the stated project root when run as a file or Blender text."""
    script_path = globals().get("__file__")
    if script_path:
        resolved = os.path.abspath(bpy.path.abspath(script_path))
        if os.path.isfile(resolved):
            return os.path.dirname(os.path.dirname(os.path.dirname(resolved)))

    for text in bpy.data.texts:
        if text.name == "create_sun.py" and text.filepath:
            resolved = os.path.abspath(bpy.path.abspath(text.filepath))
            if os.path.isfile(resolved):
                return os.path.dirname(os.path.dirname(os.path.dirname(resolved)))

    stated_root = r"D:\Code\Hackathon\Innoverse\Orbital"
    if os.path.isdir(stated_root):
        return stated_root
    raise RuntimeError(
        "Could not determine the ORBITAL project root. Run this script from "
        "sun_model/scripts/create_sun.py or set the project path in the script."
    )


PROJECT_ROOT = find_project_root()
OUTPUT_DIR = os.path.join(PROJECT_ROOT, "assests", "blender", "glb")
GLB_PATH = os.path.join(OUTPUT_DIR, "sun.glb")
BLEND_PATH = os.path.join(OUTPUT_DIR, "sun.blend")


# -----------------------------------------------------------------------------
# Deterministic procedural color generation (no external image files)
# -----------------------------------------------------------------------------


def lattice_value(x, y, z, seed):
    """Fast deterministic pseudo-random value for an integer 3D lattice point."""
    value = (x * 73856093) ^ (y * 19349663) ^ (z * 83492791) ^ seed
    value = (value ^ (value >> 13)) * 1274126177
    value ^= value >> 16
    return (value & 0x00FFFFFF) / 16777215.0


def smooth_noise(x, y, z, seed):
    """Trilinearly interpolated value noise with smooth lattice transitions."""
    x0, y0, z0 = math.floor(x), math.floor(y), math.floor(z)
    fx, fy, fz = x - x0, y - y0, z - z0
    fx = fx * fx * (3.0 - 2.0 * fx)
    fy = fy * fy * (3.0 - 2.0 * fy)
    fz = fz * fz * (3.0 - 2.0 * fz)

    c000 = lattice_value(x0, y0, z0, seed)
    c100 = lattice_value(x0 + 1, y0, z0, seed)
    c010 = lattice_value(x0, y0 + 1, z0, seed)
    c110 = lattice_value(x0 + 1, y0 + 1, z0, seed)
    c001 = lattice_value(x0, y0, z0 + 1, seed)
    c101 = lattice_value(x0 + 1, y0, z0 + 1, seed)
    c011 = lattice_value(x0, y0 + 1, z0 + 1, seed)
    c111 = lattice_value(x0 + 1, y0 + 1, z0 + 1, seed)

    x00 = c000 + (c100 - c000) * fx
    x10 = c010 + (c110 - c010) * fx
    x01 = c001 + (c101 - c001) * fx
    x11 = c011 + (c111 - c011) * fx
    y0_value = x00 + (x10 - x00) * fy
    y1_value = x01 + (x11 - x01) * fy
    return y0_value + (y1_value - y0_value) * fz


def create_granulation_image():
    """Bake seamless spherical fBm into an in-memory, packable color image."""
    print("[ORBITAL Sun] Generating seamless procedural granulation map...")
    image = bpy.data.images.new(
        OBJECT_PREFIX + "Procedural Granulation",
        width=TEXTURE_WIDTH,
        height=TEXTURE_HEIGHT,
        alpha=True,
        float_buffer=False,
    )
    image.colorspace_settings.name = "Non-Color"  # Pixel values are authored as linear RGB.
    pixels = array.array("f")
    append = pixels.extend

    for row in range(TEXTURE_HEIGHT):
        latitude = math.pi * row / (TEXTURE_HEIGHT - 1)
        sin_latitude = math.sin(latitude)
        z = math.cos(latitude)
        for column in range(TEXTURE_WIDTH):
            longitude = (2.0 * math.pi * column) / TEXTURE_WIDTH
            x = sin_latitude * math.cos(longitude)
            y = sin_latitude * math.sin(longitude)

            broad = smooth_noise(x * 13.0, y * 13.0, z * 13.0, 17)
            granules = smooth_noise(x * 58.0, y * 58.0, z * 58.0, 91)
            fine = smooth_noise(x * 145.0, y * 145.0, z * 145.0, 203)
            variation = (broad - 0.5) * 0.22 + (granules - 0.5) * 0.42 + (fine - 0.5) * 0.12
            brightness = max(0.52, min(1.0, 0.82 + variation))

            # Warm photospheric orange with restrained golden-hot granule centers.
            red = min(1.0, brightness * (0.94 + granules * 0.10))
            green = min(0.58, brightness * (0.19 + granules * 0.20 + broad * 0.035))
            blue = min(0.065, brightness * (0.006 + fine * 0.035))
            append((red, green, blue, 1.0))

    image.pixels.foreach_set(pixels)
    image.pack()
    image["procedural_source"] = "Deterministic 3D spherical value-noise fBm; generated in create_sun.py"
    return image


# -----------------------------------------------------------------------------
# Scene and collection organization
# -----------------------------------------------------------------------------


def remove_collection_tree(collection):
    """Remove only the previous generated Sun collection and its owned objects."""
    for child in list(collection.children):
        remove_collection_tree(child)
    for obj in list(collection.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.collections.remove(collection)


def get_sun_scene():
    scene = next(
        (item for item in bpy.data.scenes if item.get(SCENE_MARKER) == SCENE_MARKER_VALUE),
        None,
    )
    if scene is None:
        scene = bpy.data.scenes.new(SCENE_NAME)
        scene[SCENE_MARKER] = SCENE_MARKER_VALUE
    scene.name = SCENE_NAME
    if bpy.context.window is not None:
        bpy.context.window.scene = scene

    old_root = scene.collection.children.get(ROOT_COLLECTION_NAME)
    if old_root is not None:
        remove_collection_tree(old_root)

    root = bpy.data.collections.new(ROOT_COLLECTION_NAME)
    scene.collection.children.link(root)
    groups = {}
    for label in ("Surface", "Corona", "Preview Rig"):
        collection = bpy.data.collections.new("ORBITAL | Sun " + label)
        root.children.link(collection)
        groups[label] = collection
    return scene, root, groups


def link_to_collection(obj, collection):
    for old_collection in list(obj.users_collection):
        old_collection.objects.unlink(obj)
    collection.objects.link(obj)


def safe_set(owner, attribute, value):
    """Set optional/version-sensitive Blender properties without hard failure."""
    try:
        setattr(owner, attribute, value)
    except (AttributeError, TypeError, ValueError):
        pass


def node_socket(node, *names):
    for name in names:
        socket = node.inputs.get(name)
        if socket is not None:
            return socket
    raise RuntimeError("Expected shader socket missing: " + ", ".join(names))


# -----------------------------------------------------------------------------
# Materials and model geometry
# -----------------------------------------------------------------------------


def create_surface_material(image):
    material = bpy.data.materials.new(OBJECT_PREFIX + "MAT_Photosphere")
    material.use_nodes = True
    material.diffuse_color = (1.0, 0.28, 0.035, 1.0)
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    nodes.clear()

    output = nodes.new("ShaderNodeOutputMaterial")
    output.location = (700, 100)
    principled = nodes.new("ShaderNodeBsdfPrincipled")
    principled.location = (390, 100)
    node_socket(principled, "Roughness").default_value = 0.92
    node_socket(principled, "Metallic").default_value = 0.0
    node_socket(principled, "Emission Color", "Emission").default_value = (1.0, 0.28, 0.035, 1.0)
    node_socket(principled, "Emission Strength").default_value = 0.72

    texture = nodes.new("ShaderNodeTexImage")
    texture.name = "Baked Procedural Solar Granulation"
    texture.label = "Packed, seamless solar granulation (GLB-safe)"
    texture.location = (-440, 220)
    texture.image = image
    texture.interpolation = "Linear"
    texture.extension = "REPEAT"
    links.new(texture.outputs["Color"], node_socket(principled, "Base Color"))
    links.new(texture.outputs["Color"], node_socket(principled, "Emission Color", "Emission"))

    # Shader-node microvariation improves Blender renders; baked color carries
    # the visible surface structure into glTF, which cannot represent Noise nodes.
    coordinates = nodes.new("ShaderNodeTexCoord")
    coordinates.location = (-700, -220)
    noise = nodes.new("ShaderNodeTexNoise")
    noise.name = "Fine Photospheric Relief"
    noise.label = "Subtle procedural micro-relief"
    noise.location = (-440, -220)
    noise.inputs["Scale"].default_value = 72.0
    noise.inputs["Detail"].default_value = 3.0
    bump = nodes.new("ShaderNodeBump")
    bump.location = (100, -160)
    bump.inputs["Strength"].default_value = 0.028
    bump.inputs["Distance"].default_value = 0.007
    links.new(coordinates.outputs["Generated"], noise.inputs["Vector"])
    links.new(noise.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], node_socket(principled, "Normal"))
    links.new(principled.outputs["BSDF"], output.inputs["Surface"])

    material["gltf_material"] = "Principled BSDF with packed base-color and emissive granulation texture"
    material["emission_strength"] = 0.72
    return material


def create_corona_material(name, color, alpha, emission_strength):
    material = bpy.data.materials.new(OBJECT_PREFIX + name)
    material.use_nodes = True
    material.diffuse_color = (color[0], color[1], color[2], alpha)
    safe_set(material, "surface_render_method", "BLENDED")
    safe_set(material, "use_backface_culling", False)
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    nodes.clear()

    output = nodes.new("ShaderNodeOutputMaterial")
    output.location = (420, 80)
    principled = nodes.new("ShaderNodeBsdfPrincipled")
    principled.location = (100, 80)
    node_socket(principled, "Base Color").default_value = (*color, 1.0)
    node_socket(principled, "Roughness").default_value = 1.0
    node_socket(principled, "Alpha").default_value = alpha
    node_socket(principled, "Emission Color", "Emission").default_value = (*color, 1.0)
    node_socket(principled, "Emission Strength").default_value = emission_strength
    links.new(principled.outputs["BSDF"], output.inputs["Surface"])
    material["purpose"] = "Subtle warm, translucent solar-corona layer; glTF Principled alpha/emission"
    return material


def make_uv_sphere(name, radius, collection, material, segments=SUN_SEGMENTS, rings=SUN_RINGS):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=segments,
        ring_count=rings,
        radius=radius,
        location=(0.0, 0.0, 0.0),
    )
    obj = bpy.context.object
    obj.name = name
    obj.data.name = name + "_MESH"
    for polygon in obj.data.polygons:
        polygon.use_smooth = True
    obj.data.materials.clear()
    obj.data.materials.append(material)
    link_to_collection(obj, collection)
    obj.location = (0.0, 0.0, 0.0)
    obj.rotation_euler = (0.0, 0.0, 0.0)
    obj.scale = (1.0, 1.0, 1.0)
    return obj


def create_preview_rig(scene, collection):
    camera_data = bpy.data.cameras.new(OBJECT_PREFIX + "Preview_Camera_Data")
    camera = bpy.data.objects.new(OBJECT_PREFIX + "Preview_Camera", camera_data)
    collection.objects.link(camera)
    camera.location = (0.0, -5.9, 1.15)
    direction = Vector((0.0, 0.0, 0.0)) - camera.location
    camera.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    camera_data.lens = 52.0
    scene.camera = camera

    light_data = bpy.data.lights.new(OBJECT_PREFIX + "Preview_Area_Light_Data", type="AREA")
    light = bpy.data.objects.new(OBJECT_PREFIX + "Preview_Area_Light", light_data)
    collection.objects.link(light)
    light.location = (-3.5, -4.0, 3.0)
    light_data.energy = 450.0
    light_data.shape = "DISK"
    light_data.size = 4.5
    light.rotation_euler = (Vector((0.0, 0.0, 0.0)) - light.location).to_track_quat("-Z", "Y").to_euler()

    world = bpy.data.worlds.new(OBJECT_PREFIX + "Preview_World")
    world.use_nodes = True
    background = world.node_tree.nodes.get("Background")
    if background:
        background.inputs["Color"].default_value = (0.0015, 0.002, 0.006, 1.0)
        background.inputs["Strength"].default_value = 0.12
    scene.world = world


def configure_scene(scene):
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 1200
    scene.render.resolution_y = 1200
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.film_transparent = False
    scene.render.resolution_percentage = 100
    scene.view_settings.view_transform = "AgX"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.filepath = os.path.join(OUTPUT_DIR, "sun_preview.png")
    scene.camera.data.dof.use_dof = False


def build_sun():
    if bpy.app.version < (5, 2, 0):
        raise RuntimeError(
            "This generator targets Blender 5.2.2 LTS; found Blender "
            + bpy.app.version_string
        )

    os.makedirs(OUTPUT_DIR, exist_ok=True)
    print("[ORBITAL Sun] Blender " + bpy.app.version_string)
    print("[ORBITAL Sun] Project root: " + PROJECT_ROOT)
    print("[ORBITAL Sun] Earth reference radius = 1.0; cinematic Sun radius = 1.25")

    scene, _root, groups = get_sun_scene()
    image = create_granulation_image()
    surface_material = create_surface_material(image)

    surface = make_uv_sphere(
        OBJECT_PREFIX + "Photosphere",
        SUN_RADIUS,
        groups["Surface"],
        surface_material,
    )
    surface["reference_scale"] = "Radius 1.25; ORBITAL Earth GLB radius is 1.0 Blender unit"
    surface["origin"] = "Sphere center at world origin"

    inner_corona = create_corona_material(
        "MAT_Corona_Inner", (1.0, 0.30, 0.055), alpha=0.035, emission_strength=0.24
    )
    outer_corona = create_corona_material(
        "MAT_Corona_Outer", (1.0, 0.19, 0.025), alpha=0.014, emission_strength=0.36
    )
    make_uv_sphere(
        OBJECT_PREFIX + "Corona_Inner",
        SUN_RADIUS * 1.035,
        groups["Corona"],
        inner_corona,
        segments=160,
        rings=96,
    )
    make_uv_sphere(
        OBJECT_PREFIX + "Corona_Outer",
        SUN_RADIUS * 1.095,
        groups["Corona"],
        outer_corona,
        segments=160,
        rings=96,
    )

    create_preview_rig(scene, groups["Preview Rig"])
    configure_scene(scene)

    # Keep the Sun model and preview rig in the backup, but export only the
    # three model meshes. Cameras and lights are intentionally excluded from GLB.
    export_objects = [surface] + list(groups["Corona"].objects)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in export_objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = surface

    blend_saved = False
    try:
        print("[ORBITAL Sun] Saving editable Blender backup: " + BLEND_PATH)
        bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
        blend_saved = True
        print("[ORBITAL Sun] Exporting GLB: " + GLB_PATH)
        bpy.ops.export_scene.gltf(
            filepath=GLB_PATH,
            export_format="GLB",
            use_selection=True,
            export_apply=True,
            export_materials="EXPORT",
            export_image_format="AUTO",
        )
    except Exception:
        print("[ORBITAL Sun] ERROR during save/export.")
        traceback.print_exc()
        raise

    if not os.path.isfile(GLB_PATH) or os.path.getsize(GLB_PATH) == 0:
        raise RuntimeError("Blender reported export completion, but the GLB is missing or empty.")
    if not blend_saved or not os.path.isfile(BLEND_PATH):
        raise RuntimeError("The editable .blend backup was not created.")

    print("[ORBITAL Sun] Complete.")
    print("[ORBITAL Sun] GLB:   " + GLB_PATH)
    print("[ORBITAL Sun] Blend: " + BLEND_PATH)
    print("[ORBITAL Sun] Model origin: (0, 0, 0); scale: 1.25 Earth radii")


if __name__ == "__main__":
    try:
        build_sun()
    except Exception:
        print("[ORBITAL Sun] Generation failed; see traceback above.")
        raise
