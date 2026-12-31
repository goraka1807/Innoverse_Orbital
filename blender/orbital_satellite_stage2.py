"""ORBITAL Earth-observation satellite — procedural Stage 2 extension.

Blender 5.2.2 LTS | Units: metres | +X: forward | -Z: nadir/Earth

Loads the Stage 1 project when available (or generates it once), then adds
an optical payload, communications hardware, navigation sensors, and small
physical thrusters. Stage 1 objects and collections are left untouched.

Run from Blender's Text Editor or with Blender's --background/--python flags.
Set ORBITAL_OUTPUT_DIR to override the default output directory.
"""

import math
import os
import runpy
from mathutils import Vector
import bpy
import bmesh


# ---------------------------------------------------------------------------
# Paths and Stage 1 bootstrap
# ---------------------------------------------------------------------------

STAGE1_SCENE_NAME = "ORBITAL_Stage1_Inspection"
STAGE1_ROOT_NAME = "ORBITAL | Satellite Root"
PREFIX = "ORBITAL | "
STAGE2_COLLECTION_NAME = "ORBITAL | Stage 2 Components"


def find_script_directory():
    """Resolve this script's folder in file-run and Text Editor workflows."""
    path = globals().get("__file__")
    if path:
        return os.path.dirname(os.path.abspath(path))
    for text in bpy.data.texts:
        if text.name == "orbital_satellite_stage2.py" and text.filepath:
            return os.path.dirname(bpy.path.abspath(text.filepath))
    blend_dir = os.path.dirname(bpy.data.filepath) if bpy.data.filepath else os.getcwd()
    if os.path.isfile(os.path.join(blend_dir, "orbital_satellite_stage1.py")):
        return blend_dir
    if os.path.basename(blend_dir).lower() == "output":
        blend_dir = os.path.dirname(blend_dir)
    return os.path.join(blend_dir, "blender") if os.path.isdir(os.path.join(blend_dir, "blender")) else blend_dir


SCRIPT_DIR = find_script_directory()
OUTPUT_DIR = os.path.abspath(os.path.expanduser(
    os.environ.get("ORBITAL_OUTPUT_DIR", os.path.join(SCRIPT_DIR, "output"))
))
os.makedirs(OUTPUT_DIR, exist_ok=True)
STAGE1_SCRIPT = os.path.join(SCRIPT_DIR, "orbital_satellite_stage1.py")
STAGE1_BLEND = os.path.join(OUTPUT_DIR, "orbital_satellite_stage1.blend")


def stage1_is_loaded():
    scene = bpy.data.scenes.get(STAGE1_SCENE_NAME)
    return bool(scene and bpy.data.objects.get(STAGE1_ROOT_NAME))


def stage2_is_loaded():
    return bpy.data.collections.get(STAGE2_COLLECTION_NAME) is not None


# A freshly opened Stage 2 file should always start from the unmodified Stage 1
# baseline. An in-memory Stage 1 scene without Stage 2 is accepted as-is, so
# unsaved Stage 1 adjustments can be carried forward without rebuilding it.
if stage2_is_loaded() and os.path.isfile(STAGE1_BLEND):
    print(f"Loading clean Stage 1 baseline: {STAGE1_BLEND}")
    bpy.ops.wm.open_mainfile(filepath=STAGE1_BLEND)
elif not stage1_is_loaded():
    if os.path.isfile(STAGE1_BLEND):
        print(f"Loading Stage 1 project: {STAGE1_BLEND}")
        bpy.ops.wm.open_mainfile(filepath=STAGE1_BLEND)
    elif os.path.isfile(STAGE1_SCRIPT):
        print(f"Generating Stage 1 baseline from: {STAGE1_SCRIPT}")
        runpy.run_path(STAGE1_SCRIPT, run_name="__main__")
    else:
        raise FileNotFoundError(
            "Stage 1 model not found. Place orbital_satellite_stage1.py beside "
            "this script or create blender/output/orbital_satellite_stage1.blend."
        )

