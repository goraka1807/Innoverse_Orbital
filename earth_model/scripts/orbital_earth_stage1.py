"""ORBITAL Earth — Stage 1

Standalone Blender scene builder for a presentation-quality, integration-ready Earth.
Run this script from Blender's Scripting workspace. It uses only Blender's bundled
Python API and standard library; it does not download files or import satellites.

The scene uses a 1 Blender-unit Earth radius, centred at the world origin.
Supply a real 2:1 equirectangular Earth albedo map for visible geography. If it
is missing, the script uses a clearly identified plain-ocean material and warns;
it never generates or presents fabricated continent shapes as geographic data.
"""

import bpy
import math
import os
from mathutils import Vector


# -----------------------------------------------------------------------------
# Configuration
# -----------------------------------------------------------------------------

EARTH_RADIUS = 1.0  # Integration convention: Earth radius = 1 Blender unit.
EARTH_TILT_DEGREES = 23.4
RENDER_WIDTH = 1600
RENDER_HEIGHT = 1200
RENDER_SAMPLES = 48

STAGE_COLLECTION_NAME = "ORBITAL | Earth Stage 1"
STAGE_SCENE_NAME = "ORBITAL Earth Stage 1"
OBJECT_PREFIX = "ORBITAL_EARTH_"

# Expected manually supplied, 2:1 equirectangular maps. No network access is used.
TEXTURE_FILES = {
    "albedo": "earth_albedo_5400x2700.jpg",
    "roughness": "earth_roughness_4k.png",
    "normal": "earth_normal_4k.png",
    "clouds": "earth_clouds_4k.png",
    "nightlights": "earth_nightlights_4k.jpg",
}


def find_project_directory():
    """Resolve the earth_model directory whether run as a file or Blender text."""
    script_path = globals().get("__file__")
    if script_path and os.path.isfile(script_path):
        return os.path.dirname(os.path.dirname(os.path.abspath(script_path)))

    for text in bpy.data.texts:
        text_path = bpy.path.abspath(text.filepath) if text.filepath else ""
        if text_path and os.path.basename(text_path) == "orbital_earth_stage1.py":
            return os.path.dirname(os.path.dirname(os.path.abspath(text_path)))

    if bpy.data.filepath:
        # A saved stage project lives in earth_model/output/.
        saved_directory = os.path.dirname(os.path.abspath(bpy.data.filepath))
        if os.path.basename(saved_directory).lower() == "output":
            return os.path.dirname(saved_directory)

    # Last-resort path for a new/unsaved Blender session.
    return os.path.join(os.getcwd(), "earth_model")


PROJECT_DIR = find_project_directory()
TEXTURE_DIR = os.path.join(PROJECT_DIR, "textures")
OUTPUT_DIR = os.path.join(PROJECT_DIR, "output")
RENDER_DIR = os.path.join(PROJECT_DIR, "renders")


def ensure_directories():
    for directory in (TEXTURE_DIR, OUTPUT_DIR, RENDER_DIR):
        os.makedirs(directory, exist_ok=True)


def remove_previous_stage_collection(scene):
    """Delete only the collection owned by this script, leaving other scene data."""
    collection = scene.collection.children.get(STAGE_COLLECTION_NAME)
    if collection is not None:
        def remove_collection_tree(current):
            for child in list(current.children):
                remove_collection_tree(child)
            for obj in list(current.objects):
                bpy.data.objects.remove(obj, do_unlink=True)
            bpy.data.collections.remove(current)

        remove_collection_tree(collection)

    # Clear only unused datablocks owned by this stage; retain anything in use.
    for material in list(bpy.data.materials):
        if material.name.startswith(OBJECT_PREFIX) and material.users == 0:
            bpy.data.materials.remove(material)
    for world in list(bpy.data.worlds):
        if world.name.startswith(OBJECT_PREFIX) and world.users == 0:
            bpy.data.worlds.remove(world)


def get_stage_scene():
    """Create/reuse an owned scene, keeping the user's current scene untouched."""
    scene = next(
        (candidate for candidate in bpy.data.scenes if candidate.get("orbital_stage") == "earth_stage1"),
        None,
    )
    if scene is None:
        scene_name = STAGE_SCENE_NAME
        if bpy.data.scenes.get(scene_name) is not None:
            scene_name += " | Generated"
        scene = bpy.data.scenes.new(scene_name)
        scene["orbital_stage"] = "earth_stage1"

    if bpy.context.window is not None:
        bpy.context.window.scene = scene
    return scene


