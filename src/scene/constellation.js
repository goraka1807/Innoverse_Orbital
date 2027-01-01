import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  DEBRIS_CONFIGS,
  EARTH_RADIUS,
  PLANES,
  SATELLITE_CONFIGS,
  computeOrbitPoint,
} from '../sim/simulation.js';
import { getCommunicationLinks } from '../sim/messageBus.js';

export { EARTH_RADIUS };

const ORBIT_COLOR_DEFAULT = 0x3b5169;
const ORBIT_COLOR_ACTIVE = 0x7cb0e0;
const ORBIT_COLOR_ALERT = 0xd9903d;

const DEBRIS_COLOR_DEFAULT = 0xe33f55;
const DEBRIS_COLOR_ALERT = 0xff6875;

const LINK_COLOR_CONNECTED = 0x456b91;
const LINK_COLOR_GROUP_A = 0x5c94c7;
const LINK_COLOR_GROUP_B = 0xa88255;
const DEBRIS_BASE_SIZE_MULTIPLIER = 4;

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function buildOrbitLine(radius, inclinationDeg, raanDeg, color, opacity) {
  const inclinationRad = THREE.MathUtils.degToRad(inclinationDeg);
  const raanRad = THREE.MathUtils.degToRad(raanDeg);
  const segments = 128;
  const points = [];
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const p = computeOrbitPoint(radius, angle, inclinationRad, raanRad);
    points.push(new THREE.Vector3(p.x, p.y, p.z));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
  });
  return new THREE.LineLoop(geometry, material);
}

function extractGeometryGroup(sourceGeometry, start, count) {
  const sourceIndices = sourceGeometry.index?.array;
  const indices = sourceIndices
    ? sourceIndices.slice(start, start + count)
    : Array.from({ length: count }, (_, index) => start + index);
  const geometry = new THREE.BufferGeometry();

  for (const [name, sourceAttribute] of Object.entries(sourceGeometry.attributes)) {
    const itemSize = sourceAttribute.itemSize;
    const values = new sourceAttribute.array.constructor(indices.length * itemSize);
    for (let index = 0; index < indices.length; index++) {
      for (let component = 0; component < itemSize; component++) {
        values[index * itemSize + component] = sourceAttribute.getComponent(
          indices[index],
          component
        );
      }
    }
    geometry.setAttribute(
      name,
      new THREE.BufferAttribute(values, itemSize, sourceAttribute.normalized)
    );
  }

  return geometry;
}

function buildSatelliteBatches(satelliteRoot, instanceCount) {
  satelliteRoot.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(satelliteRoot);
  if (bounds.isEmpty()) throw new Error('Satellite GLB contains no renderable geometry.');

  const dimensions = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const rootInverse = satelliteRoot.matrixWorld.clone().invert();
  center.applyMatrix4(rootInverse);
  const modelScale = (EARTH_RADIUS * 0.518) / Math.max(dimensions.x, dimensions.y, dimensions.z);
  const materialBuckets = new Map();

  satelliteRoot.traverse((object) => {
    if (!object.isMesh || object.isSkinnedMesh || !object.geometry) return;

    const materials = Array.isArray(object.material) ? object.material : [object.material];
    const geometryGroups = object.geometry.groups.length
      ? object.geometry.groups
      : [{
          start: 0,
          count: object.geometry.index?.count ?? object.geometry.attributes.position.count,
          materialIndex: 0,
        }];
    const relativeMatrix = rootInverse.clone().multiply(object.matrixWorld);

    for (const sourceGroup of geometryGroups) {
      const material = materials[sourceGroup.materialIndex] ?? materials[0];
      if (!material) continue;

      const piece = extractGeometryGroup(object.geometry, sourceGroup.start, sourceGroup.count);
      piece.applyMatrix4(relativeMatrix);
      const attributeSignature = Object.entries(piece.attributes)
        .map(([name, attribute]) =>
          `${name}:${attribute.itemSize}:${attribute.normalized}:${attribute.array.constructor.name}`
        )
        .sort()
        .join('|');
      const key = `${material.uuid}|${attributeSignature}`;
      let bucket = materialBuckets.get(key);
      if (!bucket) {
        bucket = { material, geometries: [] };
        materialBuckets.set(key, bucket);
      }
      bucket.geometries.push(piece);
    }
  });

  const batches = [];
  for (const bucket of materialBuckets.values()) {
    const geometry = mergeGeometries(bucket.geometries, false);
    bucket.geometries.forEach((piece) => piece.dispose());
    if (!geometry) {
      batches.forEach((batch) => batch.geometry.dispose());
      throw new Error('Satellite GLB geometry could not be batched without changing attributes.');
    }

    const instances = new THREE.InstancedMesh(geometry, bucket.material, instanceCount);
    instances.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    instances.castShadow = true;
    instances.receiveShadow = true;
    instances.frustumCulled = false;
    batches.push({ geometry, instances });
  }

  const boundingSphere = bounds.getBoundingSphere(new THREE.Sphere());
  const localTransform = new THREE.Matrix4().compose(
    center.multiplyScalar(-modelScale),
    new THREE.Quaternion(),
    new THREE.Vector3(modelScale, modelScale, modelScale)
  );
  return {
    batches,
    localTransform,
    hitRadius: Math.max(boundingSphere.radius * modelScale, 0.18),
  };
}