SCENE = bpy.data.scenes.get(STAGE1_SCENE_NAME)
if SCENE is None or bpy.data.objects.get(STAGE1_ROOT_NAME) is None:
    raise RuntimeError("The loaded file does not contain the expected Stage 1 satellite root.")
if bpy.context.window:
    bpy.context.window.scene = SCENE
SATELLITE_ROOT = bpy.data.objects[STAGE1_ROOT_NAME]


# ---------------------------------------------------------------------------
# Idempotent Stage 2 collection setup; Stage 1 collections are never removed.
# ---------------------------------------------------------------------------

def remove_collection_tree(collection):
    for child in list(collection.children):
        remove_collection_tree(child)
    for obj in list(collection.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.collections.remove(collection, do_unlink=True)


old_stage2 = bpy.data.collections.get(STAGE2_COLLECTION_NAME)
if old_stage2:
    remove_collection_tree(old_stage2)
old_stage2_studio = bpy.data.collections.get(PREFIX + "Stage 2 | Inspection Views")
if old_stage2_studio:
    remove_collection_tree(old_stage2_studio)

SPACECRAFT_COLLECTION = bpy.data.collections.get(PREFIX + "Spacecraft")
if SPACECRAFT_COLLECTION is None:
    raise RuntimeError("Stage 1 spacecraft collection is missing.")
STAGE2_ROOT_COLLECTION = bpy.data.collections.new(STAGE2_COLLECTION_NAME)
SPACECRAFT_COLLECTION.children.link(STAGE2_ROOT_COLLECTION)
PAYLOAD_COLLECTION = bpy.data.collections.new(PREFIX + "Stage 2 | Optical Payload")
COMM_COLLECTION = bpy.data.collections.new(PREFIX + "Stage 2 | Communications")
NAV_COLLECTION = bpy.data.collections.new(PREFIX + "Stage 2 | Navigation")
PROPULSION_COLLECTION = bpy.data.collections.new(PREFIX + "Stage 2 | Propulsion")
for collection in (PAYLOAD_COLLECTION, COMM_COLLECTION, NAV_COLLECTION, PROPULSION_COLLECTION):
    STAGE2_ROOT_COLLECTION.children.link(collection)

STUDIO_COLLECTION = bpy.data.collections.new(PREFIX + "Stage 2 | Inspection Views")
SCENE.collection.children.link(STUDIO_COLLECTION)


# ---------------------------------------------------------------------------
# Stage 2-only PBR materials. Existing Stage 1 materials are not edited.
# ---------------------------------------------------------------------------

def make_material(name, color, metallic=0.0, roughness=0.35, coat=0.0,
                  transmission=0.0):
    full_name = PREFIX + "Stage 2 | " + name
    material = bpy.data.materials.get(full_name)
    if material is None:
        material = bpy.data.materials.new(full_name)
    material.diffuse_color = (*color, 1.0)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1.0)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in shader.inputs:
        shader.inputs["Coat Weight"].default_value = coat
    if "Transmission Weight" in shader.inputs:
        shader.inputs["Transmission Weight"].default_value = transmission
    elif "Transmission" in shader.inputs:
        shader.inputs["Transmission"].default_value = transmission
    return material


STRUCTURE = make_material("Graphite Titanium", (0.055, 0.068, 0.082), 0.78, 0.31)
ALUMINIUM = make_material("Precision Anodised Aluminium", (0.46, 0.51, 0.56), 0.84, 0.25)
TITANIUM = make_material("Titanium Alloy", (0.28, 0.32, 0.36), 0.88, 0.29)
GOLD = make_material("Optical Baffle Gold", (0.60, 0.34, 0.10), 0.76, 0.30)
DARK_METAL = make_material("Nozzle Interior Dark Metal", (0.018, 0.025, 0.034), 0.72, 0.30)
OPTICAL_GLASS = make_material(
    "Optical Glass Deep Blue", (0.008, 0.025, 0.080), 0.28, 0.12, 0.42, 0.16
)
OPTICAL_COATING = make_material(
    "Optical Coating Violet Blue", (0.035, 0.055, 0.17), 0.52, 0.16, 0.50, 0.04
)
ANTENNA_DIELECTRIC = make_material("Antenna Ceramic", (0.71, 0.73, 0.70), 0.10, 0.27)