def create_stage_collections(scene):
    root = bpy.data.collections.new(STAGE_COLLECTION_NAME)
    scene.collection.children.link(root)
    groups = {}
    for name in ("Earth Surface", "Cloud Layer", "Atmosphere", "Lighting", "Camera & Space"):
        child = bpy.data.collections.new("ORBITAL | " + name)
        root.children.link(child)
        groups[name] = child
    return groups


def move_object_to_collection(obj, collection):
    for current_collection in list(obj.users_collection):
        current_collection.objects.unlink(obj)
    collection.objects.link(obj)


def safe_set_enum(owner, attribute, value):
    """Set a version-sensitive RNA enum without making the build fail."""
    try:
        setattr(owner, attribute, value)
    except (AttributeError, TypeError, ValueError):
        pass


def next_available_output_path(directory, stem, extension):
    """Return an unused filename; never replace a prior project or render."""
    candidate = os.path.join(directory, stem + extension)
    suffix = 2
    while os.path.exists(candidate):
        candidate = os.path.join(directory, "%s_%02d%s" % (stem, suffix, extension))
        suffix += 1
    return candidate


def load_image(filepath, color_space="sRGB"):
    if not os.path.isfile(filepath):
        return None
    try:
        image = bpy.data.images.load(filepath, check_existing=True)
        safe_set_enum(image.colorspace_settings, "name", color_space)
        image.pack()
        return image
    except (RuntimeError, OSError) as error:
        print("[ORBITAL] Could not load texture; continuing without it:", filepath, error)
        return None


def make_image_texture(nodes, image, label, location, non_color=False):
    texture = nodes.new("ShaderNodeTexImage")
    texture.name = label
    texture.label = label
    texture.location = location
    texture.image = image
    if non_color:
        safe_set_enum(texture.image.colorspace_settings, "name", "Non-Color")
    texture.interpolation = "Linear"
    texture.extension = "REPEAT"
    return texture


# -----------------------------------------------------------------------------
# Materials
# -----------------------------------------------------------------------------

