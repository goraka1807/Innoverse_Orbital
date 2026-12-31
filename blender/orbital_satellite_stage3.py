"""ORBITAL Earth-observation satellite — Stage 3 engineering detail pass.

Blender 5.2.2 LTS | Units: metres | +X forward | -Z nadir/Earth

Loads the Stage 2 project, refines its existing materials in the Stage 3 copy,
and adds a restrained set of engineering details. Stage 1/2 geometry, names,
collections, and saved project files are preserved.

Run from Blender's Text Editor or with Blender's --background/--python flags.
Set ORBITAL_OUTPUT_DIR to override the default output directory.
"""

import math
import os
import runpy
import bpy
from mathutils import Vector, Matrix


# ---------------------------------------------------------------------------
# Stage project discovery and non-destructive bootstrap
# ---------------------------------------------------------------------------

PREFIX = "ORBITAL | "
STAGE1_SCENE_NAME = "ORBITAL_Stage1_Inspection"
STAGE1_ROOT_NAME = PREFIX + "Satellite Root"
STAGE2_COLLECTION_NAME = PREFIX + "Stage 2 Components"
STAGE3_COLLECTION_NAME = PREFIX + "Stage 3 Engineering Details"
STAGE3_STUDIO_NAME = PREFIX + "Stage 3 Inspection Views"


def find_script_directory():
    script_path = globals().get("__file__")
    if script_path:
        return os.path.dirname(os.path.abspath(script_path))
    for text in bpy.data.texts:
        if text.name == "orbital_satellite_stage3.py" and text.filepath:
            return os.path.dirname(bpy.path.abspath(text.filepath))
    blend_dir = os.path.dirname(bpy.data.filepath) if bpy.data.filepath else os.getcwd()
    if os.path.basename(blend_dir).lower() == "output":
        blend_dir = os.path.dirname(blend_dir)
    candidate = os.path.join(blend_dir, "blender")
    return candidate if os.path.isdir(candidate) else blend_dir


SCRIPT_DIR = find_script_directory()
OUTPUT_DIR = os.path.abspath(os.path.expanduser(
    os.environ.get("ORBITAL_OUTPUT_DIR", os.path.join(SCRIPT_DIR, "output"))
))
os.makedirs(OUTPUT_DIR, exist_ok=True)
STAGE2_BLEND = os.path.join(OUTPUT_DIR, "orbital_satellite_stage2.blend")
STAGE2_SCRIPT = os.path.join(SCRIPT_DIR, "orbital_satellite_stage2.py")


def stage2_is_loaded():
    scene = bpy.data.scenes.get(STAGE1_SCENE_NAME)
    return bool(
        scene
        and bpy.data.objects.get(STAGE1_ROOT_NAME)
        and bpy.data.collections.get(STAGE2_COLLECTION_NAME)
    )


# Prefer the saved Stage 2 baseline, so rerunning Stage 3 never accumulates
# details and never writes to the Stage 2 project. Build Stage 2 only if absent.
if os.path.isfile(STAGE2_BLEND):
    print(f"Loading Stage 2 baseline: {STAGE2_BLEND}")
    bpy.ops.wm.open_mainfile(filepath=STAGE2_BLEND)
elif os.path.isfile(STAGE2_SCRIPT):
    print(f"Stage 2 project missing; running its generator: {STAGE2_SCRIPT}")
    runpy.run_path(STAGE2_SCRIPT, run_name="__main__")
    if not os.path.isfile(STAGE2_BLEND):
        raise RuntimeError("Stage 2 generator did not create its expected .blend file.")
    bpy.ops.wm.open_mainfile(filepath=STAGE2_BLEND)
else:
    raise FileNotFoundError(
        "Stage 2 project/script not found. Put orbital_satellite_stage2.py beside "
        "this script or create blender/output/orbital_satellite_stage2.blend."
    )

SCENE = bpy.data.scenes.get(STAGE1_SCENE_NAME)
SATELLITE_ROOT = bpy.data.objects.get(STAGE1_ROOT_NAME)
STAGE2_ROOT = bpy.data.objects.get(PREFIX + "Stage 2 Systems Root")
if SCENE is None or SATELLITE_ROOT is None or STAGE2_ROOT is None:
    raise RuntimeError("Stage 2 baseline is missing its expected scene or satellite hierarchy.")
if bpy.context.window:
    bpy.context.window.scene = SCENE


# ---------------------------------------------------------------------------
# Organised Stage 3 additions. Existing Stage 1/2 collections are untouched.
# ---------------------------------------------------------------------------