# ---------------------------------------------------------------------------
# Reusable low-poly component geometry helpers
# ---------------------------------------------------------------------------

def add_mesh_object(name, collection, vertices, faces, material, parent,
                    location=(0.0, 0.0, 0.0), rotation=None, smooth=False):
    mesh = bpy.data.meshes.new(PREFIX + name + " Mesh")
    mesh.from_pydata(vertices, [], faces)
    mesh.materials.append(material)
    for polygon in mesh.polygons:
        polygon.material_index = 0
        polygon.use_smooth = smooth
    mesh.update()
    obj = bpy.data.objects.new(PREFIX + name, mesh)
    collection.objects.link(obj)
    obj.parent = parent
    obj.location = location
    if rotation is not None:
        obj.rotation_mode = "QUATERNION"
        obj.rotation_quaternion = rotation
    return obj


def add_bmesh_object(name, collection, builder, material, parent,
                     location=(0.0, 0.0, 0.0), rotation=None, smooth=False):
    bm = bmesh.new()
    builder(bm)
    bm.verts.index_update()
    vertices = [tuple(vertex.co) for vertex in bm.verts]
    faces = [[vertex.index for vertex in face.verts] for face in bm.faces]
    bm.free()
    return add_mesh_object(name, collection, vertices, faces, material, parent,
                           location, rotation, smooth)


def add_box(name, collection, center, size, material, parent, bevel=0.0):
    def build(bm):
        bmesh.ops.create_cube(bm, size=1.0)
        bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    obj = add_bmesh_object(name, collection, build, material, parent, center)
    if bevel > 0.0:
        modifier = obj.modifiers.new("Machined edge radii", "BEVEL")
        modifier.width = min(bevel, min(size) * 0.45)
        modifier.segments = 2
        modifier.limit_method = "ANGLE"
    return obj


def add_cylinder(name, collection, center, radius, depth, material, parent,
                 axis=(0.0, 0.0, 1.0), segments=24, radius_top=None,
                 cap_ends=True, smooth=True):
    direction = Vector(axis).normalized()
    rotation = Vector((0.0, 0.0, 1.0)).rotation_difference(direction)
    upper_radius = radius if radius_top is None else radius_top

    def build(bm):
        bmesh.ops.create_cone(
            bm, cap_ends=cap_ends, segments=segments,
            radius1=radius, radius2=upper_radius, depth=depth,
        )
    return add_bmesh_object(name, collection, build, material, parent,
                            center, rotation, smooth)


def add_rod(name, collection, start, end, radius, material, parent, segments=10):
    start, end = Vector(start), Vector(end)
    delta = end - start
    if delta.length < 1e-6:
        return None
    return add_cylinder(name, collection, (start + end) * 0.5, radius,
                        delta.length, material, parent, delta.normalized(), segments)


def add_torus(name, collection, center, major_radius, minor_radius, material,
              parent, axis=(0.0, 0.0, 1.0), major_segments=32, minor_segments=8):
    verts, faces = [], []
    for i in range(major_segments):
        theta = 2.0 * math.pi * i / major_segments
        for j in range(minor_segments):
            phi = 2.0 * math.pi * j / minor_segments
            radial = major_radius + minor_radius * math.cos(phi)
            verts.append((radial * math.cos(theta), radial * math.sin(theta),
                          minor_radius * math.sin(phi)))
    for i in range(major_segments):
        for j in range(minor_segments):
            a = i * minor_segments + j
            b = ((i + 1) % major_segments) * minor_segments + j
            c = ((i + 1) % major_segments) * minor_segments + (j + 1) % minor_segments
            d = i * minor_segments + (j + 1) % minor_segments
            faces.append((a, b, c, d))
    rotation = Vector((0.0, 0.0, 1.0)).rotation_difference(Vector(axis).normalized())
    return add_mesh_object(name, collection, verts, faces, material, parent,
                           center, rotation, smooth=True)