def create_earth_material(textures):
    material = bpy.data.materials.new(OBJECT_PREFIX + "MAT_Earth_Surface")
    material.use_nodes = True
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    nodes.clear()

    output = nodes.new("ShaderNodeOutputMaterial")
    output.location = (760, 80)
    principled = nodes.new("ShaderNodeBsdfPrincipled")
    principled.location = (410, 110)
    principled.inputs["Roughness"].default_value = 0.78
    specular = principled.inputs.get("Specular IOR Level")
    if specular:
        specular.default_value = 0.28

    albedo = textures.get("albedo")
    if albedo:
        albedo_node = make_image_texture(nodes, albedo, "Earth albedo / diffuse", (-620, 260))
        links.new(albedo_node.outputs["Color"], principled.inputs["Base Color"])
        material["albedo_source"] = "User-supplied real equirectangular Earth imagery"
    else:
        # This is intentionally only a plain ocean color: no fake coastlines.
        principled.inputs["Base Color"].default_value = (0.018, 0.12, 0.34, 1.0)
        material["albedo_source"] = "MISSING — plain ocean fallback only; no geographic detail"
        print("[ORBITAL WARNING] Missing earth_albedo_5400x2700.jpg. No continent fallback is generated; download a real global albedo map for geography.")

    roughness = textures.get("roughness")
    if roughness:
        rough_node = make_image_texture(nodes, roughness, "Optional roughness map (Non-Color)", (-620, -10), True)
        grayscale = nodes.new("ShaderNodeRGBToBW")
        grayscale.location = (-350, -10)
        links.new(rough_node.outputs["Color"], grayscale.inputs["Color"])
        links.new(grayscale.outputs["Val"], principled.inputs["Roughness"])

    normal = textures.get("normal")
    if normal:
        normal_node = make_image_texture(nodes, normal, "Optional tangent-space normal map (Non-Color)", (-620, -280), True)
        normal_map = nodes.new("ShaderNodeNormalMap")
        normal_map.location = (-100, -240)
        normal_map.inputs["Strength"].default_value = 0.8
        links.new(normal_node.outputs["Color"], normal_map.inputs["Color"])
        links.new(normal_map.outputs["Normal"], principled.inputs["Normal"])
    else:
        # Very subtle micro-variation keeps the fallback surface from looking plastic.
        coordinates = nodes.new("ShaderNodeTexCoord")
        coordinates.location = (-620, -540)
        noise = nodes.new("ShaderNodeTexNoise")
        noise.location = (-390, -500)
        noise.inputs["Scale"].default_value = 3.0
        noise.inputs["Detail"].default_value = 4.0
        bump = nodes.new("ShaderNodeBump")
        bump.location = (150, -180)
        bump.inputs["Strength"].default_value = 0.035
        bump.inputs["Distance"].default_value = 0.008
        links.new(coordinates.outputs["Generated"], noise.inputs["Vector"])
        links.new(noise.outputs["Fac"], bump.inputs["Height"])
        links.new(bump.outputs["Normal"], principled.inputs["Normal"])

    if textures.get("nightlights"):
        nightlights = make_image_texture(
            nodes, textures["nightlights"], "Optional city lights (equirectangular, Non-Color)", (-620, 650), True
        )
        geometry = nodes.new("ShaderNodeNewGeometry")
        geometry.location = (-620, 900)
        dot = nodes.new("ShaderNodeVectorMath")
        dot.operation = "DOT_PRODUCT"
        dot.location = (-370, 900)
        dot.inputs[1].default_value = tuple(textures["sun_direction"])
        links.new(geometry.outputs["Normal"], dot.inputs[0])

        night_mask = nodes.new("ShaderNodeMapRange")
        night_mask.location = (-110, 850)
        night_mask.inputs["From Min"].default_value = -0.12
        night_mask.inputs["From Max"].default_value = 0.08
        night_mask.inputs["To Min"].default_value = 1.0
        night_mask.inputs["To Max"].default_value = 0.0
        night_mask.clamp = True
        links.new(dot.outputs["Value"], night_mask.inputs["Value"])

        emission = nodes.new("ShaderNodeEmission")
        emission.location = (160, 530)
        emission.inputs["Strength"].default_value = 1.2
        links.new(nightlights.outputs["Color"], emission.inputs["Color"])
        strength = nodes.new("ShaderNodeMath")
        strength.operation = "MULTIPLY"
        strength.location = (150, 800)
        strength.inputs[1].default_value = 1.0
        links.new(night_mask.outputs["Result"], strength.inputs[0])
        links.new(strength.outputs["Value"], emission.inputs["Strength"])

        add_shader = nodes.new("ShaderNodeAddShader")
        add_shader.location = (570, 130)
        links.new(principled.outputs["BSDF"], add_shader.inputs[0])
        links.new(emission.outputs["Emission"], add_shader.inputs[1])
        links.new(add_shader.outputs["Shader"], output.inputs["Surface"])
        material["night_lights"] = "Enabled; emitted on the hemisphere opposite the configured Sun"
    else:
        links.new(principled.outputs["BSDF"], output.inputs["Surface"])
        material["night_lights"] = "Ready when earth_nightlights_4k.jpg is supplied"

    return material


