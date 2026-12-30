import * as THREE from 'three';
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

const SAT_COLOR_DEFAULT = 0xd3dde8;
const SAT_COLOR_ACTIVE = 0xffffff;
const SAT_COLOR_ALERT = 0xd9903d;

const DEBRIS_COLOR_DEFAULT = 0x8a95a3;
const DEBRIS_COLOR_ALERT = 0xe09640;

const LINK_COLOR_CONNECTED = 0x456b91;
const LINK_COLOR_GROUP_A = 0x5c94c7;
const LINK_COLOR_GROUP_B = 0xa88255;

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

export function createConstellation() {
  const group = new THREE.Group();
  const orbitLines = [];
  const debrisLines = [];
  const hitTargets = [];
  const satellites = new Map();
  const debrisMap = new Map();

  const bodyGeometry = new THREE.OctahedronGeometry(0.052, 0);
  const debrisGeometry = new THREE.TetrahedronGeometry(0.038, 0);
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

  // Build 12 satellite markers + generous invisible hit spheres
  SATELLITE_CONFIGS.forEach((cfg) => {
    const anchor = new THREE.Group();
    const material = new THREE.MeshStandardMaterial({
      color: SAT_COLOR_DEFAULT,
      roughness: 0.35,
      metalness: 0.45,
    });
    const marker = new THREE.Mesh(bodyGeometry, material);
    anchor.add(marker);

    const hitMesh = new THREE.Mesh(hitGeometry, hitMaterial);
    hitMesh.userData.satelliteId = cfg.id;
    anchor.add(hitMesh);

    group.add(anchor);
    hitTargets.push(hitMesh);
    satellites.set(cfg.id, { config: cfg, anchor, marker, material });
  });

  // Build 6 synthetic debris markers
  DEBRIS_CONFIGS.forEach((cfg) => {
    const material = new THREE.MeshStandardMaterial({
      color: DEBRIS_COLOR_DEFAULT,
      roughness: 0.55,
      metalness: 0.25,
    });
    const marker = new THREE.Mesh(debrisGeometry, material);
    group.add(marker);
    debrisMap.set(cfg.id, { marker, material });
  });

  // Dynamic communication link segments (connected vs Group A / Group B partition)
  const satIds = SATELLITE_CONFIGS.map((c) => c.id);
  const maxLinks = 24;
  const linkPositions = new Float32Array(maxLinks * 6);
  const linkColors = new Float32Array(maxLinks * 6);
  const linkGeometry = new THREE.BufferGeometry();
  linkGeometry.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3));
  linkGeometry.setAttribute('color', new THREE.BufferAttribute(linkColors, 3));
  const linkMaterial = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.38,
  });
  const linkLines = new THREE.LineSegments(linkGeometry, linkMaterial);
  group.add(linkLines);

  const tmpColor = new THREE.Color();

  let activeId = null;

  function setSelected(id) {
    activeId = id;
    selectionRing.visible = activeId !== null;
  }

  function applySnapshot(snapshot, camera, partitioned = false) {
    let activePlaneIndex = -1;
    let firstAlertSat = null;
    let firstAlertDeb = null;

    for (const satState of snapshot.satellites) {
      const entry = satellites.get(satState.id);
      if (!entry) continue;
      const isSelected = satState.id === activeId;
      const isAlert = satState.status === 'Alert';
      if (isSelected) activePlaneIndex = satState.planeIndex;
      if (isAlert && !firstAlertSat) firstAlertSat = satState;

      entry.anchor.position.set(satState.position.x, satState.position.y, satState.position.z);
      entry.marker.rotation.y = snapshot.simTime * 0.4;
      entry.marker.scale.setScalar(isSelected ? 1.45 : isAlert ? 1.25 : 1);

      if (isSelected) {
        entry.material.color.setHex(SAT_COLOR_ACTIVE);
        selectionRing.position.copy(entry.anchor.position);
        selectionRing.quaternion.copy(camera.quaternion);
      } else if (isAlert) {
        entry.material.color.setHex(SAT_COLOR_ALERT);
      } else {
        entry.material.color.setHex(SAT_COLOR_DEFAULT);
      }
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
      entry.marker.scale.setScalar(debState.threatened ? 1.45 : 1);
      entry.material.color.setHex(debState.threatened ? DEBRIS_COLOR_ALERT : DEBRIS_COLOR_DEFAULT);
    }

    debrisLines.forEach(({ id, line }) => {
      const debState = snapshot.debris.find((d) => d.id === id);
      const isThreatened = Boolean(debState?.threatened);
      line.material.color.setHex(isThreatened ? ORBIT_COLOR_ALERT : DEBRIS_COLOR_DEFAULT);
      line.material.opacity = isThreatened ? 0.55 : 0.14;
    });

    if (firstAlertSat) {
      satAlertRing.visible = true;
      satAlertRing.position.set(
        firstAlertSat.position.x,
        firstAlertSat.position.y,
        firstAlertSat.position.z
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

    // Update visible communication links
    const links = getCommunicationLinks(satIds, partitioned);
    const posAttr = linkGeometry.getAttribute('position');
    const colAttr = linkGeometry.getAttribute('color');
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
    }
    linkGeometry.setDrawRange(0, count * 2);
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  function dispose() {
    bodyGeometry.dispose();
    debrisGeometry.dispose();
    hitGeometry.dispose();
    hitMaterial.dispose();
    ringGeometry.dispose();
    selectionRingMaterial.dispose();
    alertRingMaterial.dispose();
    linkGeometry.dispose();
    linkMaterial.dispose();
    orbitLines.forEach((line) => {
      line.geometry.dispose();
      line.material.dispose();
    });
    debrisLines.forEach(({ line }) => {
      line.geometry.dispose();
      line.material.dispose();
    });
    satellites.forEach((entry) => entry.material.dispose());
    debrisMap.forEach((entry) => entry.material.dispose());
  }

  return { group, hitTargets, setSelected, applySnapshot, dispose };
}