def make_root(name, collection, location=(0.0, 0.0, 0.0), axis=(0, 0, 1)):
    root = bpy.data.objects.new(PREFIX + name, None)
    collection.objects.link(root)
    root.parent = stage2_root
    root.location = location
    root.rotation_mode = "QUATERNION"
    root.rotation_quaternion = Vector((0.0, 0.0, 1.0)).rotation_difference(Vector(axis).normalized())
    root.empty_display_type = "PLAIN_AXES"
    root.empty_display_size = 0.13
    return root


def make_parabolic_reflector(name, collection, parent, radius=0.34,
                             focal_length=0.24, thickness=0.008,
                             radial_steps=12, segments=48):
    """Create a thin, closed, concave parabolic reflector facing local +Z."""
    verts, faces = [], []
    ring_count = radial_steps + 1
    for layer in (0, 1):
        for ring in range(ring_count):
            r = radius * ring / radial_steps
            z = (r * r) / (4.0 * focal_length) - layer * thickness
            for segment in range(segments):
                angle = 2.0 * math.pi * segment / segments
                verts.append((r * math.cos(angle), r * math.sin(angle), z))
    layer_size = ring_count * segments
    for layer in (0, 1):
        offset = layer * layer_size
        for ring in range(radial_steps):
            for segment in range(segments):
                a = offset + ring * segments + segment
                b = offset + ring * segments + (segment + 1) % segments
                c = offset + (ring + 1) * segments + (segment + 1) % segments
                d = offset + (ring + 1) * segments + segment
                faces.append((a, d, c, b) if layer == 0 else (b, c, d, a))
    outer_front = radial_steps * segments
    outer_back = layer_size + radial_steps * segments
    for segment in range(segments):
        next_segment = (segment + 1) % segments
        faces.append((outer_front + segment, outer_back + segment,
                      outer_back + next_segment, outer_front + next_segment))
    rotation = Vector((0.0, 0.0, 1.0)).rotation_difference(Vector((1.0, 0.0, 0.0)))
    obj = add_mesh_object(name, collection, verts, faces, ALUMINIUM, parent,
                          rotation=rotation, smooth=True)
    obj["reflector_profile"] = "paraboloid"
    obj["focal_length_m"] = focal_length
    return obj


# ---------------------------------------------------------------------------
# Stage 2 root and optical Earth-observation payload
# ---------------------------------------------------------------------------

stage2_root = bpy.data.objects.new(PREFIX + "Stage 2 Systems Root", None)
STAGE2_ROOT_COLLECTION.objects.link(stage2_root)
stage2_root.parent = SATELLITE_ROOT
stage2_root.empty_display_type = "PLAIN_AXES"
stage2_root.empty_display_size = 0.15
stage2_root["stage"] = 2
stage2_root["description"] = "Optical payload, communications, navigation, and propulsion"

# The instrument is mounted beneath the nadir deck. Its local +Z axis is
# aligned with spacecraft -Z, keeping the optical aperture pointed at Earth.
telescope = make_root("Optical Telescope Assembly", PAYLOAD_COLLECTION,
                      (0.0, 0.0, -0.91), (0.0, 0.0, -1.0))
telescope["boresight"] = "spacecraft -Z (nadir)"
telescope["component"] = "Earth-observation optical payload"

add_box("Telescope Rear Instrument Housing", PAYLOAD_COLLECTION,
        (0.0, 0.0, 0.13), (0.38, 0.34, 0.25), STRUCTURE, telescope, 0.025)
for side in (-1, 1):
    add_box(f"Telescope Housing MLI Side {side:+d}", PAYLOAD_COLLECTION,
        (side * 0.193, 0.0, 0.13), (0.012, 0.29, 0.17), GOLD, telescope, 0.003)
    add_box(f"Telescope Housing MLI Edge {side:+d}", PAYLOAD_COLLECTION,
        (0.0, side * 0.173, 0.13), (0.36, 0.012, 0.17), GOLD, telescope, 0.003)