def create_cloud_material(cloud_image=None):
    material = bpy.data.materials.new(OBJECT_PREFIX + "MAT_Clouds")
    material.use_nodes = True
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    nodes.clear()

    output = nodes.new("ShaderNodeOutputMaterial")
    output.location = (680, 80)
    transparent = nodes.new("ShaderNodeBsdfTransparent")
    transparent.location = (160, -100)
    cloud_shader = nodes.new("ShaderNodeBsdfPrincipled")
    cloud_shader.location = (160, 140)
    cloud_shader.inputs["Base Color"].default_value = (0.88, 0.93, 1.0, 1.0)
    cloud_shader.inputs["Roughness"].default_value = 1.0
    cloud_shader.inputs["Metallic"].default_value = 0.0

    coordinates = nodes.new("ShaderNodeTexCoord")
    coordinates.location = (-760, 120)
    if cloud_image:
        source = make_image_texture(nodes, cloud_image, "External cloud opacity map", (-540, 240))
        grayscale = nodes.new("ShaderNodeRGBToBW")
        grayscale.location = (-300, 240)
        links.new(source.outputs["Color"], grayscale.inputs["Color"])
        mask = nodes.new("ShaderNodeValToRGB")
        mask.location = (-80, 250)
        mask.color_ramp.elements[0].position = 0.24
        mask.color_ramp.elements[1].position = 0.72
        links.new(grayscale.outputs["Val"], mask.inputs["Fac"])
    else:
        noise = nodes.new("ShaderNodeTexNoise")
        noise.location = (-520, 160)
        noise.inputs["Scale"].default_value = 5.5
        noise.inputs["Detail"].default_value = 5.0
        noise.inputs["Roughness"].default_value = 0.72
        noise.inputs["Distortion"].default_value = 0.28
        # 3D generated coordinates avoid UV seams and polar pinching.
        links.new(coordinates.outputs["Generated"], noise.inputs["Vector"])
        mask = nodes.new("ShaderNodeValToRGB")
        mask.location = (-290, 160)
        mask.color_ramp.elements[0].position = 0.48
        mask.color_ramp.elements[1].position = 0.68
        links.new(noise.outputs["Fac"], mask.inputs["Fac"])
        material["cloud_source"] = "Synthetic 3D noise, denser global coverage; not observed cloud data"
        print("[ORBITAL INFO] No cloud map found; using a clearly identified synthetic 3D cloud pattern.")

    opacity = nodes.new("ShaderNodeMath")
    opacity.operation = "MULTIPLY"
    opacity.location = (0, 400)
    opacity.inputs[1].default_value = 0.62
    mask_to_value = nodes.new("ShaderNodeRGBToBW")
    mask_to_value.location = (-40, 500)
    links.new(mask.outputs["Color"], mask_to_value.inputs["Color"])
    links.new(mask_to_value.outputs["Val"], opacity.inputs[0])

    mix = nodes.new("ShaderNodeMixShader")
    mix.location = (430, 100)
    links.new(opacity.outputs["Value"], mix.inputs[0])
    links.new(transparent.outputs["BSDF"], mix.inputs[1])
    links.new(cloud_shader.outputs["BSDF"], mix.inputs[2])
    links.new(mix.outputs["Shader"], output.inputs["Surface"])
    if cloud_image:
        material["cloud_source"] = "External equirectangular cloud opacity map"
    material["transparency"] = "Transparent BSDF mixed with soft cloud shading"
    return material


def create_atmosphere_material():
    material = bpy.data.materials.new(OBJECT_PREFIX + "MAT_Atmosphere_Rim")
    material.use_nodes = True
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    nodes.clear()

    output = nodes.new("ShaderNodeOutputMaterial")
    output.location = (620, 80)
    transparent = nodes.new("ShaderNodeBsdfTransparent")
    transparent.location = (120, -90)
    emission = nodes.new("ShaderNodeEmission")
    emission.location = (120, 130)
    emission.inputs["Color"].default_value = (0.035, 0.16, 0.48, 1.0)
    emission.inputs["Strength"].default_value = 0.16

    layer_weight = nodes.new("ShaderNodeLayerWeight")
    layer_weight.location = (-460, 180)
    layer_weight.inputs["Blend"].default_value = 0.15
    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.location = (-210, 190)
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (0.20, 0.20, 0.20, 1.0)
    ramp.color_ramp.elements[1].position = 0.16
    ramp.color_ramp.elements[1].color = (0.0, 0.0, 0.0, 1.0)
    ramp.color_ramp.interpolation = "EASE"
    links.new(layer_weight.outputs["Facing"], ramp.inputs["Fac"])

    mix = nodes.new("ShaderNodeMixShader")
    mix.location = (390, 80)
    links.new(ramp.outputs["Color"], mix.inputs[0])
    links.new(transparent.outputs["BSDF"], mix.inputs[1])
    links.new(emission.outputs["Emission"], mix.inputs[2])
    links.new(mix.outputs["Shader"], output.inputs["Surface"])
    material["design_note"] = "Very low intensity, narrow grazing-angle rim; separate shell, not volumetric scattering"
    return material


# -----------------------------------------------------------------------------
# Geometry, lighting, camera, and environment
# -----------------------------------------------------------------------------

