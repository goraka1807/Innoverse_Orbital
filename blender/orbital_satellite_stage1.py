"""ORBITAL Earth-observation satellite — procedural Stage 1 generator.

Blender 5.2.2 LTS | Units: metres | +X: forward | -Z: nadir/Earth

Builds only the bus, basic structural panels, gold MLI, and two deployable
solar wings. No external assets are required. Re-running replaces this
script's dedicated scene and output files, rather than accumulating copies.

Run from Blender's Text Editor or with Blender's --background/--python flags.
Set ORBITAL_OUTPUT_DIR to override the default output directory.
"""

import bpy
import bmesh
import math
import os
import random
from mathutils import Matrix, Vector


# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

SEED = 27
SCENE_NAME = "ORBITAL_Stage1_Inspection"
PREFIX = "ORBITAL | "

# Bus proportions in metres. This is a medium-class optical EO platform.
BUS_X, BUS_Y, BUS_Z = 1.36, 1.24, 1.78

# Each wing is a three-panel blanket with a rigid deployment yoke.
PANEL_WIDTH = 1.26
PANEL_LENGTH = 1.04
PANEL_GAP = 0.055
PANEL_COUNT = 3
CELL_COLUMNS = 8
CELL_ROWS = 6
YOKE_LENGTH = 0.54

random.seed(SEED)


def output_directory():
    """Save beside this script; use a predictable home-folder fallback."""
    override = os.environ.get("ORBITAL_OUTPUT_DIR")
    if override:
        path = os.path.abspath(os.path.expanduser(override))
    else:
        try:
            script_dir = os.path.dirname(os.path.abspath(__file__))
        except NameError:
            script_dir = ""
        if script_dir and os.path.isdir(script_dir):
            path = os.path.join(script_dir, "output")
        else:
            path = os.path.join(os.path.expanduser("~"), "ORBITAL", "blender_output")
    os.makedirs(path, exist_ok=True)
    return path


def remove_collection_tree(collection):
    """Remove a generated collection and all of its child collections."""
    for child in list(collection.children):
        remove_collection_tree(child)
    for obj in list(collection.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.collections.remove(collection, do_unlink=True)


def reset_generated_scene():
    """Re-use a dedicated scene so repeated runs do not duplicate the model."""
    scene = bpy.data.scenes.get(SCENE_NAME)
    if scene is None:
        scene = bpy.data.scenes.new(SCENE_NAME)
    else:
        for collection in list(scene.collection.children):
            remove_collection_tree(collection)
        scene.world = None

    # Remove orphaned datablocks created by the previous run, without touching
    # user data or other scenes in the open Blender file.
    for datablocks in (
        bpy.data.meshes,
        bpy.data.materials,
        bpy.data.cameras,
        bpy.data.lights,
        bpy.data.worlds,
    ):
        for block in list(datablocks):
            if block.name.startswith(PREFIX) and block.users == 0:
                datablocks.remove(block)

    if bpy.context.window:
        bpy.context.window.scene = scene
    return scene


SCENE = reset_generated_scene()


def make_collection(name, parent=None):
    collection = bpy.data.collections.new(PREFIX + name)
    (parent or SCENE.collection).children.link(collection)
    return collection


SPACECRAFT_COLLECTION = make_collection("Spacecraft")
BUS_COLLECTION = make_collection("Bus", SPACECRAFT_COLLECTION)
LEFT_WING_COLLECTION = make_collection("Solar Array Left", SPACECRAFT_COLLECTION)
RIGHT_WING_COLLECTION = make_collection("Solar Array Right", SPACECRAFT_COLLECTION)
STUDIO_COLLECTION = make_collection("Inspection Studio")


def link_object(obj, collection, parent=None, location=None):
    collection.objects.link(obj)
    if parent is not None:
        obj.parent = parent
    if location is not None:
        obj.location = location
    return obj


def make_empty(name, collection, parent=None, location=(0.0, 0.0, 0.0)):
    obj = bpy.data.objects.new(PREFIX + name, None)
    obj.empty_display_type = "PLAIN_AXES"
    obj.empty_display_size = 0.18
    return link_object(obj, collection, parent, location)


# ---------------------------------------------------------------------------
# Procedural materials
# ---------------------------------------------------------------------------

def make_material(name, color, metallic, roughness, coat=0.0):
    material = bpy.data.materials.new(PREFIX + name)
    material.diffuse_color = (*color, 1.0)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1.0)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in shader.inputs:
        shader.inputs["Coat Weight"].default_value = coat
    return material


