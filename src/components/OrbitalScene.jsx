import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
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
    camera.position.set(isPortrait ? 5.8 : 4.6, isPortrait ? 3.3 : 2.7, isPortrait ? 6.4 : 5.0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.rotateSpeed = 0.6;
    controls.zoomSpeed = 0.85;
    controls.minDistance = 2.6;
    controls.maxDistance = 12;

    // Restrained mission-control lighting
    const ambient = new THREE.AmbientLight(0x8fa4be, 1.02);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf0f4f8, 2.1);
    keyLight.position.set(6, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5f7f9e, 0.65);
    rimLight.position.set(-5, -2, -5);
    scene.add(rimLight);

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

          const materials = Array.isArray(object.material)
            ? object.material
            : object.material
              ? [object.material]
              : [];

          if (object.name === 'ORBITAL_EARTH_Earth') {
            object.renderOrder = 0;
            materials.forEach((material) => {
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
      renderer.render(scene, camera);
    }
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      controls.dispose();
      constellation.dispose();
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