def create_uv_sphere(name, radius, segments, rings, collection, material, rotation):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=segments,
        ring_count=rings,
        radius=radius,
        location=(0.0, 0.0, 0.0),
    )
    obj = bpy.context.object
    obj.name = name
    obj.data.name = name + "_MESH"
    obj.rotation_euler = rotation
    for polygon in obj.data.polygons:
        polygon.use_smooth = True
    move_object_to_collection(obj, collection)
    if material:
        obj.data.materials.append(material)
    return obj


def create_sun(collection):
    # Keep the daylight hemisphere prominent from the existing camera while
    # retaining a substantial dark hemisphere and a soft solar terminator.
    sun_direction = Vector((-0.50, -0.55, 0.67)).normalized()
    bpy.ops.object.light_add(type="SUN", location=tuple(sun_direction * 8.0))
    sun = bpy.context.object
    sun.name = OBJECT_PREFIX + "Sun_Directional"
    sun.data.name = OBJECT_PREFIX + "Sun_Data"
    sun.rotation_euler = (-sun_direction).to_track_quat("-Z", "Y").to_euler()
    # Blender Sun strength is irradiance (W/m²). This presentation exposure is
    # deliberately above 1 W/m² so albedo remains legible under AgX.
    sun.data.energy = 4.0
    if hasattr(sun.data, "angle"):
        sun.data.angle = math.radians(0.53)
    move_object_to_collection(sun, collection)
    return sun_direction, sun


def create_world(scene):
    world = bpy.data.worlds.new(OBJECT_PREFIX + "World_Deep_Space")
    scene.world = world
    world.use_nodes = True
    nodes = world.node_tree.nodes
    links = world.node_tree.links
    nodes.clear()

    output = nodes.new("ShaderNodeOutputWorld")
    output.location = (620, 0)
    background = nodes.new("ShaderNodeBackground")
    background.location = (380, 0)
    background.inputs["Strength"].default_value = 0.08

    coordinates = nodes.new("ShaderNodeTexCoord")
    coordinates.location = (-650, 0)
    voronoi = nodes.new("ShaderNodeTexVoronoi")
    voronoi.location = (-420, 0)
    voronoi.distance = "EUCLIDEAN"
    voronoi.inputs["Scale"].default_value = 180.0
    voronoi.inputs["Randomness"].default_value = 1.0
    links.new(coordinates.outputs["Normal"], voronoi.inputs["Vector"])

    stars = nodes.new("ShaderNodeValToRGB")
    stars.location = (-140, 0)
    ramp = stars.color_ramp
    ramp.elements.remove(ramp.elements[1])
    ramp.elements[0].position = 0.0
    ramp.elements[0].color = (0.72, 0.82, 1.0, 1.0)
    middle = ramp.elements.new(0.045)
    middle.color = (0.60, 0.72, 1.0, 1.0)
    dark = ramp.elements.new(0.11)
    dark.color = (0.0005, 0.0012, 0.0035, 1.0)
    links.new(voronoi.outputs["Distance"], stars.inputs["Fac"])
    links.new(stars.outputs["Color"], background.inputs["Color"])
    links.new(background.outputs["Background"], output.inputs["Surface"])
    world["design_note"] = "Dark blue-black background with a restrained procedural starfield"
    return world


def configure_scene(scene, camera):
    scene.camera = camera
    scene.render.engine = "CYCLES"
    scene.cycles.samples = RENDER_SAMPLES
    scene.cycles.preview_samples = 16
    scene.cycles.use_denoising = True
    scene.render.resolution_x = RENDER_WIDTH
    scene.render.resolution_y = RENDER_HEIGHT
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.image_settings.color_depth = "8"
    scene.render.film_transparent = False
    safe_set_enum(scene.view_settings, "view_transform", "AgX")
    safe_set_enum(scene.view_settings, "look", "AgX - Medium High Contrast")
    scene.view_settings.exposure = 0.0
    scene.view_settings.gamma = 1.0
    scene.render.filepath = RENDER_DIR