MLI = make_material("Gold multilayer insulation", (0.72, 0.40, 0.105), 0.78, 0.32)
STRUCTURE = make_material("Graphite composite structure", (0.035, 0.045, 0.057), 0.72, 0.38)
ALUMINIUM = make_material("Anodised aluminium", (0.43, 0.48, 0.53), 0.82, 0.29)
RADIATOR = make_material("Thermal radiator white", (0.73, 0.77, 0.79), 0.32, 0.24)
BUSBAR = make_material("Cell interconnect silver", (0.47, 0.53, 0.60), 0.86, 0.27)
CELL_MATERIALS = [
    make_material("Photovoltaic cell navy A", (0.008, 0.021, 0.075), 0.48, 0.24, 0.22),
    make_material("Photovoltaic cell navy B", (0.012, 0.030, 0.105), 0.48, 0.24, 0.22),
    make_material("Photovoltaic cell navy C", (0.006, 0.016, 0.061), 0.48, 0.24, 0.22),
]

# Fine, low-amplitude surface breakup gives the foil a laminated appearance
# without relying on textures or adding dense geometry.
mli_nodes = MLI.node_tree.nodes
mli_links = MLI.node_tree.links
noise_node = mli_nodes.new("ShaderNodeTexNoise")
noise_node.inputs["Scale"].default_value = 165.0
noise_node.inputs["Detail"].default_value = 2.0
bump_node = mli_nodes.new("ShaderNodeBump")
bump_node.inputs["Strength"].default_value = 0.12
bump_node.inputs["Distance"].default_value = 0.012
mli_links.new(noise_node.outputs["Fac"], bump_node.inputs["Height"])
mli_links.new(bump_node.outputs["Normal"], mli_nodes.get("Principled BSDF").inputs["Normal"])


# ---------------------------------------------------------------------------
# Mesh builder: combines repeated hardware into efficient component meshes.
# ---------------------------------------------------------------------------

class MeshBuilder:
    def __init__(self):
        self.vertices = []
        self.faces = []
        self.face_materials = []
        self.materials = []

    def add(self, vertices, faces, material):
        if material not in self.materials:
            self.materials.append(material)
        offset = len(self.vertices)
        self.vertices.extend(tuple(vertex) for vertex in vertices)
        self.faces.extend([[offset + index for index in face] for face in faces])
        material_index = self.materials.index(material)
        self.face_materials.extend([material_index] * len(faces))

    def box(self, center, size, material, bevel=0.0):
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1.0)
        bmesh.ops.scale(bm, vec=size, verts=bm.verts)
        if bevel > 0.0:
            bmesh.ops.bevel(
                bm,
                geom=list(bm.edges),
                offset=bevel,
                segments=1,
                affect="EDGES",
            )
        bmesh.ops.translate(bm, vec=center, verts=bm.verts)
        self._append_bmesh(bm, material)

    def cylinder(self, center, radius, depth, material, axis="Z", segments=12):
        bm = bmesh.new()
        bmesh.ops.create_cone(
            bm,
            cap_ends=True,
            segments=segments,
            radius1=radius,
            radius2=radius,
            depth=depth,
        )
        if axis == "X":
            rotation = Matrix.Rotation(math.pi / 2.0, 3, "Y")
            bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=rotation)
        elif axis == "Y":
            rotation = Matrix.Rotation(math.pi / 2.0, 3, "X")
            bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=rotation)
        bmesh.ops.translate(bm, vec=center, verts=bm.verts)
        self._append_bmesh(bm, material)

    def rod(self, start, end, radius, material, segments=8):
        start, end = Vector(start), Vector(end)
        direction = end - start
        bm = bmesh.new()
        bmesh.ops.create_cone(
            bm,
            cap_ends=True,
            segments=segments,
            radius1=radius,
            radius2=radius,
            depth=direction.length,
        )
        transform = (
            Matrix.Translation((start + end) * 0.5)
            @ direction.to_track_quat("Z", "Y").to_matrix().to_4x4()
        )
        bmesh.ops.transform(bm, verts=bm.verts, matrix=transform)
        self._append_bmesh(bm, material)

    def quad(self, x0, x1, y0, y1, z, material):
        self.add(
            [(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)],
            [(0, 1, 2, 3)],
            material,
        )

    def _append_bmesh(self, bm, material):
        bm.verts.index_update()
        self.add(
            [vertex.co.copy() for vertex in bm.verts],
            [[vertex.index for vertex in face.verts] for face in bm.faces],
            material,
        )
        bm.free()

    def create_object(self, name, collection, parent=None, location=(0, 0, 0)):
        mesh = bpy.data.meshes.new(PREFIX + name + " Mesh")
        mesh.from_pydata(self.vertices, [], self.faces)
        for material in self.materials:
            mesh.materials.append(material)
        for polygon, material_index in zip(mesh.polygons, self.face_materials):
            polygon.material_index = material_index
            polygon.use_smooth = self.materials[material_index] == MLI
        mesh.update()
        obj = bpy.data.objects.new(PREFIX + name, mesh)
        return link_object(obj, collection, parent, location)


