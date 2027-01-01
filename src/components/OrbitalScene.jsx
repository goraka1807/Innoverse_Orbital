import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { createConstellation, EARTH_RADIUS } from '../scene/constellation.js';
import { getSimulationSnapshot } from '../sim/simulation.js';

const EARTH_ASSET_URL = new URL('../../assests/blender/glb/orbital_earth_final.glb', import.meta.url).href;
const SATELLITE_ASSET_URL = new URL('../../assests/blender/glb/satellite.glb', import.meta.url).href;
const DEBRIS_ASSET_URL = new URL('../../assests/blender/glb/orbital_debris.glb', import.meta.url).href;
const SUN_ASSET_URL = new URL('../../sun_model/glb/sun_model.glb', import.meta.url).href;

function disposeModelResources(root) {
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();

  root.traverse((object) => {
    if (object.geometry) geometries.add(object.geometry);
    for (const material of Array.isArray(object.material)
      ? object.material
      : object.material
        ? [object.material]
        : []) {
      materials.add(material);
      for (const value of Object.values(material)) {
        if (value?.isTexture) textures.add(value);
      }
    }
  });

  textures.forEach((texture) => texture.dispose());
  materials.forEach((material) => material.dispose());
  geometries.forEach((geometry) => geometry.dispose());
}

function createSpaceEnvironment(renderer) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  const base = context.createLinearGradient(0, 0, 0, canvas.height);
  base.addColorStop(0, '#050a14');
  base.addColorStop(0.5, '#02040a');
  base.addColorStop(1, '#07101b');
  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const nebulae = [
    { x: 0.16, y: 0.36, radius: 0.2, color: '30, 66, 112', opacity: 0.32 },
    { x: 0.43, y: 0.67, radius: 0.16, color: '26, 79, 91', opacity: 0.2 },
    { x: 0.72, y: 0.3, radius: 0.22, color: '56, 43, 101', opacity: 0.22 },
    { x: 0.91, y: 0.72, radius: 0.14, color: '24, 62, 96', opacity: 0.2 },
  ];
  for (const nebula of nebulae) {
    const x = nebula.x * canvas.width;
    const y = nebula.y * canvas.height;
    const radius = nebula.radius * canvas.width;
    const haze = context.createRadialGradient(x, y, 0, x, y, radius);
    haze.addColorStop(0, `rgba(${nebula.color}, ${nebula.opacity})`);
    haze.addColorStop(0.45, `rgba(${nebula.color}, ${nebula.opacity * 0.3})`);
    haze.addColorStop(1, `rgba(${nebula.color}, 0)`);
    context.fillStyle = haze;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  // A restrained deterministic star field gives metallic parts varied, dark highlights.
  let seed = 0x0b17a1;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  for (let index = 0; index < 900; index++) {
    const x = random() * canvas.width;
    const y = random() * canvas.height;
    const radius = random() > 0.985 ? 1.15 : 0.55;
    const opacity = 0.12 + random() * 0.3;
    context.fillStyle = `rgba(176, 203, 235, ${opacity})`;
    context.fillRect(x, y, radius, radius);
  }

  const equirectangular = new THREE.CanvasTexture(canvas);
  equirectangular.mapping = THREE.EquirectangularReflectionMapping;
  equirectangular.colorSpace = THREE.SRGBColorSpace;
  equirectangular.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const environmentTarget = pmremGenerator.fromEquirectangular(equirectangular);
  equirectangular.dispose();
  pmremGenerator.dispose();
  return environmentTarget;
}

function createSunGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  const glow = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  glow.addColorStop(0, 'rgba(255, 248, 226, 0.95)');
  glow.addColorStop(0.08, 'rgba(255, 241, 205, 0.72)');
  glow.addColorStop(0.28, 'rgba(255, 226, 176, 0.22)');
  glow.addColorStop(1, 'rgba(255, 220, 164, 0)');
  context.fillStyle = glow;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCinematicPass() {
  return new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      cameraMotion: { value: new THREE.Vector2() },
      zoomMotion: { value: 0 },
      motionStrength: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 cameraMotion;
      uniform float zoomMotion;
      uniform float motionStrength;
      varying vec2 vUv;

      void main() {
        vec4 source = texture2D(tDiffuse, vUv);
        vec3 color = source.rgb;

        // Three small, symmetric taps are used only while the camera is moving.
        if (motionStrength > 0.001) {
          vec2 offset = cameraMotion + (vUv - 0.5) * zoomMotion;
          vec3 blurred = color * 0.5;
          blurred += texture2D(tDiffuse, vUv + offset * 0.5).rgb * 0.25;
          blurred += texture2D(tDiffuse, vUv - offset * 0.5).rgb * 0.25;
          color = mix(color, blurred, motionStrength);
        }

        gl_FragColor = vec4(color, source.a);
      }
    `,
  });
}

function configureCloudFallback(material) {
  // The GLB contains the cloud shell but no cloud image/alpha texture; this
  // matches the Blender builder's documented synthetic 3D-noise fallback.
  material.metalness = 0;
  material.roughness = 1;
  material.transparent = true;
  material.opacity = 1;
  material.depthWrite = false;
  material.depthTest = true;
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vOrbitalCloudPosition;'
      )
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvOrbitalCloudPosition = position;'
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vOrbitalCloudPosition;
float orbitalCloudHash(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}
float orbitalCloudNoise(vec3 p) {
  vec3 cell = floor(p);
  vec3 local = fract(p);
  local = local * local * (3.0 - 2.0 * local);
  float c000 = orbitalCloudHash(cell + vec3(0.0, 0.0, 0.0));
  float c100 = orbitalCloudHash(cell + vec3(1.0, 0.0, 0.0));
  float c010 = orbitalCloudHash(cell + vec3(0.0, 1.0, 0.0));
  float c110 = orbitalCloudHash(cell + vec3(1.0, 1.0, 0.0));
  float c001 = orbitalCloudHash(cell + vec3(0.0, 0.0, 1.0));
  float c101 = orbitalCloudHash(cell + vec3(1.0, 0.0, 1.0));
  float c011 = orbitalCloudHash(cell + vec3(0.0, 1.0, 1.0));
  float c111 = orbitalCloudHash(cell + vec3(1.0, 1.0, 1.0));
  float low = mix(mix(c000, c100, local.x), mix(c010, c110, local.x), local.y);
  float high = mix(mix(c001, c101, local.x), mix(c011, c111, local.x), local.y);
  return mix(low, high, local.z);
}
float orbitalCloudFbm(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float totalAmplitude = 0.0;
  for (int octave = 0; octave < 5; octave++) {
    value += orbitalCloudNoise(p) * amplitude;
    totalAmplitude += amplitude;
    p = p * 2.0 + vec3(19.1, 7.7, 13.3);
    amplitude *= 0.5;
  }
  return value / totalAmplitude;
}`
      )
      .replace(
        '#include <alphatest_fragment>',
        `float orbitalCloudCoverage = smoothstep(
          0.52,
          0.70,
  orbitalCloudFbm(normalize(vOrbitalCloudPosition) * 5.5)
);
        diffuseColor.a *= 0.46 * orbitalCloudCoverage;
#include <alphatest_fragment>`
      );
  };
  material.customProgramCacheKey = () => 'orbital-earth-cloud-noise-fallback-v1';
  material.userData.cloudSource = 'Documented synthetic 3D-noise fallback; no cloud map is embedded in this GLB';
  material.needsUpdate = true;
}