def build_scene():
    ensure_directories()
    scene = get_stage_scene()
    if scene.world and scene.world.name.startswith(OBJECT_PREFIX):
        scene.world = None
    remove_previous_stage_collection(scene)
    groups = create_stage_collections(scene)

    # Load only files present in the local textures folder; missing maps are optional.
    textures = {
        "albedo": load_image(os.path.join(TEXTURE_DIR, TEXTURE_FILES["albedo"])),
        "roughness": load_image(os.path.join(TEXTURE_DIR, TEXTURE_FILES["roughness"]), "Non-Color"),
        "normal": load_image(os.path.join(TEXTURE_DIR, TEXTURE_FILES["normal"]), "Non-Color"),
        "clouds": load_image(os.path.join(TEXTURE_DIR, TEXTURE_FILES["clouds"]), "Non-Color"),
        "nightlights": load_image(os.path.join(TEXTURE_DIR, TEXTURE_FILES["nightlights"]), "Non-Color"),
    }

    sun_direction, _sun = create_sun(groups["Lighting"])
    textures["sun_direction"] = sun_direction
    earth_material = create_earth_material(textures)
    cloud_material = create_cloud_material(textures.get("clouds"))
    atmosphere_material = create_atmosphere_material()

    shared_rotation = (math.radians(EARTH_TILT_DEGREES), math.radians(-8.0), math.radians(-14.0))
    earth = create_uv_sphere(
        OBJECT_PREFIX + "Earth",
        EARTH_RADIUS,
        128,
        64,
        groups["Earth Surface"],
        earth_material,
        shared_rotation,
    )
    earth["integration_radius_blender_units"] = EARTH_RADIUS
    earth["center"] = "World origin (0, 0, 0)"
    earth["geography_note"] = earth_material.get("albedo_source", "")
    earth["uv_note"] = "Blender UV sphere equirectangular UV map; texture maps should be 2:1"

    clouds = create_uv_sphere(
        OBJECT_PREFIX + "Clouds",
        EARTH_RADIUS * 1.008,
        96,
        48,
        groups["Cloud Layer"],
        cloud_material,
        shared_rotation,
    )
    clouds["independently_rotatable"] = True
    clouds["radius_blender_units"] = EARTH_RADIUS * 1.008

    atmosphere = create_uv_sphere(
        OBJECT_PREFIX + "Atmosphere",
        EARTH_RADIUS * 1.016,
        96,
        48,
        groups["Atmosphere"],
        atmosphere_material,
        shared_rotation,
    )
    atmosphere["radius_blender_units"] = EARTH_RADIUS * 1.016

    camera_location = Vector((2.8, -4.6, 2.65))
    bpy.ops.object.camera_add(location=tuple(camera_location))
    camera = bpy.context.object
    camera.name = OBJECT_PREFIX + "Camera_ThreeQuarter"
    camera.data.name = OBJECT_PREFIX + "Camera_Data"
    camera.rotation_euler = (Vector((0.0, 0.0, 0.0)) - camera_location).to_track_quat("-Z", "Y").to_euler()
    camera.data.lens = 52.0
    camera.data.dof.use_dof = False
    move_object_to_collection(camera, groups["Camera & Space"])

    create_world(scene)
    configure_scene(scene, camera)

    # Leave a short audit trail in the scene for future integration and handoff.
    scene["project"] = "ORBITAL — Earth Stage 1"
    scene["earth_radius_blender_units"] = EARTH_RADIUS
    scene["satellites_imported"] = False
    scene["external_texture_directory"] = TEXTURE_DIR

    return scene


def main():
    scene = build_scene()
    blend_path = next_available_output_path(OUTPUT_DIR, "orbital_earth_stage1_visualfix", ".blend")
    render_path = next_available_output_path(RENDER_DIR, "orbital_earth_stage1_visualfix_preview", ".png")

    # Save the new scene under a fresh name before rendering; preserve all old outputs.
    scene.render.filepath = render_path
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print("[ORBITAL] Saved Blender project:", blend_path)
    print("[ORBITAL] Rendering preview; this may take a few minutes on CPU.")
    scene.render.filepath = render_path
    bpy.ops.render.render(write_still=True)
    print("[ORBITAL] Saved preview render:", render_path)
    print("[ORBITAL] Earth radius: %.3f BU; Earth centre: (0, 0, 0)" % EARTH_RADIUS)
    print("[ORBITAL] No satellite assets were imported or modified.")


if __name__ == "__main__":
    main()
