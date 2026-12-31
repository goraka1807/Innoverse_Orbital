import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { createConstellation, EARTH_RADIUS } from '../scene/constellation.js';
import { getSimulationSnapshot } from '../sim/simulation.js';

const EARTH_ASSET_URL = new URL('../../assests/blender/glb/orbital_earth_final.glb', import.meta.url).href;
const SATELLITE_ASSET_URL = new URL('../../assests/blender/glb/satellite.glb', import.meta.url).href;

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

export default function OrbitalScene({
  selectedId,
  isPlaying,
  resetToken,
  simOverrides,
  partitioned,
  onSelect,
  onSnapshot,
}) {
  const containerRef = useRef(null);
  const constellationRef = useRef(null);
  const isPlayingRef = useRef(isPlaying);
  const simOverridesRef = useRef(simOverrides);
  const partitionedRef = useRef(Boolean(partitioned));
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
    composer.addPass(new OutputPass());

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
          object.castShadow = object.name === 'ORBITAL_EARTH_Earth';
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
              material.roughness = 0.74;
              material.envMapIntensity = 0.16;
              if (!material.map) return;
              material.color.multiplyScalar(1.06);
              material.map.colorSpace = THREE.SRGBColorSpace;
              material.map.needsUpdate = true;
            });
          } else if (object.name === 'ORBITAL_EARTH_Clouds') {
            object.renderOrder = 1;
            materials.forEach((material) => {
              material.transparent = true;
              material.opacity = 0.16;
              material.depthWrite = false;
              material.needsUpdate = true;
            });
          } else if (object.name === 'ORBITAL_EARTH_Atmosphere') {
            object.renderOrder = 2;
            materials.forEach((material) => {
              material.emissiveIntensity = 1.15;
              material.transparent = true;
              material.opacity = 0.1;
              material.depthWrite = false;
              material.needsUpdate = true;
            });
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

    // Constellation + debris driven by pure JS simulation
    const constellation = createConstellation();
    constellationRef.current = constellation;
    scene.add(constellation.group);
    let satelliteAsset = null;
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
      constellation.applySnapshot(snapshot, camera, partitionedRef.current);

      // Sync React HUD at ~10 Hz
      if (now - lastUiSyncRef.current >= 100) {
        lastUiSyncRef.current = now;
        onSnapshotRef.current?.(snapshot);
      }

      controls.update();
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
      constellation.dispose();
      scene.environment = null;
      environmentTarget.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      disposed = true;
      if (earthAsset) disposeModelResources(earthAsset);
      if (satelliteAsset) disposeModelResources(satelliteAsset);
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
      aria-label="Interactive 3D Earth and simulated satellite constellation"
    />
  );
}