function configureAtmosphereRim(material) {
  material.metalness = 0;
  material.roughness = 1;
  material.transparent = true;
  material.opacity = 1;
  material.depthWrite = false;
  material.depthTest = true;
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
float orbitalViewFacing = clamp(
  dot(normalize(normal), normalize(vViewPosition)),
  0.0,
  1.0
);
float orbitalAtmosphereRim = pow(1.0 - orbitalViewFacing, 2.2);
diffuseColor.a *= orbitalAtmosphereRim * 0.34;
totalEmissiveRadiance *= 0.0;`
    );
  };
  material.customProgramCacheKey = () => 'orbital-earth-atmosphere-fresnel-v1';
  material.needsUpdate = true;
}

export default function OrbitalScene({
  selectedId,
  isPlaying,
  resetToken,
  simOverrides,
  partitioned,
  presentation,
  onSelect,
  onSnapshot,
}) {
  const containerRef = useRef(null);
  const constellationRef = useRef(null);
  const isPlayingRef = useRef(isPlaying);
  const simOverridesRef = useRef(simOverrides);
  const partitionedRef = useRef(Boolean(partitioned));
  const presentationRef = useRef(presentation);
  const focusEnabledRef = useRef(true);
  const focusKeyRef = useRef(presentation?.focusKey ?? '');
  const simTimeRef = useRef(0);
  const lastUiSyncRef = useRef(-Infinity);
  const onSelectRef = useRef(onSelect);
  const onSnapshotRef = useRef(onSnapshot);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    onSnapshotRef.current = onSnapshot;
  }, [onSnapshot]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    simOverridesRef.current = simOverrides;
  }, [simOverrides]);

  useEffect(() => {
    partitionedRef.current = Boolean(partitioned);
  }, [partitioned]);

  useEffect(() => {
    presentationRef.current = presentation;
    const nextFocusKey = presentation?.focusKey ?? '';
    if (focusKeyRef.current !== nextFocusKey) {
      focusKeyRef.current = nextFocusKey;
      focusEnabledRef.current = true;
    }
  }, [presentation]);

  useEffect(() => {
    constellationRef.current?.setSelected(selectedId);
  }, [selectedId]);

  useEffect(() => {
    simTimeRef.current = 0;
    lastUiSyncRef.current = -Infinity;
    onSnapshotRef.current?.(getSimulationSnapshot(0));
  }, [resetToken]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a0f);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const isPortrait = width < height;
    const openingSatellite = getSimulationSnapshot(0).satellites[0];
    const openingTarget = new THREE.Vector3(
      openingSatellite.position.x,
      openingSatellite.position.y,
      openingSatellite.position.z
    );
    camera.position.set(
      isPortrait ? 1.4 : 2.0,
      isPortrait ? 0.9 : 0.65,
      isPortrait ? 3.3 : 3.5
    );
    camera.lookAt(openingTarget);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.14,
      0.24,
      0.98
    );
    composer.addPass(bloomPass);
    const cinematicPass = createCinematicPass();
    composer.addPass(cinematicPass);
    const outputPass = new OutputPass();
    composer.addPass(outputPass);

    const environmentTarget = createSpaceEnvironment(renderer);
    scene.environment = environmentTarget.texture;
    scene.environmentIntensity = 0.42;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.rotateSpeed = 0.6;
    controls.zoomSpeed = 0.85;
    controls.minDistance = 2.6;
    controls.maxDistance = 12;
    controls.target.copy(openingTarget);
    controls.update();

    // Distant warm-neutral sunlight with subdued fill to retain night-side contrast.
    const ambient = new THREE.AmbientLight(0x8fa4be, 0.34);
    scene.add(ambient);

    const sunDirection = new THREE.Vector3(0.05, 0.42, 0.9).normalize();
    const sunLight = new THREE.DirectionalLight(0xfff4df, 2.4);
    sunLight.name = 'ORBITAL_Distant_Sunlight';
    sunLight.position.copy(sunDirection).multiplyScalar(60);
    sunLight.target.position.set(0, 0, 0);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.left = -4.5;
    sunLight.shadow.camera.right = 4.5;
    sunLight.shadow.camera.top = 4.5;
    sunLight.shadow.camera.bottom = -4.5;
    sunLight.shadow.camera.near = 0.1;
    sunLight.shadow.camera.far = 80;
    sunLight.shadow.bias = -0.00015;
    sunLight.shadow.normalBias = 0.018;
    sunLight.shadow.radius = 3;
    scene.add(sunLight, sunLight.target);

    const sunGlowTexture = createSunGlowTexture();
    const sunSpriteMaterial = new THREE.SpriteMaterial({
      map: sunGlowTexture,
      color: new THREE.Color(2.0, 1.78, 1.35),
      transparent: true,
      opacity: 0.48,
      depthTest: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const sunSprite = new THREE.Sprite(sunSpriteMaterial);
    sunSprite.name = 'ORBITAL_Sun_Visual_Disc';
    sunSprite.position.copy(sunLight.position);
    sunSprite.scale.setScalar(0.42);
    scene.add(sunSprite);

    const previousCameraQuaternion = camera.quaternion.clone();
    const previousCameraPosition = camera.position.clone();
    const cameraDeltaPosition = new THREE.Vector3();
    const inversePreviousCameraQuaternion = new THREE.Quaternion();
    const cameraDeltaQuaternion = new THREE.Quaternion();
    const cameraMotionAxis = new THREE.Vector3();
    const cameraRight = new THREE.Vector3(1, 0, 0);
    const cameraUp = new THREE.Vector3(0, 1, 0);
    const cameraMotion = new THREE.Vector2();
    const requestedCameraMotion = new THREE.Vector2();
    let previousCameraDistance = camera.position.distanceTo(controls.target);
    let smoothedMotionStrength = 0;

    // Subtle sparse background stars (no glow)
    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 24 + Math.random() * 18;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({
      color: 0x7b8ea3,
      size: 0.06,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.5,
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // The exported asset contains Earth, cloud, and atmosphere meshes/materials.
    const earthRoot = new THREE.Group();
    earthRoot.name = 'ORBITAL_EARTH_GLTF_Instance';
    scene.add(earthRoot);
    const earthLoader = new GLTFLoader();
    let earthAsset = null;
    let disposed = false;
    earthLoader.load(
      EARTH_ASSET_URL,
      (gltf) => {
        if (disposed) {
          disposeModelResources(gltf.scene);
          return;
        }
        earthAsset = gltf.scene;
        earthAsset.traverse((object) => {
          if (!object.isMesh) return;
          object.castShadow = false;
          object.receiveShadow = object.name === 'ORBITAL_EARTH_Earth';

          const materials = Array.isArray(object.material)
            ? object.material
            : object.material
              ? [object.material]
              : [];

          if (object.name === 'ORBITAL_EARTH_Earth') {
            object.renderOrder = 0;
            materials.forEach((material) => {
              material.metalness = 0;
              material.roughness = 0.78;
              material.envMapIntensity = 0.05;
              if (!material.map) return;
              material.map.colorSpace = THREE.SRGBColorSpace;
              material.map.needsUpdate = true;
            });
          } else if (object.name === 'ORBITAL_EARTH_Clouds') {
            object.renderOrder = 1;
            object.castShadow = false;
            materials.forEach(configureCloudFallback);
          } else if (object.name === 'ORBITAL_EARTH_Atmosphere') {
            object.renderOrder = 2;
            object.castShadow = false;
            materials.forEach(configureAtmosphereRim);
          }
        });
        const assetBounds = new THREE.Box3().setFromObject(earthAsset);
        const assetCenter = assetBounds.getCenter(new THREE.Vector3());
        earthAsset.position.sub(assetCenter);
        earthRoot.add(earthAsset);
        // Presentation-only emphasis; simulated orbit and Earth radii are unchanged.
        earthRoot.scale.setScalar(EARTH_RADIUS * 1.06);
      },
      undefined,
      (error) => console.error('[ORBITAL] Failed to load Earth GLB:', error)
    );

    // Keep the imported Sun separate from Earth, satellites, and the existing
    // directional sunlight. Its position sits in the default camera's view.
    let sunAsset = null;
    const sunLoader = new GLTFLoader();
    sunLoader.load(
      SUN_ASSET_URL,
      (gltf) => {
        if (disposed) {
          disposeModelResources(gltf.scene);
          return;
        }
        sunAsset = gltf.scene;
        sunAsset.name = 'ORBITAL_SUN_GLTF_Instance';
        sunAsset.traverse((object) => {
          if (!object.isMesh) return;
          // Ignore the unrelated default Blender Cube also present in this GLB.
          if (!object.name.startsWith('ORBITAL_SUN_')) {
            object.visible = false;
            return;
          }
          object.castShadow = false;
          object.receiveShadow = false;
          for (const material of Array.isArray(object.material)
            ? object.material
            : object.material
              ? [object.material]
              : []) {

            if (object.name.includes('Photosphere')) {
              // Stronger fiery solar surface while preserving original texture.
              material.emissiveIntensity = 2.2;
              material.needsUpdate = true;

            } else if (object.name.includes('Corona')) {
              // Rich orange-yellow solar corona.
              material.emissive.setRGB(1.0, 0.38, 0.065);
              material.emissiveIntensity = 3.0;

              material.transparent = true;
              material.opacity = object.name.includes('Inner')
                ? 0.075
                : 0.035;

              material.depthWrite = false;
              material.needsUpdate = true;
            }
          }
        });
        sunAsset.position.set(30.9, 20.1, -70.5);

        // Large cinematic Sun: approximately 3.1x Earth's physical diameter.
        // Keep the existing position so the composition remains familiar.
        sunAsset.scale.setScalar(32.0);

        scene.add(sunAsset);
      },
      undefined,
      (error) => console.warn('[ORBITAL] Sun GLB unavailable; continuing without the 3D Sun:', error)
    );

    // Constellation + debris driven by pure JS simulation
    const constellation = createConstellation();
    constellationRef.current = constellation;
    scene.add(constellation.group);
    let satelliteAsset = null;
    let debrisAsset = null;
    const debrisLoader = new GLTFLoader();
    debrisLoader.load(
      DEBRIS_ASSET_URL,
      (gltf) => {
        if (disposed) {
          disposeModelResources(gltf.scene);
          return;
        }
        debrisAsset = gltf.scene;
        debrisAsset.traverse((object) => {
          if (!object.isMesh) return;
          object.castShadow = true;
          object.receiveShadow = true;
          for (const material of Array.isArray(object.material)
            ? object.material
            : object.material
              ? [object.material]
              : []) {
            const materialName = material.name.toLowerCase();
            if (/signal red enamel|oxidized red coating|red indicator/.test(materialName)) {
              material.emissive.setRGB(0.11, 0.001, 0.006);
              material.emissiveIntensity = 0.3;
              material.needsUpdate = true;
            }
          }
        });
        constellation.setDebrisAsset(debrisAsset);
      },
      undefined,
      (error) => console.warn('[ORBITAL] Debris GLB unavailable; keeping fallback markers:', error)
    );

    const satelliteLoader = new GLTFLoader();
    satelliteLoader.load(
      SATELLITE_ASSET_URL,
      (gltf) => {
        if (disposed) {
          disposeModelResources(gltf.scene);
          return;
        }
        satelliteAsset = gltf.scene;
        satelliteAsset.traverse((object) => {
          if (!object.isMesh) return;
          object.castShadow = true;
          object.receiveShadow = true;
          for (const material of Array.isArray(object.material)
            ? object.material
            : object.material
              ? [object.material]
              : []) {
            const materialName = material.name.toLowerCase();
            if (/photovoltaic cell/.test(materialName)) {
              material.roughness = Math.max(material.roughness, 0.34);
              material.envMapIntensity = 0.68;
            } else if (/solar grid|interconnect/.test(materialName)) {
              material.roughness = Math.min(material.roughness, 0.28);
              material.envMapIntensity = 1.05;
            } else if (/anodised aluminium|precision anodised|titanium|fastener|panel joint/.test(materialName)) {
              material.roughness = Math.min(material.roughness, 0.28);
              material.envMapIntensity = 1.0;
            } else if (/graphite|composite/.test(materialName)) {
              material.envMapIntensity = 0.68;
            } else {
              material.envMapIntensity = 0.82;
            }
          }
        });
        constellation.setSatelliteAsset(satelliteAsset);
      },
      undefined,
      (error) => console.error('[ORBITAL] Failed to load satellite GLB:', error)
    );

    // Raycasting for click/tap selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    function getNormalizedPointer(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function pickSatelliteId(event) {
      getNormalizedPointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(constellation.hitTargets, false);
      return hits.length > 0 ? hits[0].object.userData.satelliteId : null;
    }

    function handlePointerDown(event) {
      focusEnabledRef.current = false;
      downX = event.clientX;
      downY = event.clientY;
    }

    function handlePointerUp(event) {
      const moved = Math.hypot(event.clientX - downX, event.clientY - downY);
      if (moved > 6) return;
      onSelectRef.current?.(pickSatelliteId(event));
    }

    function handlePointerMove(event) {
      if (event.pointerType === 'touch') return;
      const satId = pickSatelliteId(event);
      renderer.domElement.style.cursor = satId ? 'pointer' : 'grab';
    }

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    // Responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Simulation-driven animation loop
    let frameId = 0;
    let lastTimestamp = performance.now();

    function animate(now) {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      if (isPlayingRef.current) {
        simTimeRef.current += dt;
      }

      const simTime = simTimeRef.current;
      const snapshot = getSimulationSnapshot(simTime, simOverridesRef.current);

      earthRoot.rotation.y = simTime * 0.035;
      constellation.applySnapshot(snapshot, camera, partitionedRef.current, presentationRef.current);

      const focusIds = presentationRef.current?.focusIds ?? [];
      if (focusEnabledRef.current && focusIds.length > 0) {
        const target = new THREE.Vector3();
        let targetCount = 0;
        for (const id of focusIds) {
          const body = snapshot.satellites.find((item) => item.id === id)
            ?? snapshot.debris.find((item) => item.id === id);
          if (!body) continue;
          target.add(new THREE.Vector3(body.position.x, body.position.y, body.position.z));
          targetCount += 1;
        }
        if (targetCount > 0) {
          target.multiplyScalar(1 / targetCount);
          controls.target.lerp(target, 1 - Math.exp(-dt * 1.7));
        }
      }

      // Sync React HUD at ~10 Hz
      if (now - lastUiSyncRef.current >= 100) {
        lastUiSyncRef.current = now;
        onSnapshotRef.current?.(snapshot);
      }

      controls.update();

      inversePreviousCameraQuaternion.copy(previousCameraQuaternion).invert();
      cameraDeltaQuaternion.copy(camera.quaternion).multiply(inversePreviousCameraQuaternion);
      const cameraAngle = 2 * Math.acos(
        THREE.MathUtils.clamp(Math.abs(cameraDeltaQuaternion.w), 0, 1)
      );
      requestedCameraMotion.set(0, 0);
      cameraRight.set(1, 0, 0).applyQuaternion(camera.quaternion);
      cameraUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
      if (cameraAngle > 1e-5) {
        cameraMotionAxis.set(
          cameraDeltaQuaternion.x,
          cameraDeltaQuaternion.y,
          cameraDeltaQuaternion.z
        ).normalize();
        requestedCameraMotion.set(
          cameraMotionAxis.dot(cameraUp) * cameraAngle / (4 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)),
          -cameraMotionAxis.dot(cameraRight) * cameraAngle /
            (4 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect)
        );
      }

      const cameraDistance = camera.position.distanceTo(controls.target);
      cameraDeltaPosition.subVectors(camera.position, previousCameraPosition);
      const distanceToScene = Math.max(camera.position.length(), 0.1);
      const tangentHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      requestedCameraMotion.x -= cameraDeltaPosition.dot(cameraRight) /
        (4 * distanceToScene * tangentHalfFov * camera.aspect);
      requestedCameraMotion.y += cameraDeltaPosition.dot(cameraUp) /
        (4 * distanceToScene * tangentHalfFov);
      if (requestedCameraMotion.length() > 0.004) requestedCameraMotion.setLength(0.004);

      const targetZoomMotion = Math.min(
        Math.abs(Math.log(cameraDistance / previousCameraDistance)) * 0.012,
        0.0015
      );
      const targetMotionStrength = Math.min(
        requestedCameraMotion.length() * 18 + targetZoomMotion * 30,
        0.08
      );
      const motionSmoothing = 1 - Math.exp(-dt * (targetMotionStrength > smoothedMotionStrength ? 24 : 7));
      cameraMotion.lerp(requestedCameraMotion, motionSmoothing);
      smoothedMotionStrength += (targetMotionStrength - smoothedMotionStrength) * motionSmoothing;
      const zoomMotion = THREE.MathUtils.damp(
        cinematicPass.uniforms.zoomMotion.value,
        targetZoomMotion,
        targetZoomMotion > cinematicPass.uniforms.zoomMotion.value ? 24 : 7,
        dt
      );
      previousCameraQuaternion.copy(camera.quaternion);
      previousCameraPosition.copy(camera.position);
      previousCameraDistance = cameraDistance;

      cinematicPass.uniforms.cameraMotion.value.copy(cameraMotion);
      cinematicPass.uniforms.zoomMotion.value = zoomMotion;
      cinematicPass.uniforms.motionStrength.value = smoothedMotionStrength;
      composer.render();
    }
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      controls.dispose();
      composer.dispose();
      bloomPass.dispose();
      cinematicPass.dispose();
      outputPass.dispose();
      constellation.dispose();
      scene.environment = null;
      environmentTarget.dispose();
      sunGlowTexture.dispose();
      sunSpriteMaterial.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      disposed = true;
      if (earthAsset) disposeModelResources(earthAsset);
      if (sunAsset) disposeModelResources(sunAsset);
      if (satelliteAsset) disposeModelResources(satelliteAsset);
      if (debrisAsset) disposeModelResources(debrisAsset);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      constellationRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="scene-container"
      aria-label="Interactive three-dimensional view of Earth and its simulated satellites"
    />
  );
}