export function createConstellation() {
  const group = new THREE.Group();
  const orbitLines = [];
  const debrisLines = [];
  const hitTargets = [];
  const satellites = new Map();
  const satelliteEntries = [];
  let satelliteBatches = [];
  let satelliteLocalTransform = new THREE.Matrix4();
  const debrisMap = new Map();

  // 4x the previous marker radius (0.038), with shared geometry for all debris.
  const debrisGeometry = new THREE.TetrahedronGeometry(0.038 * DEBRIS_BASE_SIZE_MULTIPLIER, 0);
  const hitGeometry = new THREE.SphereGeometry(0.18, 12, 12);
  const hitMaterial = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });

  const ringGeometry = new THREE.RingGeometry(0.095, 0.115, 24);
  const selectionRingMaterial = new THREE.MeshBasicMaterial({
    color: ORBIT_COLOR_ACTIVE,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
  });
  const selectionRing = new THREE.Mesh(ringGeometry, selectionRingMaterial);
  selectionRing.visible = false;
  group.add(selectionRing);

  const peerRing = new THREE.Mesh(ringGeometry, selectionRingMaterial);
  peerRing.scale.setScalar(0.82);
  peerRing.visible = false;
  group.add(peerRing);

  const alertRingMaterial = new THREE.MeshBasicMaterial({
    color: ORBIT_COLOR_ALERT,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
  });
  const satAlertRing = new THREE.Mesh(ringGeometry, alertRingMaterial);
  satAlertRing.visible = false;
  group.add(satAlertRing);

  const debAlertRing = new THREE.Mesh(ringGeometry, alertRingMaterial);
  debAlertRing.scale.setScalar(0.85);
  debAlertRing.visible = false;
  group.add(debAlertRing);

  const focusDebrisMaterial = new THREE.MeshBasicMaterial({
    color: 0x8de8ff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.92,
  });
  const focusDebrisRing = new THREE.Mesh(ringGeometry, focusDebrisMaterial);
  focusDebrisRing.scale.setScalar(0.9);
  focusDebrisRing.visible = false;
  group.add(focusDebrisRing);

  const warningMaterial = new THREE.MeshBasicMaterial({
    color: 0xff334f,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.95,
  });
  const warningRing = new THREE.Mesh(ringGeometry, warningMaterial);
  warningRing.scale.setScalar(0.68);
  warningRing.visible = false;
  group.add(warningRing);
  const warningMarkerGeometry = new THREE.SphereGeometry(0.055, 12, 12);
  const warningMarkerMaterial = new THREE.MeshBasicMaterial({
    color: 0xff334f,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const warningMarker = new THREE.Mesh(warningMarkerGeometry, warningMarkerMaterial);
  warningMarker.visible = false;
  group.add(warningMarker);

  // Build visible satellite plane rings
  PLANES.forEach((plane) => {
    const line = buildOrbitLine(
      plane.radius,
      plane.inclinationDeg,
      plane.raanDeg,
      ORBIT_COLOR_DEFAULT,
      0.6
    );
    group.add(line);
    orbitLines.push(line);
  });

  // Build faint debris orbit rings
  DEBRIS_CONFIGS.forEach((cfg) => {
    const line = buildOrbitLine(
      cfg.radius,
      cfg.inclinationDeg,
      cfg.raanDeg,
      DEBRIS_COLOR_DEFAULT,
      0.16
    );
    group.add(line);
    debrisLines.push({ id: cfg.id, line });
  });

  // Keep independent simulation anchors and invisible hit targets for picking.
  SATELLITE_CONFIGS.forEach((cfg, slot) => {
    const anchor = new THREE.Group();
    const hitMesh = new THREE.Mesh(hitGeometry, hitMaterial);
    hitMesh.userData.satelliteId = cfg.id;
    anchor.add(hitMesh);

    group.add(anchor);
    hitTargets.push(hitMesh);
    const entry = { config: cfg, anchor, hitMesh, slot };
    satellites.set(cfg.id, entry);
    satelliteEntries.push(entry);
  });

  // Build 6 synthetic debris markers
  // Shuffle a deliberate small-to-large size profile deterministically so
  // fragments vary by object but remain identical after resets/rebuilds.
  const debrisSizeFactors = [1.0, 1.08, 1.18, 1.35, 1.58, 1.85];
  const randomDebris = createSeededRandom(0x0b17de81);
  for (let index = debrisSizeFactors.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(randomDebris() * (index + 1));
    [debrisSizeFactors[index], debrisSizeFactors[swapIndex]] =
      [debrisSizeFactors[swapIndex], debrisSizeFactors[index]];
  }

  DEBRIS_CONFIGS.forEach((cfg) => {
    const material = new THREE.MeshStandardMaterial({
      color: DEBRIS_COLOR_DEFAULT,
      roughness: 0.55,
      metalness: 0.25,
      emissive: 0x520712,
      emissiveIntensity: 0.42,
    });
    const marker = new THREE.Mesh(debrisGeometry, material);
    group.add(marker);
    const sizeFactor = debrisSizeFactors[debrisMap.size];
    debrisMap.set(cfg.id, {
      marker,
      material,
      baseScale: sizeFactor,
    });
  });

  // Dynamic communication link segments (connected vs Group A / Group B partition)
  const satIds = SATELLITE_CONFIGS.map((c) => c.id);
  const maxLinks = 24;
  const linkPositions = new Float32Array(maxLinks * 6);
  const linkColors = new Float32Array(maxLinks * 6);
  const linkGeometry = new THREE.BufferGeometry();
  linkGeometry.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3));
  linkGeometry.setAttribute('color', new THREE.BufferAttribute(linkColors, 3));
  const linkMaterial = new THREE.LineDashedMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.48,
    dashSize: 0.055,
    gapSize: 0.045,
  });
  const dashedLinkMaterial = new THREE.LineDashedMaterial({
    color: 0x9beaff,
    transparent: true,
    opacity: 0.82,
    dashSize: 0.07,
    gapSize: 0.045,
    depthWrite: false,
  });
  const linkLines = new THREE.LineSegments(linkGeometry, linkMaterial);
  group.add(linkLines);
  const highlightPositions = new Float32Array(maxLinks * 6);
  const highlightGeometry = new THREE.BufferGeometry();
  highlightGeometry.setAttribute('position', new THREE.BufferAttribute(highlightPositions, 3));
  const highlightLines = new THREE.LineSegments(highlightGeometry, dashedLinkMaterial);
  highlightLines.renderOrder = 2;
  group.add(highlightLines);

  const tmpColor = new THREE.Color();
  const orbitalVelocity = new THREE.Vector3();
  const localForward = new THREE.Vector3(0, 0, 1);
  const rollAxis = new THREE.Vector3(0, 0, 1);
  const rollQuaternion = new THREE.Quaternion();
  const instanceTransform = new THREE.Matrix4();

  let activeId = null;

  function setSatelliteAsset(satelliteRoot) {
    try {
      const asset = buildSatelliteBatches(satelliteRoot, satelliteEntries.length);
      satelliteBatches = asset.batches;
      satelliteLocalTransform = asset.localTransform;
      satelliteEntries.forEach((entry) => {
        entry.hitMesh.scale.setScalar(asset.hitRadius / 0.18);
      });
      satelliteBatches.forEach(({ instances }) => group.add(instances));
    } catch (error) {
      console.error('[ORBITAL] Could not instance satellite GLB:', error);
    }
  }

  function setSelected(id) {
    activeId = id;
    selectionRing.visible = activeId !== null;
  }

  function applySnapshot(snapshot, camera, partitioned = false, presentation = {}) {
    let activePlaneIndex = -1;
    let firstAlertSat = null;
    let firstAlertDeb = null;
    let highlightedPeer = null;

    for (const satState of snapshot.satellites) {
      const entry = satellites.get(satState.id);
      if (!entry) continue;
      const isSelected = satState.id === activeId;
      const isAlert = satState.status === 'Alert';
      if (isSelected) activePlaneIndex = satState.planeIndex;
      if (isAlert && !firstAlertSat) firstAlertSat = satState;

      entry.anchor.position.set(satState.position.x, satState.position.y, satState.position.z);
      orbitalVelocity.set(satState.velocity.x, satState.velocity.y, satState.velocity.z);
      if (orbitalVelocity.lengthSq() > 0) {
        entry.anchor.quaternion.setFromUnitVectors(localForward, orbitalVelocity.normalize());
      }
      rollQuaternion.setFromAxisAngle(
        rollAxis,
        snapshot.simTime * 0.12 + entry.config.initialPhase
      );
      entry.anchor.quaternion.multiply(rollQuaternion);
      entry.anchor.updateMatrixWorld(true);

      if (isSelected) {
        selectionRing.position.copy(entry.anchor.position);
        selectionRing.quaternion.copy(camera.quaternion);
      }
      if (!highlightedPeer && presentation.highlightSatelliteIds?.includes(satState.id) && !isSelected) {
        highlightedPeer = entry.anchor;
      }
    }

    satelliteBatches.forEach(({ instances }) => {
      satelliteEntries.forEach((entry) => {
        instances.setMatrixAt(
          entry.slot,
          instanceTransform.multiplyMatrices(entry.anchor.matrixWorld, satelliteLocalTransform)
        );
      });
      instances.instanceMatrix.needsUpdate = true;
    });

    peerRing.visible = Boolean(highlightedPeer);
    if (highlightedPeer) {
      peerRing.position.copy(highlightedPeer.position);
      peerRing.quaternion.copy(camera.quaternion);
      peerRing.material.opacity = 0.68 + Math.sin(snapshot.simTime * 3.2) * 0.18;
    }

    orbitLines.forEach((line, idx) => {
      const isHighlighted = idx === activePlaneIndex;
      line.material.color.setHex(isHighlighted ? ORBIT_COLOR_ACTIVE : ORBIT_COLOR_DEFAULT);
      line.material.opacity = isHighlighted ? 0.92 : activePlaneIndex === -1 ? 0.6 : 0.35;
    });

    for (const debState of snapshot.debris) {
      const entry = debrisMap.get(debState.id);
      if (!entry) continue;
      if (debState.threatened && !firstAlertDeb) firstAlertDeb = debState;

      entry.marker.position.set(debState.position.x, debState.position.y, debState.position.z);
      entry.marker.rotation.x = snapshot.simTime * 0.65;
      entry.marker.rotation.y = snapshot.simTime * 0.45;
      entry.marker.scale.setScalar(entry.baseScale * (debState.threatened ? 1.45 : 1));
      entry.material.color.setHex(debState.threatened ? DEBRIS_COLOR_ALERT : DEBRIS_COLOR_DEFAULT);
    }

    debrisLines.forEach(({ id, line }) => {
      const debState = snapshot.debris.find((d) => d.id === id);
      const isThreatened = Boolean(debState?.threatened);
      line.material.color.setHex(isThreatened ? ORBIT_COLOR_ALERT : DEBRIS_COLOR_DEFAULT);
      line.material.opacity = isThreatened ? 0.55 : 0.14;
    });

    const displayedAlertSat = firstAlertSat ?? (presentation.showThreatCue
      ? snapshot.satellites.find((satellite) => satellite.id === presentation.threatSatelliteId)
      : null);
    if (displayedAlertSat) {
      satAlertRing.visible = true;
      satAlertRing.position.set(
        displayedAlertSat.position.x,
        displayedAlertSat.position.y,
        displayedAlertSat.position.z
      );
      satAlertRing.quaternion.copy(camera.quaternion);
    } else {
      satAlertRing.visible = false;
    }

    if (firstAlertDeb) {
      debAlertRing.visible = true;
      debAlertRing.position.set(
        firstAlertDeb.position.x,
        firstAlertDeb.position.y,
        firstAlertDeb.position.z
      );
      debAlertRing.quaternion.copy(camera.quaternion);
    } else {
      debAlertRing.visible = false;
    }

    const focusedDebrisId = presentation.focusIds?.find((id) => id.startsWith('DEB-'));
    const focusedDebris = focusedDebrisId ? snapshot.debris.find((item) => item.id === focusedDebrisId) : null;
    focusDebrisRing.visible = Boolean(focusedDebris);
    if (focusedDebris) {
      focusDebrisRing.position.set(
        focusedDebris.position.x,
        focusedDebris.position.y,
        focusedDebris.position.z
      );
      focusDebrisRing.quaternion.copy(camera.quaternion);
    }

    const warningSatellite = presentation.warningSatelliteId
      ? snapshot.satellites.find((item) => item.id === presentation.warningSatelliteId)
      : null;
    warningRing.visible = Boolean(warningSatellite);
    warningMarker.visible = Boolean(warningSatellite);
    if (warningSatellite) {
      warningRing.position.set(
        warningSatellite.position.x,
        warningSatellite.position.y,
        warningSatellite.position.z
      );
      warningRing.quaternion.copy(camera.quaternion);
      const pulse = 0.9 + Math.sin(snapshot.simTime * 7) * 0.08;
      warningRing.scale.setScalar(0.68 * pulse);
      warningMarker.position.set(
        warningSatellite.position.x,
        warningSatellite.position.y + 0.22,
        warningSatellite.position.z
      );
      warningMarker.material.opacity = 0.68 + Math.sin(snapshot.simTime * 7) * 0.25;
    }

    // Update visible communication links
    const links = getCommunicationLinks(satIds, partitioned);
    const posAttr = linkGeometry.getAttribute('position');
    const colAttr = linkGeometry.getAttribute('color');
    const activePositions = highlightGeometry.getAttribute('position');
    const highlightedPairs = new Set((presentation.highlightLinks ?? []).map((pair) => pair.slice().sort().join('|')));
    let highlightedCount = 0;
    const count = Math.min(links.length, maxLinks);
    for (let i = 0; i < count; i++) {
      const link = links[i];
      const a = satellites.get(link.from);
      const b = satellites.get(link.to);
      if (!a || !b) continue;
      posAttr.setXYZ(i * 2, a.anchor.position.x, a.anchor.position.y, a.anchor.position.z);
      posAttr.setXYZ(i * 2 + 1, b.anchor.position.x, b.anchor.position.y, b.anchor.position.z);

      const hex = !partitioned
        ? LINK_COLOR_CONNECTED
        : link.group === 'A'
          ? LINK_COLOR_GROUP_A
          : LINK_COLOR_GROUP_B;
      tmpColor.setHex(hex);
      colAttr.setXYZ(i * 2, tmpColor.r, tmpColor.g, tmpColor.b);
      colAttr.setXYZ(i * 2 + 1, tmpColor.r, tmpColor.g, tmpColor.b);

      if (highlightedPairs.has([link.from, link.to].sort().join('|'))) {
        const start = highlightedCount * 2;
        activePositions.setXYZ(start, a.anchor.position.x, a.anchor.position.y, a.anchor.position.z);
        activePositions.setXYZ(start + 1, b.anchor.position.x, b.anchor.position.y, b.anchor.position.z);
        highlightedCount += 1;
      }
    }
    linkGeometry.setDrawRange(0, count * 2);
    highlightGeometry.setDrawRange(0, highlightedCount * 2);
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    activePositions.needsUpdate = true;
    linkLines.computeLineDistances();
    highlightLines.computeLineDistances();
    dashedLinkMaterial.opacity = 0.66 + Math.sin(snapshot.simTime * 4.5) * 0.16;
  }

  function dispose() {
    debrisGeometry.dispose();
    hitGeometry.dispose();
    hitMaterial.dispose();
    ringGeometry.dispose();
    selectionRingMaterial.dispose();
    alertRingMaterial.dispose();
    focusDebrisMaterial.dispose();
    warningMaterial.dispose();
    warningMarkerGeometry.dispose();
    warningMarkerMaterial.dispose();
    linkGeometry.dispose();
    linkMaterial.dispose();
    highlightGeometry.dispose();
    dashedLinkMaterial.dispose();
    satelliteBatches.forEach(({ geometry, instances }) => {
      group.remove(instances);
      geometry.dispose();
    });
    orbitLines.forEach((line) => {
      line.geometry.dispose();
      line.material.dispose();
    });
    debrisLines.forEach(({ line }) => {
      line.geometry.dispose();
      line.material.dispose();
    });
    debrisMap.forEach((entry) => entry.material.dispose());
  }

  return { group, hitTargets, setSelected, setSatelliteAsset, applySnapshot, dispose };
}