# Leave an instrument face exposed with a dark optical bench inset.
add_box("Telescope Rear Optical Bench", PAYLOAD_COLLECTION,
        (0.0, 0.0, 0.265), (0.29, 0.25, 0.025), TITANIUM, telescope, 0.008)

# Three barrel sections, flanges, and restrained thermal-baffle accents.
for index, (z, radius, depth) in enumerate(((0.34, 0.145, 0.16),
                                             (0.51, 0.128, 0.18),
                                             (0.72, 0.108, 0.24),
                                             (0.94, 0.096, 0.18)), start=1):
    add_cylinder(f"Telescope Barrel Section {index:02d}", PAYLOAD_COLLECTION,
                 (0.0, 0.0, z), radius, depth, STRUCTURE, telescope, segments=32)
    add_torus(f"Telescope Barrel Flange {index:02d}", PAYLOAD_COLLECTION,
              (0.0, 0.0, z - depth * 0.47), radius * 1.055, 0.009,
              ALUMINIUM, telescope, major_segments=32)

for index, z in enumerate((0.60, 0.67, 0.74, 0.81), start=1):
    add_torus(f"Telescope Sunshade Baffle Ring {index:02d}", PAYLOAD_COLLECTION,
              (0.0, 0.0, z), 0.112 - (index - 1) * 0.004, 0.0035,
              GOLD, telescope, major_segments=32, minor_segments=6)

# Lens stack at the exposed nadir aperture; blue/violet layers suggest coated glass.
add_cylinder("Telescope Objective Retaining Ring", PAYLOAD_COLLECTION,
             (0.0, 0.0, 1.045), 0.098, 0.018, ALUMINIUM, telescope, segments=40)
add_cylinder("Telescope Front Optical Aperture", PAYLOAD_COLLECTION,
             (0.0, 0.0, 1.057), 0.083, 0.006, OPTICAL_GLASS, telescope,
             segments=40, smooth=True)
add_cylinder("Telescope Coated Lens Inner Reflection", PAYLOAD_COLLECTION,
             (0.0, 0.0, 1.061), 0.054, 0.0025, OPTICAL_COATING, telescope,
             segments=40, smooth=True)

# Paired machined brackets tie the rear housing into the underside deck.
for side in (-1, 1):
    add_box(f"Telescope Mount Foot {side:+d}", PAYLOAD_COLLECTION,
            (side * 0.205, 0.0, -0.015), (0.09, 0.22, 0.045), ALUMINIUM, telescope, 0.008)
    add_rod(f"Telescope Mount Strut {side:+d}", PAYLOAD_COLLECTION,
            (side * 0.19, 0.0, 0.005), (side * 0.15, 0.0, 0.24),
            0.018, TITANIUM, telescope)
    add_box(f"Telescope Mount Clamp {side:+d}", PAYLOAD_COLLECTION,
            (side * 0.16, 0.0, 0.255), (0.045, 0.31, 0.035), ALUMINIUM, telescope, 0.006)

# ---------------------------------------------------------------------------
# Communications: steerable high-gain dish and two low-gain antennas
# ---------------------------------------------------------------------------

# The dish is on the +X forward side, away from the y-directed solar blankets.
# Its concave aperture faces +X; local dish axis is the assembly root's +Z.
comm_dish = make_root("High Gain Antenna Assembly", COMM_COLLECTION,
                      (0.73, -0.13, 0.15), (1.0, 0.0, 0.0))
comm_dish["boresight"] = "spacecraft +X (forward)"
comm_dish["component"] = "steerable high-gain reflector"

add_box("High Gain Antenna Drive Base", COMM_COLLECTION,
        (0.0, 0.0, -0.015), (0.19, 0.16, 0.08), STRUCTURE, comm_dish, 0.012)
