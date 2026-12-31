# ORBITAL — Earth Stage 1

Standalone Blender scene builder for a central Earth body. The stage is isolated from the existing `earth-model/` directory and satellite assets.

## Run

1. Open Blender 5.2.2 and open `scripts/orbital_earth_stage1.py` in the Scripting workspace.
2. Download the required real albedo map below and save it in `textures/earth_albedo_5400x2700.jpg`.
3. Optionally add the cloud and night-light maps described below, then run the script. It creates the revised scene, saves a new `output/orbital_earth_stage1_visualfix*.blend`, and renders a new `renders/orbital_earth_stage1_visualfix_preview*.png`.

The script does not launch Blender or access the internet. It builds in a dedicated `ORBITAL Earth Stage 1` scene, preserving the user's original scene and objects. Rerunning it replaces only its owned Earth collection in that dedicated scene; each run chooses unused project and render filenames, so it will not overwrite previous stage outputs. Earth is at `(0, 0, 0)` with radius `1.0` Blender unit. Clouds and atmosphere are separate objects/collections. No satellite is imported.

## Texture inputs

Maps should be 2:1 equirectangular images with the same longitude/latitude orientation. The real albedo map is needed for recognizable geography. If it is missing, the script warns and uses a plain blue ocean color only; it will not synthesize continent shapes or imply they are real.

| Filename | Use | Suggested source |
| --- | --- | --- |
| `earth_albedo_5400x2700.jpg` **required** | Surface color, oceans, land, and polar regions | NASA Blue Marble Next Generation Base Map, July 2004, 5400×2700 equirectangular global composite. Download [world.200407.3x5400x2700.jpg](https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/july/world.200407.3x5400x2700.jpg) and save it under the expected filename. NASA identifies BMNG as monthly global imagery at 500 m/pixel; cite NASA Earth Observatory. Product information: [Blue Marble Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/). |
| `earth_roughness_4k.png` | Surface roughness; grayscale, non-color data | Optional derived map; no map is required for the default physically matte surface. |
| `earth_normal_4k.png` | Tangent-space normal detail; RGB, non-color data | Optional compatible equirectangular normal map. |
| `earth_clouds_4k.png` | White-cloud / black-clear opacity map | Optional actual observed cloud map. Use NASA [Worldview](https://worldview.earthdata.nasa.gov/) and select an actual MODIS cloud-fraction/cloud-mask layer (not a true-color land image); export/reproject to a 2:1 EPSG:4326 equirectangular grayscale opacity map, then save under this filename. |
| `earth_nightlights_4k.jpg` | Night-side city-light emission | Optional actual city-light data from NOAA/NASA [Black Marble](https://earthobservatory.nasa.gov/features/NightLights) / VIIRS. Use a global equirectangular product and save under this filename. It is emitted only on the hemisphere facing away from this scene's Sun. |

Download and place files manually; verify each source's license, attribution, resolution, and projection. The script does not bundle third-party imagery, alter the source files, or use network access.

If no cloud map is supplied, a denser seam-free 3D procedural noise layer is used, explicitly recorded as synthetic rather than observed cloud coverage. Existing `procedural_geography_fallback.png` from the earlier run is ignored and left untouched. Roughness, normal, cloud, and city-light maps are optional; city lights are never procedurally fabricated.

## Integration notes

- Object names use the `ORBITAL_EARTH_` prefix and are grouped under `ORBITAL | Earth Stage 1`.
- The Earth radius is intentionally `1.0` Blender unit; rescale the whole Earth/layer group consistently if a different integration unit convention is adopted.
- Cloud layer radius: `1.008`; atmosphere shell radius: `1.016`.
- Earth geometry uses a smooth 128 × 64 UV sphere with an equirectangular UV map. The cloud and atmosphere meshes remain independently editable/rotatable.
- The scene uses Cycles, denoising, a directional Sun with a brighter daylight hemisphere, a restrained procedural star background, and the original three-quarter camera composition. The atmosphere is a narrow, low-intensity limb shader rather than a thick cyan shell. Preview rendering is performed only when the user runs the script inside Blender.