def add_foil_grid(builder, center, u_axis, v_axis, normal, width, height, cols, rows):
    """Create shallow, softly irregular foil sheets from a triangulated grid."""
    center = Vector(center)
    u_axis, v_axis, normal = Vector(u_axis), Vector(v_axis), Vector(normal)
    vertices = []
    faces = []
    for row in range(rows + 1):
        for col in range(cols + 1):
            u = col / cols - 0.5
            v = row / rows - 0.5
            point = center + u_axis * (u * width) + v_axis * (v * height)
            is_edge = col in (0, cols) or row in (0, rows)
            wrinkle = 0.0 if is_edge else (
                0.0045 * math.sin(col * 2.3 + row * 0.7)
                + 0.0025 * math.sin(row * 3.1 - col * 1.4)
            )
            vertices.append(point + normal * wrinkle)
    for row in range(rows):
        for col in range(cols):
            base = row * (cols + 1) + col
            a, b = base, base + 1
            c, d = base + cols + 2, base + cols + 1
            faces.extend(((a, b, c), (a, c, d)))
    if u_axis.cross(v_axis).dot(normal) < 0.0:
        faces = [tuple(reversed(face)) for face in faces]
    builder.add(vertices, faces, MLI)


# ---------------------------------------------------------------------------
# Spacecraft assembly and bus
# ---------------------------------------------------------------------------

satellite_root = make_empty("Satellite Root", SPACECRAFT_COLLECTION)
satellite_root["stage"] = 1
satellite_root["description"] = "Earth-observation platform; +X forward, -Z nadir"
bus_root = make_empty("Spacecraft Bus Root", BUS_COLLECTION, satellite_root)

# Primary frame, corner longerons and circumferential equipment deck rails.
bus_structure = MeshBuilder()
bus_structure.box((0, 0, 0), (BUS_X - 0.025, BUS_Y - 0.025, BUS_Z - 0.025), STRUCTURE, 0.018)
for sx in (-1, 1):
    for sy in (-1, 1):
        bus_structure.box((sx * BUS_X / 2, sy * BUS_Y / 2, 0), (0.065, 0.065, BUS_Z + 0.035), STRUCTURE, 0.01)
for z in (-BUS_Z / 2, -0.12, BUS_Z / 2):
    for side in (-1, 1):
        bus_structure.box((0, side * BUS_Y / 2, z), (BUS_X, 0.045, 0.045), ALUMINIUM, 0.006)
        bus_structure.box((side * BUS_X / 2, 0, z), (0.045, BUS_Y, 0.045), ALUMINIUM, 0.006)