add_cylinder("High Gain Antenna Azimuth Bearing", COMM_COLLECTION,
             (0.0, 0.0, 0.045), 0.075, 0.045, ALUMINIUM, comm_dish, segments=28)
add_cylinder("High Gain Antenna Elevation Trunnion", COMM_COLLECTION,
             (0.0, 0.0, 0.105), 0.048, 0.105, TITANIUM, comm_dish,
             axis=(0.0, 1.0, 0.0), segments=20)
for side in (-1, 1):
    add_rod(f"High Gain Antenna Mounting Brace {side:+d}", COMM_COLLECTION,
            (side * 0.065, 0.0, -0.10), (side * 0.19, 0.0, 0.11),
            0.018, ALUMINIUM, comm_dish)

make_parabolic_reflector("High Gain Parabolic Reflector", COMM_COLLECTION,
                         comm_dish, radius=0.34, focal_length=0.24)
add_torus("High Gain Reflector Rim", COMM_COLLECTION,
          (0.0, 0.0, 0.34 * 0.34 / (4.0 * 0.24)), 0.34, 0.012,
          ALUMINIUM, comm_dish, major_segments=48, minor_segments=8)

# Feed support tripods and a tapered horn at the focal point.
feed_z = 0.29
for index, angle in enumerate((0.0, 2.0 * math.pi / 3.0, 4.0 * math.pi / 3.0), start=1):
    rim_point = (0.30 * math.cos(angle), 0.30 * math.sin(angle), 0.30 * 0.30 / (4.0 * 0.24))
    feed_point = (0.025 * math.cos(angle), 0.025 * math.sin(angle), feed_z - 0.055)
    add_rod(f"High Gain Feed Support Arm {index:02d}", COMM_COLLECTION,
            rim_point, feed_point, 0.009, TITANIUM, comm_dish, segments=8)
add_cylinder("High Gain Feed Horn Body", COMM_COLLECTION,
             (0.0, 0.0, feed_z - 0.025), 0.025, 0.12,
             TITANIUM, comm_dish, radius_top=0.060, segments=24)
add_cylinder("High Gain Feed Horn Mouth", COMM_COLLECTION,
             (0.0, 0.0, feed_z + 0.042), 0.060, 0.012,
             ALUMINIUM, comm_dish, segments=28)
add_cylinder("High Gain Feed Horn Dark Throat", COMM_COLLECTION,
             (0.0, 0.0, feed_z + 0.050), 0.044, 0.004,
             DARK_METAL, comm_dish, segments=28)

# Two small omnidirectional communication antennas are mounted on clear top-deck
# locations between the star trackers; each is independently named and movable.
for index, (x, y, tilt) in enumerate(((-0.31, 0.0, -0.10), (0.31, 0.0, 0.10)), start=1):
    antenna = make_root(f"Low Gain Communication Antenna {index:02d}", COMM_COLLECTION,
                        (x, y, 0.925), (0.0, 0.0, 1.0))
    antenna["component"] = "low-gain communications antenna"
    add_box(f"Low Gain Antenna Foot {index:02d}", COMM_COLLECTION,
            (0.0, 0.0, 0.015), (0.13, 0.12, 0.035), STRUCTURE, antenna, 0.006)
    add_cylinder(f"Low Gain Antenna Insulator {index:02d}", COMM_COLLECTION,
                 (0.0, 0.0, 0.065), 0.034, 0.075, ANTENNA_DIELECTRIC, antenna, segments=16)
    add_rod(f"Low Gain Antenna Mast {index:02d}", COMM_COLLECTION,
            (0.0, 0.0, 0.10), (tilt, 0.0, 0.49), 0.009, ALUMINIUM, antenna, segments=8)
    add_cylinder(f"Low Gain Antenna Tip {index:02d}", COMM_COLLECTION,
                 (tilt, 0.0, 0.50), 0.018, 0.055, TITANIUM, antenna, segments=12)

# ---------------------------------------------------------------------------
# Navigation and attitude sensors
# ---------------------------------------------------------------------------

