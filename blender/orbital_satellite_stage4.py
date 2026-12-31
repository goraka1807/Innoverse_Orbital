"""ORBITAL satellite — Stage 4 professional lighting and cinematic rendering.

Blender 5.2.2 LTS. This is a render-stage extension only: it loads the existing
Stage 3 .blend file and adds cameras, studio lights, and render settings. It
never runs an earlier modelling script or alters satellite geometry/materials.

Expected input: blender/output/orbital_satellite_stage3.blend
Optional path overrides:
  ORBITAL_STAGE3_BLEND  exact Stage 3 .blend path
  ORBITAL_OUTPUT_DIR    output root (default: blender/output)
"""

import math
import os
import bpy
from mathutils import Vector


# ---------------------------------------------------------------------------
# Input and output paths
# ---------------------------------------------------------------------------

PREFIX = "ORBITAL | "
SCENE_NAME = "ORBITAL_Stage1_Inspection"
STAGE3_COLLECTION = PREFIX + "Stage 3 Engineering Details"
STAGE4_COLLECTION = PREFIX + "Stage 4 Cameras and Lighting"
STAGE4_LIGHTS_COLLECTION = PREFIX + "Stage 4 | Studio Lighting"
STAGE4_CAMERAS_COLLECTION = PREFIX + "Stage 4 | Cameras"


def script_directory():
    path = globals().get("__file__")
    if path:
        return os.path.dirname(os.path.abspath(path))
    for text in bpy.data.texts:
        if text.name == "orbital_satellite_stage4.py" and text.filepath:
            return os.path.dirname(bpy.path.abspath(text.filepath))
    blend_directory = os.path.dirname(bpy.data.filepath) if bpy.data.filepath else os.getcwd()
    if os.path.basename(blend_directory).lower() == "output":
        blend_directory = os.path.dirname(blend_directory)
    if os.path.basename(blend_directory).lower() in {"assets", "assests"}:
        blend_directory = os.path.dirname(blend_directory)
    candidate = os.path.join(blend_directory, "blender")
    return candidate if os.path.isdir(candidate) else blend_directory


SCRIPT_DIR = script_directory()
OUTPUT_DIR = os.path.abspath(os.path.expanduser(
    os.environ.get("ORBITAL_OUTPUT_DIR", os.path.join(SCRIPT_DIR, "output"))
))
stage3_override = os.environ.get("ORBITAL_STAGE3_BLEND")
stage3_candidates = (
    [os.path.abspath(os.path.expanduser(stage3_override))]
    if stage3_override else [
        os.path.join(OUTPUT_DIR, "orbital_satellite_stage3.blend"),
        os.path.join(os.path.dirname(SCRIPT_DIR), "assests", "orbital_satellite_stage3.blend"),
        os.path.join(os.path.dirname(SCRIPT_DIR), "assets", "orbital_satellite_stage3.blend"),
    ]
)
STAGE3_BLEND = next((path for path in stage3_candidates if os.path.isfile(path)), stage3_candidates[0])
STAGE4_BLEND = os.path.join(OUTPUT_DIR, "orbital_satellite_stage4.blend")
RENDER_DIR = os.path.join(OUTPUT_DIR, "stage4_renders")
os.makedirs(RENDER_DIR, exist_ok=True)

if not os.path.isfile(STAGE3_BLEND):
    raise FileNotFoundError(
        "Stage 4 requires the saved Stage 3 project and will not rebuild it. "
        f"Expected input: {STAGE3_BLEND}. Run the Stage 3 script in Blender first, "
        "or set ORBITAL_STAGE3_BLEND to the saved project path."
    )

print(f"Opening Stage 3 model as read-only source: {STAGE3_BLEND}")
bpy.ops.wm.open_mainfile(filepath=STAGE3_BLEND)

SCENE = bpy.data.scenes.get(SCENE_NAME)
SATELLITE_ROOT = bpy.data.objects.get(PREFIX + "Satellite Root")
if SCENE is None or SATELLITE_ROOT is None:
    raise RuntimeError(
        "The Stage 3 file is missing the expected inspection scene or satellite root. "
        f"Scene found: {SCENE is not None}; root found: {SATELLITE_ROOT is not None}."
    )
if bpy.context.window:
    bpy.context.window.scene = SCENE

# Fail visibly for missing expected model systems while still allowing
# reasonable renders when a particular optional subsystem is absent.
EXPECTED_OBJECTS = (
    PREFIX + "Spacecraft Bus Root",
    PREFIX + "Solar Array Left",
    PREFIX + "Solar Array Right",
    PREFIX + "Optical Telescope Assembly",
    PREFIX + "High Gain Antenna Assembly",
    PREFIX + "Star Tracker A",
    PREFIX + "Thruster Assembly -1_-1",
)
missing = [name for name in EXPECTED_OBJECTS if bpy.data.objects.get(name) is None]
if missing:
    for name in missing:
        print(f"WARNING: expected Stage 3 object missing: {name}")