bus_structure.create_object("Bus Primary Structure", BUS_COLLECTION, bus_root)

# Gold blankets cover the bus sidewalls in discrete, slightly draped panels.
thermal_blankets = MeshBuilder()
for z_center, height, subdivisions in ((-0.51, 0.76, 14), (0.40, 0.92, 18)):
    for side in (-1, 1):
        add_foil_grid(
            thermal_blankets,
            (0, side * (BUS_Y / 2 + 0.004), z_center),
            (1, 0, 0), (0, 0, 1), (0, side, 0),
            BUS_X - 0.10, height, 30, subdivisions,
        )
    add_foil_grid(
        thermal_blankets,
        (BUS_X / 2 + 0.004, 0, z_center),
        (0, 1, 0), (0, 0, 1), (1, 0, 0),
        BUS_Y - 0.10, height, 28, subdivisions,
    )
add_foil_grid(
    thermal_blankets,
    (-BUS_X / 2 - 0.004, 0, -0.51),
    (0, 1, 0), (0, 0, 1), (-1, 0, 0),
    BUS_Y - 0.10, 0.76, 28, 14,
)
thermal_blankets.create_object("Bus MLI Thermal Blankets", BUS_COLLECTION, bus_root)

# A radiator, service cover, deck plates, access fasteners and panel-drive
# housings make the bus read as engineered flight hardware at close range.
bus_hardware = MeshBuilder()
bus_hardware.box((-BUS_X / 2 - 0.024, 0, 0.39), (0.028, BUS_Y - 0.20, 0.88), RADIATOR, 0.005)
for index in range(1, 8):
    z = -0.035 + index * 0.105
    bus_hardware.box((-BUS_X / 2 - 0.041, 0, z), (0.007, BUS_Y - 0.23, 0.007), ALUMINIUM)
bus_hardware.box((BUS_X / 2 + 0.028, -0.19, 0.36), (0.032, 0.47, 0.61), STRUCTURE, 0.01)
for dy in (-0.205, 0.205):
    for dz in (-0.275, 0.275):
        bus_hardware.cylinder((BUS_X / 2 + 0.048, -0.19 + dy, 0.36 + dz), 0.014, 0.012, ALUMINIUM, "X", 8)
for side in (-1, 1):
    for z in (-BUS_Z / 2, -0.12, BUS_Z / 2):
        for index in range(7):
            along = -0.5 + index / 6.0
            bus_hardware.cylinder((along * (BUS_X - 0.14), side * (BUS_Y / 2 + 0.028), z), 0.009, 0.01, ALUMINIUM, "Y", 6)
            bus_hardware.cylinder((side * (BUS_X / 2 + 0.028), along * (BUS_Y - 0.14), z), 0.009, 0.01, ALUMINIUM, "X", 6)
for side in (-1, 1):
    bus_hardware.box((0, 0, side * (BUS_Z / 2 + 0.018)), (BUS_X - 0.12, BUS_Y - 0.12, 0.03), STRUCTURE, 0.01)
    bus_hardware.cylinder((0, 0, side * (BUS_Z / 2 + 0.039)), 0.32, 0.024, ALUMINIUM, "Z", 32)
    bus_hardware.cylinder((0, 0, side * (BUS_Z / 2 + 0.054)), 0.27, 0.014, STRUCTURE, "Z", 32)
for side in (-1, 1):
    bus_hardware.cylinder((0, side * (BUS_Y / 2 + 0.060), 0), 0.13, 0.095, STRUCTURE, "Y", 20)
    bus_hardware.cylinder((0, side * (BUS_Y / 2 + 0.108), 0), 0.09, 0.022, ALUMINIUM, "Y", 20)
bus_hardware.create_object("Bus Decks Radiator and Fittings", BUS_COLLECTION, bus_root)


# ---------------------------------------------------------------------------
# Solar array wings
# ---------------------------------------------------------------------------