def make_optical_sensor(name, location, boresight, aperture_radius, sensor_type):
    sensor = make_root(name, NAV_COLLECTION, location, boresight)
    sensor["component"] = sensor_type
    sensor["boresight_local"] = "+Z"
    add_box(name + " Mount Bracket", NAV_COLLECTION,
            (0.0, 0.0, 0.025), (0.20, 0.16, 0.055), ALUMINIUM, sensor, 0.008)
    add_box(name + " Sensor Housing", NAV_COLLECTION,
            (0.0, 0.0, 0.095), (0.17, 0.14, 0.105), STRUCTURE, sensor, 0.018)
    add_cylinder(name + " Aperture Collar", NAV_COLLECTION,
                 (0.0, 0.0, 0.16), aperture_radius * 1.32, 0.038,
                 TITANIUM, sensor, segments=24)
    add_cylinder(name + " Optical Aperture", NAV_COLLECTION,
                 (0.0, 0.0, 0.182), aperture_radius, 0.006,
                 OPTICAL_GLASS, sensor, segments=24)
    add_cylinder(name + " Coated Sensor Window", NAV_COLLECTION,
                 (0.0, 0.0, 0.186), aperture_radius * 0.62, 0.002,
                 OPTICAL_COATING, sensor, segments=24)
    add_box(name + " Protective Brow", NAV_COLLECTION,
            (0.0, aperture_radius * 1.7, 0.16),
            (aperture_radius * 3.2, aperture_radius * 0.65, 0.045), GOLD, sensor, 0.006)
    return sensor


# Paired star trackers look into open sky from the anti-nadir +Z equipment deck.
make_optical_sensor("Star Tracker A", (-0.40, -0.27, 0.925), (0.12, -0.12, 1.0), 0.036,
                    "wide-angle star tracker")
make_optical_sensor("Star Tracker B", (0.40, 0.27, 0.925), (-0.12, 0.12, 1.0), 0.036,
                    "wide-angle star tracker")

# Horizon/sun-reference heads are fitted to exposed +X/-X bus side panels.
make_optical_sensor("Forward Navigation Sensor", (0.70, 0.38, 0.48), (1.0, 0.0, 0.0),
                    0.027, "forward sun and horizon sensor")
make_optical_sensor("Aft Navigation Sensor", (-0.70, -0.38, 0.48), (-1.0, 0.0, 0.0),
                    0.027, "aft sun and horizon sensor")

# ---------------------------------------------------------------------------
# Propulsion: four compact, physical attitude/orbit-control thrusters
# ---------------------------------------------------------------------------

for sx in (-1, 1):
    for sy in (-1, 1):
        tag = f"{sx:+d}_{sy:+d}"
        direction = Vector((sx * 0.40, sy * 0.32, -0.86)).normalized()
        thruster = make_root(f"Thruster Assembly {tag}", PROPULSION_COLLECTION,
                             (sx * 0.49, sy * 0.43, -0.84), direction)
        thruster["component"] = "small bipropellant attitude/orbit-control thruster"
        thruster["thrust_axis_local"] = "+Z"

        add_box(f"Thruster Mount Plate {tag}", PROPULSION_COLLECTION,
                (0.0, 0.0, -0.065), (0.15, 0.14, 0.055), STRUCTURE, thruster, 0.008)
        add_rod(f"Thruster Mount Strut A {tag}", PROPULSION_COLLECTION,
                (-0.055, 0.0, -0.07), (-0.055, 0.0, 0.025), 0.012, ALUMINIUM, thruster)
        add_rod(f"Thruster Mount Strut B {tag}", PROPULSION_COLLECTION,
                (0.055, 0.0, -0.07), (0.055, 0.0, 0.025), 0.012, ALUMINIUM, thruster)
        add_cylinder(f"Thruster Chamber Neck {tag}", PROPULSION_COLLECTION,
                     (0.0, 0.0, 0.045), 0.045, 0.11, TITANIUM, thruster,
                     radius_top=0.052, segments=20)
        add_cylinder(f"Thruster Nozzle Outer Shell {tag}", PROPULSION_COLLECTION,
                     (0.0, 0.0, 0.17), 0.052, 0.22, TITANIUM, thruster,
                     radius_top=0.108, cap_ends=False, segments=24)
        add_cylinder(f"Thruster Nozzle Dark Interior {tag}", PROPULSION_COLLECTION,
                     (0.0, 0.0, 0.176), 0.043, 0.205, DARK_METAL, thruster,
                     radius_top=0.092, cap_ends=False, segments=24)
        add_torus(f"Thruster Nozzle Metallic Exit Rim {tag}", PROPULSION_COLLECTION,
                  (0.0, 0.0, 0.282), 0.103, 0.011, ALUMINIUM, thruster,
                  major_segments=24, minor_segments=8)
        add_cylinder(f"Thruster Injector Recess {tag}", PROPULSION_COLLECTION,
                     (0.0, 0.0, 0.073), 0.032, 0.006, DARK_METAL, thruster,
                     segments=16)