def remove_collection_tree(collection):
    for child in list(collection.children):
        remove_collection_tree(child)
    for obj in list(collection.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.collections.remove(collection, do_unlink=True)


for old_name in (STAGE3_COLLECTION_NAME, STAGE3_STUDIO_NAME):
    old = bpy.data.collections.get(old_name)
    if old:
        remove_collection_tree(old)

SPACECRAFT_COLLECTION = bpy.data.collections.get(PREFIX + "Spacecraft")
if SPACECRAFT_COLLECTION is None:
    raise RuntimeError("Stage 2 spacecraft collection is missing.")
DETAILS_ROOT = bpy.data.collections.new(STAGE3_COLLECTION_NAME)
SPACECRAFT_COLLECTION.children.link(DETAILS_ROOT)
DETAIL_COLLECTIONS = {}
for category in ("Bus", "Solar Arrays", "Optical Payload", "Communications",
                 "Navigation", "Propulsion"):
    collection = bpy.data.collections.new(PREFIX + "Stage 3 | " + category)
    DETAILS_ROOT.children.link(collection)
    DETAIL_COLLECTIONS[category] = collection

STUDIO_COLLECTION = bpy.data.collections.new(STAGE3_STUDIO_NAME)
SCENE.collection.children.link(STUDIO_COLLECTION)


# ---------------------------------------------------------------------------
# PBR material refinement. These edits affect only the loaded Stage 3 copy.
# ---------------------------------------------------------------------------

def principled(material):
    if not material or not material.use_nodes or not material.node_tree:
        return None
    return material.node_tree.nodes.get("Principled BSDF")


def tune_material(name, metallic=None, roughness=None, coat=None):
    material = bpy.data.materials.get(PREFIX + name)
    shader = principled(material)
    if shader is None:
        return None
    if metallic is not None and "Metallic" in shader.inputs:
        shader.inputs["Metallic"].default_value = metallic
    if roughness is not None and "Roughness" in shader.inputs:
        shader.inputs["Roughness"].default_value = roughness
    if coat is not None and "Coat Weight" in shader.inputs:
        shader.inputs["Coat Weight"].default_value = coat
    return material


# MLI is metallic but satin, not mirror gold. Reuse Stage 1's existing noise
# bump node and lower its amplitude to retain its fine woven-foil character.
mli = tune_material("Gold multilayer insulation", metallic=0.48, roughness=0.39)
if mli:
    bump = next((node for node in mli.node_tree.nodes if node.bl_idname == "ShaderNodeBump"), None)
    if bump:
        bump.inputs["Strength"].default_value = 0.055
        bump.inputs["Distance"].default_value = 0.004
    else:
        nodes, links = mli.node_tree.nodes, mli.node_tree.links
        noise = nodes.new("ShaderNodeTexNoise")
        noise.name = "Stage 3 Fine Foil Variation"
        noise.inputs["Scale"].default_value = 185.0
        noise.inputs["Detail"].default_value = 2.0
        bump = nodes.new("ShaderNodeBump")
        bump.name = "Stage 3 Subtle Foil Microtexture"
        bump.inputs["Strength"].default_value = 0.045
        bump.inputs["Distance"].default_value = 0.003
        links.new(noise.outputs["Fac"], bump.inputs["Height"])
        links.new(bump.outputs["Normal"], nodes.get("Principled BSDF").inputs["Normal"])

tune_material("Graphite composite structure", metallic=0.66, roughness=0.39)
tune_material("Anodised aluminium", metallic=0.74, roughness=0.30)
tune_material("Thermal radiator white", metallic=0.22, roughness=0.34)
tune_material("Cell interconnect silver", metallic=0.78, roughness=0.30)
for material_name in ("Photovoltaic cell navy A", "Photovoltaic cell navy B",
                      "Photovoltaic cell navy C"):
    tune_material(material_name, metallic=0.34, roughness=0.30, coat=0.12)
for material_name, metallic, roughness in (
    ("Stage 2 | Graphite Titanium", 0.68, 0.36),
    ("Stage 2 | Precision Anodised Aluminium", 0.74, 0.30),
    ("Stage 2 | Titanium Alloy", 0.78, 0.31),
    ("Stage 2 | Optical Baffle Gold", 0.50, 0.37),
    ("Stage 2 | Nozzle Interior Dark Metal", 0.64, 0.34),
    ("Stage 2 | Optical Glass Deep Blue", 0.20, 0.16),
    ("Stage 2 | Optical Coating Violet Blue", 0.38, 0.19),
    ("Stage 2 | Antenna Ceramic", 0.08, 0.30),
):
    tune_material(material_name, metallic=metallic, roughness=roughness)


# ---------------------------------------------------------------------------
# Procedural detail mesh builder: packs repeated parts into a few meshes.
# ---------------------------------------------------------------------------

class DetailMeshBuilder:
    """Collect simple low-poly parts into one identifiable component mesh."""

    def __init__(self):
        self.vertices = []
        self.faces = []
        self.face_materials = []
        self.materials = []

    def _append(self, vertices, faces, material):
        if material not in self.materials:
            self.materials.append(material)
        offset = len(self.vertices)
        self.vertices.extend(tuple(vertex) for vertex in vertices)
        self.faces.extend([[offset + i for i in face] for face in faces])
        self.face_materials.extend([self.materials.index(material)] * len(faces))

    def box(self, center, size, material):
        cx, cy, cz = center
        sx, sy, sz = (dimension * 0.5 for dimension in size)
        verts = [(cx + x * sx, cy + y * sy, cz + z * sz)
                 for x, y, z in ((-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1),
                                 (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1))]
        faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
                 (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
        self._append(verts, faces, material)

    def cylinder(self, center, radius, depth, material, axis=(0, 0, 1),
                 segments=12, radius_top=None, capped=True):
        direction = Vector(axis).normalized()
        rotation = Vector((0, 0, 1)).rotation_difference(direction)
        center = Vector(center)
        top_radius = radius if radius_top is None else radius_top
        vertices = []
        for z, ring_radius in ((-depth * 0.5, radius), (depth * 0.5, top_radius)):
            for index in range(segments):
                angle = 2.0 * math.pi * index / segments
                point = Vector((ring_radius * math.cos(angle), ring_radius * math.sin(angle), z))
                vertices.append(center + rotation @ point)
        faces = []
        for index in range(segments):
            nxt = (index + 1) % segments
            faces.append((index, nxt, segments + nxt, segments + index))
        if capped:
            faces.append(tuple(reversed(range(segments))))
            faces.append(tuple(range(segments, 2 * segments)))
        self._append(vertices, faces, material)

    def rod(self, start, end, radius, material, segments=8):
        start, end = Vector(start), Vector(end)
        delta = end - start
        if delta.length > 1e-6:
            self.cylinder((start + end) * 0.5, radius, delta.length, material,
                          delta.normalized(), segments)

    def torus(self, center, major_radius, minor_radius, material,
              major_segments=24, minor_segments=6):
        vertices, faces = [], []
        cx, cy, cz = center
        for i in range(major_segments):
            theta = 2 * math.pi * i / major_segments
            for j in range(minor_segments):
                phi = 2 * math.pi * j / minor_segments
                radial = major_radius + minor_radius * math.cos(phi)
                vertices.append((cx + radial * math.cos(theta),
                                 cy + radial * math.sin(theta),
                                 cz + minor_radius * math.sin(phi)))
        for i in range(major_segments):
            for j in range(minor_segments):
                a = i * minor_segments + j
                b = ((i + 1) % major_segments) * minor_segments + j
                c = ((i + 1) % major_segments) * minor_segments + (j + 1) % minor_segments
                d = i * minor_segments + (j + 1) % minor_segments
                faces.append((a, b, c, d))
        self._append(vertices, faces, material)

    def create_object(self, name, collection, parent, smooth_cylinders=False):
        if not self.vertices:
            return None
        mesh = bpy.data.meshes.new(PREFIX + name + " Mesh")
        mesh.from_pydata(self.vertices, [], self.faces)
        for material in self.materials:
            mesh.materials.append(material)
        for polygon, material_index in zip(mesh.polygons, self.face_materials):
            polygon.material_index = material_index
            polygon.use_smooth = smooth_cylinders and len(polygon.vertices) == 4
        mesh.update()
        obj = bpy.data.objects.new(PREFIX + name, mesh)
        collection.objects.link(obj)
        obj.parent = parent
        return obj


# Stage 3 detail finishes are deliberately distinct from existing materials.
def stage3_material(name, color, metallic, roughness):
    full_name = PREFIX + "Stage 3 | " + name
    material = bpy.data.materials.get(full_name)
    if material is None:
        material = bpy.data.materials.new(full_name)
    material.diffuse_color = (*color, 1.0)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1.0)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    return material


FASTENER = stage3_material("Titanium Fastener", (0.34, 0.39, 0.43), 0.82, 0.29)
SEAM_TAPE = stage3_material("Gold MLI Seam Tape", (0.48, 0.29, 0.095), 0.40, 0.42)
CONDUIT = stage3_material("Harness Conduit Graphite", (0.025, 0.033, 0.042), 0.52, 0.40)
GRID_METAL = stage3_material("Fine Solar Grid Silver", (0.43, 0.50, 0.57), 0.80, 0.28)
PANEL_DETAIL = stage3_material("Panel Joint Titanium", (0.23, 0.27, 0.31), 0.78, 0.32)


def create_detail_root(name, parent):
    root = bpy.data.objects.new(PREFIX + name, None)
    DETAIL_COLLECTIONS["Bus"].objects.link(root)
    root.parent = parent
    root.empty_display_type = "PLAIN_AXES"
    root.empty_display_size = 0.05
    return root


# ---------------------------------------------------------------------------
# Bus: sensible access-cover hardware, MLI retention and radiator details
# ---------------------------------------------------------------------------

BUS_X, BUS_Y, BUS_Z = 1.36, 1.24, 1.78
bus_detail_root = create_detail_root("Stage 3 Bus Detail Root", SATELLITE_ROOT)
bus_collection = DETAIL_COLLECTIONS["Bus"]

# MLI seam/retention tapes follow blanket edges and the horizontal blanket join.
mli_seams = DetailMeshBuilder()
for side in (-1, 1):
    for x in (-0.57, 0.0, 0.57):
        mli_seams.box((x, side * (BUS_Y / 2 + 0.008), -0.51), (0.010, 0.006, 0.74), SEAM_TAPE)
        mli_seams.box((x, side * (BUS_Y / 2 + 0.008), 0.40), (0.010, 0.006, 0.90), SEAM_TAPE)
    for seam_z in (-0.13, -0.06):
        mli_seams.box((0, side * (BUS_Y / 2 + 0.009), seam_z), (BUS_X - 0.13, 0.006, 0.009), SEAM_TAPE)
for side in (-1, 1):
    for y in (-0.51, 0.0, 0.51):
        mli_seams.box((side * (BUS_X / 2 + 0.008), y, -0.51), (0.006, 0.010, 0.74), SEAM_TAPE)
        mli_seams.box((side * (BUS_X / 2 + 0.008), y, 0.40), (0.006, 0.010, 0.90), SEAM_TAPE)
    for seam_z in (-0.13, -0.06):
        mli_seams.box((side * (BUS_X / 2 + 0.009), 0, seam_z), (0.006, BUS_Y - 0.13, 0.009), SEAM_TAPE)
mli_seams.create_object("Bus MLI Retention Strips and Blanket Seams", bus_collection, bus_detail_root)

# Captive fasteners on the existing equipment access cover and radiator frame.
bus_fasteners = DetailMeshBuilder()
for y in (-0.395, 0.015):
    for z in (0.085, 0.635):
        bus_fasteners.cylinder((BUS_X / 2 + 0.046, y, z), 0.014, 0.008,
                               FASTENER, axis=(1, 0, 0), segments=8)
        bus_fasteners.box((BUS_X / 2 + 0.051, y, z), (0.002, 0.012, 0.002), PANEL_DETAIL)
for y in (-0.47, 0.47):
    for z in (0.02, 0.76):
        bus_fasteners.cylinder((-BUS_X / 2 - 0.040, y, z), 0.012, 0.008,
                               FASTENER, axis=(-1, 0, 0), segments=8)
# Small fittings along radiator perimeter, away from the existing fin ribs.
for z in (0.06, 0.72):
    bus_fasteners.cylinder((-BUS_X / 2 - 0.042, 0.0, z), 0.009, 0.006,
                           FASTENER, axis=(-1, 0, 0), segments=8)
bus_fasteners.create_object("Bus Access Cover and Radiator Fasteners", bus_collection, bus_detail_root)

# Compact cable runs and sealed connectors route along the forward bus panel.
harness = DetailMeshBuilder()
harness_points = (
    ((BUS_X / 2 + 0.038, 0.25, -0.12), (BUS_X / 2 + 0.038, 0.25, 0.16),
     (BUS_X / 2 + 0.038, 0.36, 0.25), (BUS_X / 2 + 0.038, 0.47, 0.25)),
    ((BUS_X / 2 + 0.038, -0.45, -0.18), (BUS_X / 2 + 0.038, -0.45, 0.12),
     (BUS_X / 2 + 0.038, -0.35, 0.22), (BUS_X / 2 + 0.038, -0.27, 0.22)),
)
for points in harness_points:
    for start, end in zip(points, points[1:]):
        harness.rod(start, end, 0.012, CONDUIT, segments=8)
for y, z in ((0.47, 0.25), (-0.27, 0.22)):
    harness.cylinder((BUS_X / 2 + 0.044, y, z), 0.027, 0.018,
                     PANEL_DETAIL, axis=(1, 0, 0), segments=12)
    harness.cylinder((BUS_X / 2 + 0.055, y, z), 0.014, 0.006,
                     FASTENER, axis=(1, 0, 0), segments=12)
harness.create_object("Bus Harness Conduits and Sealed Connectors", bus_collection, bus_detail_root, True)

# ---------------------------------------------------------------------------
# Solar wings: fine row conductors and discrete frame/hinge fasteners
# ---------------------------------------------------------------------------

array_collection = DETAIL_COLLECTIONS["Solar Arrays"]
PANEL_WIDTH, PANEL_LENGTH = 1.26, 1.04
CELL_COLUMNS, CELL_ROWS = 8, 6
for panel_name in (
    "Solar Array Left Panel 01", "Solar Array Left Panel 02", "Solar Array Left Panel 03",
    "Solar Array Right Panel 01", "Solar Array Right Panel 02", "Solar Array Right Panel 03",
):
    panel = bpy.data.objects.get(PREFIX + panel_name)
    if panel is None:
        print(f"Stage 3 note: panel not found, skipping detail: {panel_name}")
        continue
    grid = DetailMeshBuilder()
    # Fine cross-cell collection conductors add a subtle grid without replacing
    # Stage 1 photovoltaic cells or their existing longitudinal busbars.
    cell_pitch = (PANEL_LENGTH - 0.085) / CELL_ROWS
    side = 1 if "Left" in panel_name else -1
    for row in range(CELL_ROWS):
        y = side * (0.042 + (row + 0.5) * cell_pitch)
        grid.box((0.0, y, 0.0045), (PANEL_WIDTH - 0.13, 0.0022, 0.0012), GRID_METAL)
    grid.create_object(panel_name + " Fine Cell Grid Conductors", array_collection, panel)

    frame_hardware = DetailMeshBuilder()
    for x in (-0.607, 0.607):
        for y in (side * 0.025, side * 1.015):
            frame_hardware.cylinder((x, y, 0.024), 0.010, 0.006,
                                    FASTENER, segments=8)
    for x in (-0.43, 0.43):
        frame_hardware.cylinder((x, side * 0.015, 0.025), 0.013, 0.008,
                                PANEL_DETAIL, segments=10)
    frame_hardware.create_object(panel_name + " Frame and Hinge Fasteners", array_collection, panel)

# ---------------------------------------------------------------------------
# Payload/communications/navigation/propulsion hardware details
# ---------------------------------------------------------------------------

payload_collection = DETAIL_COLLECTIONS["Optical Payload"]
telescope = bpy.data.objects.get(PREFIX + "Optical Telescope Assembly")
if telescope:
    telescope_detail = DetailMeshBuilder()
    # Fine barrel retaining collars, plus fasteners on the instrument housing.
    for z, radius in ((0.46, 0.132), (0.64, 0.112), (0.84, 0.100)):
        telescope_detail.torus((0, 0, z), radius * 1.045, 0.0035, FASTENER)
    for x in (-0.16, 0.16):
        for y in (-0.135, 0.135):
            telescope_detail.cylinder((x, y, 0.267), 0.008, 0.006,
                                      FASTENER, segments=8)
    telescope_detail.create_object("Telescope Retaining Rings and Housing Screws",
                                   payload_collection, telescope, True)

communication_collection = DETAIL_COLLECTIONS["Communications"]
dish = bpy.data.objects.get(PREFIX + "High Gain Antenna Assembly")
if dish:
    dish_detail = DetailMeshBuilder()
    # Radial back ribs sit just behind the formed reflector skin and are kept
    # separate from the original Stage 2 reflector mesh.
    reflector_radius, focal_length = 0.34, 0.24
    for rib_index in range(6):
        angle = 2.0 * math.pi * rib_index / 6.0
        previous = (0.0, 0.0, -0.010)
        for step in range(1, 5):
            radius = reflector_radius * step / 4.0
            point = (radius * math.cos(angle), radius * math.sin(angle),
                     radius * radius / (4.0 * focal_length) - 0.018)
            dish_detail.rod(previous, point, 0.006, PANEL_DETAIL, segments=6)
            previous = point
    for angle in (0.0, 2.0 * math.pi / 3.0, 4.0 * math.pi / 3.0):
        x, y = 0.30 * math.cos(angle), 0.30 * math.sin(angle)
        z = 0.30 * 0.30 / (4.0 * focal_length) - 0.012
        dish_detail.cylinder((x, y, z), 0.014, 0.010, FASTENER,
                             axis=(0, 0, 1), segments=8)
    dish_detail.create_object("High Gain Reflector Back Stiffeners and Clamps",
                              communication_collection, dish, True)

# Navigation sensor base plates have small, functional mounting screws.
nav_collection = DETAIL_COLLECTIONS["Navigation"]
for sensor_name in ("Star Tracker A", "Star Tracker B", "Forward Navigation Sensor",
                    "Aft Navigation Sensor"):
    sensor = bpy.data.objects.get(PREFIX + sensor_name)
    if sensor is None:
        continue
    fasteners = DetailMeshBuilder()
    for x in (-0.070, 0.070):
        for y in (-0.055, 0.055):
            fasteners.cylinder((x, y, 0.054), 0.007, 0.005,
                               FASTENER, segments=8)
    fasteners.create_object(sensor_name + " Bracket Fasteners", nav_collection, sensor)

# Four existing thruster assemblies receive matching mount-plate fasteners and
# small feed-line sections; the nozzle geometry itself is not touched.
propulsion_collection = DETAIL_COLLECTIONS["Propulsion"]
for sx in (-1, 1):
    for sy in (-1, 1):
        tag = f"{sx:+d}_{sy:+d}"
        thruster = bpy.data.objects.get(PREFIX + "Thruster Assembly " + tag)
        if thruster is None:
            continue
        detail = DetailMeshBuilder()
        for x in (-0.055, 0.055):
            for y in (-0.048, 0.048):
                detail.cylinder((x, y, -0.034), 0.008, 0.006,
                                FASTENER, segments=8)
        detail.rod((-0.068, 0.052, -0.02), (-0.068, 0.052, 0.035),
                   0.006, CONDUIT, segments=6)
        detail.create_object("Thruster " + tag + " Mount Fasteners and Feedline",
                             propulsion_collection, thruster, True)


# ---------------------------------------------------------------------------
# Dedicated inspection cameras and output renders
# ---------------------------------------------------------------------------

def aim_at(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


def make_camera(name, location, target, lens=52):
    data = bpy.data.cameras.new(PREFIX + name + " Data")
    data.lens = lens
    camera = bpy.data.objects.new(PREFIX + name, data)
    STUDIO_COLLECTION.objects.link(camera)
    camera.location = location
    aim_at(camera, target)
    return camera


views = (
    ("Three Quarter", (10.8, -10.4, 7.8), (0.0, 0.0, -0.10), 42),
    ("Bus Closeup", (3.2, -4.2, 2.8), (0.0, 0.0, 0.05), 58),
    ("Solar Arrays Closeup", (5.0, 1.2, 4.0), (0.0, 1.5, 0.0), 38),
    ("Payload Closeup", (3.8, -4.0, -2.8), (0.25, -0.05, -0.65), 58),
)
cameras = [(label, make_camera("Stage 3 " + label + " Camera", location, target, lens))
           for label, location, target, lens in views]
main_camera = cameras[0][1]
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

blend_path = os.path.join(OUTPUT_DIR, "orbital_satellite_stage3.blend")
main_preview = os.path.join(OUTPUT_DIR, "orbital_satellite_stage3_preview.png")
SCENE.render.filepath = main_preview
bpy.context.view_layer.update()

print(f"Saving independent Stage 3 project: {blend_path}")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
for label, camera in cameras:
    SCENE.camera = camera
    filename = "orbital_satellite_stage3_preview.png" if label == "Three Quarter" else (
        "orbital_satellite_stage3_" + label.lower().replace(" ", "_") + ".png"
    )
    SCENE.render.filepath = os.path.join(OUTPUT_DIR, filename)
    print(f"Rendering {label}: {SCENE.render.filepath}")
    bpy.ops.render.render(write_still=True, scene=SCENE.name)

SCENE.camera = main_camera
SCENE.render.filepath = main_preview
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("ORBITAL Stage 3 detailing complete; Stage 1 and Stage 2 files were not modified.")