def make_solar_panel(name, side, parent, collection, location):
    """Build one individually pivotable framed panel; origin is its hinge line."""
    panel = make_empty(name, collection, parent, location)
    panel["pivot_axis_local"] = "X"
    panel["component"] = "deployable photovoltaic panel"

    details = MeshBuilder()
    # Composite sandwich substrate and anodised perimeter frame.
    details.box((0, side * PANEL_LENGTH / 2, -0.012), (PANEL_WIDTH, PANEL_LENGTH, 0.022), STRUCTURE, 0.004)
    for x in (-PANEL_WIDTH / 2, PANEL_WIDTH / 2):
        details.box((x, side * PANEL_LENGTH / 2, 0.002), (0.032, PANEL_LENGTH + 0.02, 0.042), ALUMINIUM, 0.005)
    for y in (0, side * PANEL_LENGTH):
        details.box((0, y, 0.002), (PANEL_WIDTH, 0.029, 0.042), ALUMINIUM, 0.005)
    for x in (-PANEL_WIDTH / 4, PANEL_WIDTH / 4):
        details.box((x, side * PANEL_LENGTH / 2, -0.035), (0.026, PANEL_LENGTH - 0.07, 0.022), ALUMINIUM)

    # Individually bounded cell faces are combined into this panel mesh. Small
    # insulating gaps and fine busbars preserve a readable photovoltaic grid.
    cell_width = (PANEL_WIDTH - 0.085) / CELL_COLUMNS
    cell_length = (PANEL_LENGTH - 0.085) / CELL_ROWS
    for col in range(CELL_COLUMNS):
        for row in range(CELL_ROWS):
            x0 = -PANEL_WIDTH / 2 + 0.042 + col * cell_width + 0.005
            x1 = x0 + cell_width - 0.010
            y_a = 0.042 + row * cell_length + 0.005
            y_b = 0.042 + (row + 1) * cell_length - 0.005
            y0, y1 = sorted((side * y_a, side * y_b))
            chamfer = 0.012
            cell_vertices = [
                (x0 + chamfer, y0, 0.002), (x1 - chamfer, y0, 0.002),
                (x1, y0 + chamfer, 0.002), (x1, y1 - chamfer, 0.002),
                (x1 - chamfer, y1, 0.002), (x0 + chamfer, y1, 0.002),
                (x0, y1 - chamfer, 0.002), (x0, y0 + chamfer, 0.002),
            ]
            details.add([*cell_vertices], [list(range(8))], random.choice(CELL_MATERIALS))
            # Two narrow front-side conductors per cell; the row gaps provide
            # additional grid definition without creating separate objects.
            for fraction in (0.34, 0.68):
                x = x0 + (x1 - x0) * fraction
                details.quad(x - 0.0012, x + 0.0012, y0, y1, 0.0032, BUSBAR)

    # Hinge knuckles and exposed pin ends sit directly on the panel's local
    # hinge line, so the complete panel assembly rotates about its own origin.
    for x in (-0.47, 0.47):
        details.cylinder((x, 0, 0), 0.025, 0.12, ALUMINIUM, "X", 10)
        for dx in (-0.072, 0.072):
            details.cylinder((x + dx, 0, 0), 0.031, 0.018, STRUCTURE, "X", 10)

    details.create_object(name + " Frame Cells and Hinges", collection, panel)
    return panel


def create_wing(name, side, collection):
    """Create a wing root on the bus drive axis and a three-panel hinge chain."""
    drive_axis_y = side * (BUS_Y / 2 + 0.135)
    wing_root = make_empty(name, collection, satellite_root, (0, drive_axis_y, 0))
    wing_root["pivot_axis_local"] = "Z"
    wing_root["component"] = "deployable solar wing"

    yoke = MeshBuilder()
    yoke.cylinder((0, side * 0.025, 0), 0.052, 0.085, ALUMINIUM, "Y", 16)
    for x in (-0.43, 0.43):
        yoke.rod((0, side * 0.07, 0), (x, side * (YOKE_LENGTH - 0.035), 0), 0.018, ALUMINIUM)
    yoke.rod((-0.45, side * (YOKE_LENGTH - 0.035), 0), (0.45, side * (YOKE_LENGTH - 0.035), 0), 0.018, ALUMINIUM)
    yoke.create_object(name + " Deployment Yoke", collection, wing_root)

    parent = wing_root
    offset = YOKE_LENGTH
    for index in range(PANEL_COUNT):
        panel_name = f"{name} Panel {index + 1:02d}"
        parent = make_solar_panel(
            panel_name,
            side,
            parent,
            collection,
            (0, side * offset, 0),
        )
        offset = PANEL_LENGTH + PANEL_GAP
    return wing_root