# ---------------------------------------------------------------------------
# Inspection cameras and render settings
# ---------------------------------------------------------------------------

def aim_at(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


def make_camera(name, location, target, lens=58):
    camera_data = bpy.data.cameras.new(PREFIX + name + " Data")
    camera_data.lens = lens
    camera = bpy.data.objects.new(PREFIX + name, camera_data)
    STUDIO_COLLECTION.objects.link(camera)
    camera.location = location
    aim_at(camera, target)
    return camera


main_camera = make_camera("Stage 2 Three Quarter Inspection Camera",
                          (10.8, -10.4, 7.8), (0.0, 0.0, -0.10), 42)
closeup_specs = (
    ("Optical Telescope", (3.0, -4.0, -4.0), (0.0, 0.0, -1.40)),
    ("Communication Dish", (3.2, -3.0, 1.5), (1.03, -0.12, 0.30)),
    ("Navigation Sensors", (3.2, -4.0, 3.0), (0.0, 0.0, 1.05)),
    ("Thruster Assemblies", (3.0, -4.0, -3.2), (0.0, 0.0, -1.05)),
)
closeup_cameras = [
    (label, make_camera("Stage 2 " + label + " Closeup Camera", location, target, 68))
    for label, location, target in closeup_specs
]
SCENE.camera = main_camera
SCENE.render.engine = "CYCLES"
SCENE.cycles.samples = 48
SCENE.cycles.use_denoising = True
SCENE.render.resolution_x = 1600
SCENE.render.resolution_y = 1000
SCENE.render.resolution_percentage = 100
SCENE.render.image_settings.file_format = "PNG"
SCENE.render.image_settings.color_mode = "RGB"
SCENE.render.film_transparent = False
SCENE.view_settings.view_transform = "AgX"

main_render_path = os.path.join(OUTPUT_DIR, "orbital_satellite_stage2_preview.png")
blend_path = os.path.join(OUTPUT_DIR, "orbital_satellite_stage2.blend")
SCENE.render.filepath = main_render_path
bpy.context.view_layer.update()

# Save separately before rendering. The original Stage 1 .blend is never saved
# over; only this Stage 2 scene contains the added systems.
print(f"Saving Stage 2 Blender project: {blend_path}")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)

SCENE.camera = main_camera
SCENE.render.filepath = main_render_path
print(f"Rendering three-quarter inspection: {main_render_path}")
bpy.ops.render.render(write_still=True, scene=SCENE.name)

for label, camera in closeup_cameras:
    SCENE.camera = camera
    SCENE.render.filepath = os.path.join(
        OUTPUT_DIR, "orbital_satellite_stage2_" + label.lower().replace(" ", "_") + ".png"
    )
    print(f"Rendering {label} close-up: {SCENE.render.filepath}")
    bpy.ops.render.render(write_still=True, scene=SCENE.name)

# Keep the saved scene configured for its full-assembly inspection camera.
SCENE.camera = main_camera
SCENE.render.filepath = main_render_path
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("ORBITAL Stage 2 generation complete.")