else:
    print("Stage 3 required component roots found.")
if bpy.data.collections.get(STAGE3_COLLECTION) is None:
    print(f"WARNING: Stage 3 detail collection missing: {STAGE3_COLLECTION}")


# ---------------------------------------------------------------------------
# Stage 4-only camera and light collections (idempotent on reruns)
# ---------------------------------------------------------------------------

def remove_generated_collection(collection):
    for child in list(collection.children):
        remove_generated_collection(child)
    for obj in list(collection.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.collections.remove(collection, do_unlink=True)


old = bpy.data.collections.get(STAGE4_COLLECTION)
if old:
    remove_generated_collection(old)

stage4_collection = bpy.data.collections.new(STAGE4_COLLECTION)
SCENE.collection.children.link(stage4_collection)
LIGHTS_COLLECTION = bpy.data.collections.new(STAGE4_LIGHTS_COLLECTION)
CAMERAS_COLLECTION = bpy.data.collections.new(STAGE4_CAMERAS_COLLECTION)
stage4_collection.children.link(LIGHTS_COLLECTION)
stage4_collection.children.link(CAMERAS_COLLECTION)


# ---------------------------------------------------------------------------
# Premium studio environment and controlled, broad-source lighting
# ---------------------------------------------------------------------------

def aim_at(obj, target):
    direction = Vector(target) - obj.location
    if direction.length == 0:
        raise ValueError(f"Cannot aim {obj.name}: camera/light target equals its location.")
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def create_area_light(name, location, target, power, color, shape, size_x, size_y=None):
    data = bpy.data.lights.new(PREFIX + name + " Data", "AREA")
    data.energy = power
    data.color = color
    data.shape = shape
    data.size = size_x
    if shape == "RECTANGLE" and size_y is not None:
        data.size_y = size_y
    light = bpy.data.objects.new(PREFIX + name, data)
    LIGHTS_COLLECTION.objects.link(light)
    light.location = location
    aim_at(light, target)
    return light


# Remove the previous stage's render illumination only within this Stage 4
# copy. It prevents mixed lighting while leaving all satellite components intact.
for obj in SCENE.objects:
    if obj.type == "LIGHT":
        obj.hide_render = True

world = SCENE.world
if world is None:
    world = bpy.data.worlds.new(PREFIX + "Stage 4 Dark Studio World")
else:
    # Use a Stage 4 world copy so the Stage 3 file's world remains untouched.
    world = world.copy()
    world.name = PREFIX + "Stage 4 Dark Studio World"
SCENE.world = world
world.use_nodes = True
background = world.node_tree.nodes.get("Background")
if background:
    background.inputs["Color"].default_value = (0.010, 0.015, 0.026, 1.0)
    background.inputs["Strength"].default_value = 0.22

# Large soft key for foil and bus geometry, neutral fill, and cool silhouette rim.
create_area_light("Hero Soft Key", (4.0, -5.5, 8.0), (0.0, 0.0, 0.0),
                  1550, (1.0, 0.91, 0.79), "DISK", 6.0)
create_area_light("Broad Cool Fill", (-5.0, -2.5, 3.0), (0.0, 0.0, 0.0),
                  1050, (0.66, 0.78, 1.0), "DISK", 7.0)
create_area_light("Array and Bus Rim", (-2.0, 5.5, 5.5), (0.0, 0.0, 0.0),
                  1900, (0.78, 0.88, 1.0), "RECTANGLE", 5.0, 3.0)
# A broad overhead reflection card helps show photovoltaic cell boundaries
# without emitting/glowing the panels.
create_area_light("Solar Cell Reflection Card", (1.5, 0.0, 8.5), (0.0, 0.0, 0.0),
                  750, (0.90, 0.95, 1.0), "RECTANGLE", 7.5, 2.5)
create_area_light("Payload Detail Bounce", (4.0, -5.0, -2.5), (0.0, 0.0, -0.7),
                  420, (0.84, 0.90, 1.0), "RECTANGLE", 3.0, 2.0)


# ---------------------------------------------------------------------------
# Dedicated presentation and inspection cameras
# ---------------------------------------------------------------------------

def create_camera(name, location, target, lens=55, camera_type="PERSP", ortho_scale=10.5):
    data = bpy.data.cameras.new(PREFIX + name + " Data")
    data.lens = lens
    data.type = camera_type
    if camera_type == "ORTHO":
        data.ortho_scale = ortho_scale
    data.dof.use_dof = False
    camera = bpy.data.objects.new(PREFIX + name, data)
    CAMERAS_COLLECTION.objects.link(camera)
    camera.location = location
    aim_at(camera, target)
    return camera


CAMERA_DEFINITIONS = (
    ("Hero", "satellite_hero.png", (12.5, -14.5, 9.0), (0.0, 0.0, -0.05), 48, "PERSP", 10.5),
    # The modest elevation exposes the +Z-facing PV surfaces while retaining
    # the +X forward presentation and full wing-to-wing silhouette.
    ("Front", "satellite_front.png", (12.0, 0.0, 7.0), (0.0, 0.0, -0.10), 55, "ORTHO", 12.0),
    ("Side", "satellite_side.png", (2.2, -12.0, 1.5), (0.0, 0.0, 0.0), 55, "ORTHO", 10.8),
    ("Top", "satellite_top.png", (0.0, -0.3, 12.0), (0.0, 0.0, 0.0), 55, "ORTHO", 14.0),
    ("Solar Array Detail", "solar_array_detail.png", (3.0, 3.0, 3.4), (0.0, 2.6, 0.0), 70, "PERSP", 4.0),
    ("Telescope Detail", "telescope_detail.png", (3.4, -4.0, -4.1), (0.0, 0.0, -1.55), 75, "PERSP", 4.0),
    ("Communication Detail", "antenna_detail.png", (4.0, -3.5, 1.55), (0.98, -0.13, 0.30), 75, "PERSP", 4.0),
    ("Thruster Detail", "thruster_detail.png", (3.5, -4.0, -3.6), (0.0, 0.0, -1.08), 72, "PERSP", 4.0),
)
CAMERAS = []
for label, filename, location, target, lens, camera_type, ortho_scale in CAMERA_DEFINITIONS:
    camera = create_camera("Stage 4 " + label + " Camera", location, target,
                           lens, camera_type, ortho_scale)
    CAMERAS.append((label, filename, camera))


# ---------------------------------------------------------------------------
# Render quality and colour management
# ---------------------------------------------------------------------------

SCENE.render.engine = "CYCLES"
SCENE.cycles.samples = 96
SCENE.cycles.use_denoising = True
SCENE.render.resolution_x = 1920
SCENE.render.resolution_y = 1280
SCENE.render.image_settings.file_format = "PNG"
SCENE.render.image_settings.color_mode = "RGB"
SCENE.render.film_transparent = False
SCENE.render.use_file_extension = True
SCENE.render.resolution_percentage = 100
SCENE.view_settings.view_transform = "AgX"
SCENE.view_settings.exposure = 0.0
SCENE.view_settings.gamma = 1.0
# The look name varies slightly across Blender builds; use a supported option.
look_options = {item.identifier for item in SCENE.view_settings.bl_rna.properties["look"].enum_items}
for preferred_look in ("AgX - Medium High Contrast", "Medium High Contrast"):
    if preferred_look in look_options:
        SCENE.view_settings.look = preferred_look
        break
SCENE.render.use_compositing = True
SCENE.render.use_sequencer = False
SCENE.render.image_settings.color_depth = "8"
SCENE.cycles.use_light_tree = True
SCENE.cycles.transparent_max_bounces = 0

# Save the Stage 4 project independently before the potentially lengthy render pass.
SCENE.camera = CAMERAS[0][2]
SCENE.render.filepath = os.path.join(RENDER_DIR, "satellite_hero.png")
project_directory = os.path.dirname(STAGE4_BLEND)
os.makedirs(project_directory, exist_ok=True)
print(f"Saving separate Stage 4 project: {STAGE4_BLEND}")
bpy.ops.wm.save_as_mainfile(filepath=STAGE4_BLEND)

render_warnings = []
for label, filename, camera in CAMERAS:
    SCENE.camera = camera
    SCENE.render.filepath = os.path.join(RENDER_DIR, filename)
    try:
        print(f"Rendering {label}: {SCENE.render.filepath}")
        result = bpy.ops.render.render(write_still=True, scene=SCENE.name)
        if "FINISHED" not in result or not os.path.isfile(SCENE.render.filepath):
            render_warnings.append(f"{label}: Blender returned {result} or image file was not created.")
    except Exception as error:
        render_warnings.append(f"{label}: render failed: {type(error).__name__}: {error}")
        print("WARNING: " + render_warnings[-1])

# Leave the saved project set to its hero camera. This save only targets Stage 4.
SCENE.camera = CAMERAS[0][2]
SCENE.render.filepath = os.path.join(RENDER_DIR, "satellite_hero.png")
bpy.ops.wm.save_as_mainfile(filepath=STAGE4_BLEND)

print("\nORBITAL Stage 4 outputs")
print(f"Input Stage 3 project: {STAGE3_BLEND}")
print(f"Stage 4 project: {STAGE4_BLEND}")
for _, filename, _ in CAMERAS:
    print(os.path.join(RENDER_DIR, filename))
if missing:
    print("Missing expected components: " + ", ".join(missing))
if render_warnings:
    print("Render warnings:")
    for warning in render_warnings:
        print("  - " + warning)
else:
    print("Render warnings: none")
print("Engine: Cycles; 96 samples; denoising enabled; 1920x1280 PNG; AgX.")