left_wing = create_wing("Solar Array Left", 1, LEFT_WING_COLLECTION)
right_wing = create_wing("Solar Array Right", -1, RIGHT_WING_COLLECTION)


# ---------------------------------------------------------------------------
# Three-quarter inspection studio
# ---------------------------------------------------------------------------

def aim_at(obj, target=(0.0, 0.0, 0.0)):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


world = bpy.data.worlds.new(PREFIX + "Deep Space Studio")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.012, 0.018, 0.032, 1.0)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.38
SCENE.world = world

sun_data = bpy.data.lights.new(PREFIX + "Warm Key Sun", "SUN")
sun_data.energy = 2.0
sun_data.color = (1.0, 0.91, 0.78)
sun_data.angle = math.radians(1.5)
sun = bpy.data.objects.new(PREFIX + "Warm Key Sun", sun_data)
link_object(sun, STUDIO_COLLECTION, location=(5.5, -4.0, 7.0))
aim_at(sun)

for name, location, power, size, color in (
    ("Cool Earth Bounce", (-2.0, -4.5, -4.0), 105.0, 5.0, (0.36, 0.55, 1.0)),
    ("Array Edge Rim", (-6.0, 4.0, 2.2), 260.0, 2.8, (0.72, 0.84, 1.0)),
    ("Softbox Fill", (3.0, -5.5, 6.0), 330.0, 5.0, (1.0, 0.96, 0.90)),
):
    light_data = bpy.data.lights.new(PREFIX + name, "AREA")
    light_data.energy = power
    light_data.shape = "DISK"
    light_data.size = size
    light_data.color = color
    light = bpy.data.objects.new(PREFIX + name, light_data)
    link_object(light, STUDIO_COLLECTION, location=location)
    aim_at(light)

camera_data = bpy.data.cameras.new(PREFIX + "Three Quarter Inspection Camera")
camera_data.lens = 58
camera = bpy.data.objects.new(PREFIX + "Three Quarter Inspection Camera", camera_data)
link_object(camera, STUDIO_COLLECTION, location=(10.8, -9.4, 7.2))
aim_at(camera)
SCENE.camera = camera

SCENE.render.engine = "CYCLES"
SCENE.cycles.samples = 64
SCENE.cycles.use_denoising = True
SCENE.render.resolution_x = 1600
SCENE.render.resolution_y = 1000
SCENE.render.resolution_percentage = 100
SCENE.render.image_settings.file_format = "PNG"
SCENE.render.image_settings.color_mode = "RGB"
SCENE.render.film_transparent = False
SCENE.view_settings.view_transform = "AgX"
SCENE.render.filepath = os.path.join(output_directory(), "orbital_satellite_stage1_preview.png")


# ---------------------------------------------------------------------------
# Save project and render the inspection preview
# ---------------------------------------------------------------------------

bpy.context.view_layer.update()
triangle_count = sum(
    len(polygon.vertices) - 2
    for obj in SCENE.objects
    if obj.type == "MESH"
    for polygon in obj.data.polygons
)
blend_path = os.path.join(output_directory(), "orbital_satellite_stage1.blend")
print(f"ORBITAL Stage 1 mesh triangle estimate: {triangle_count:,}")
print(f"Saving Blender project: {blend_path}")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
bpy.ops.render.render(write_still=True, scene=SCENE.name)
print(f"Preview rendered: {SCENE.render.filepath}")