// Pure JS deterministic avoidance-manoeuvre safety validator (no React, Three.js, or LLM).
// All manoeuvres are simplified, simulated changes to circular orbits.
// Agents cannot override validator verdicts.

import {
  DEBRIS_CONFIGS,
  EARTH_RADIUS,
  LOOK_AHEAD_SECONDS,
  LOOK_AHEAD_STEP_SECONDS,
  THREAT_DISTANCE_THRESHOLD,
  applyOrbitOverride,
  distanceBetween,
  getBodyKinematics,
  getEffectiveSatelliteConfigs,
} from './simulation.js';

export const MIN_FUEL_RESERVE = 20;
export const MIN_ORBIT_RADIUS = EARTH_RADIUS + 0.25;
export const PARTITION_MARGIN_PER_SECOND = 0.001;
export const MAX_PEER_DATA_AGE_SECONDS = 60;

// Candidate simplified avoidance manoeuvres (relative changes to a circular orbit).
// Verdicts are computed dynamically by validateManoeuvre; none are hardcoded.
export function proposeAvoidanceManoeuvres(satelliteId) {
  return [
    {
      id: 'MN-01',
      satelliteId,
      label: 'Altitude raise (+0.12 u)',
      delta: { radiusDelta: 0.12 },
      fuelCost: 6,
    },
    {
      id: 'MN-02',
      satelliteId,
      label: 'Altitude lower (-0.28 u)',
      delta: { radiusDelta: -0.28 },
      fuelCost: 10,
    },
    {
      id: 'MN-03',
      satelliteId,
      label: 'Altitude raise (+0.34 u)',
      delta: { radiusDelta: 0.34 },
      fuelCost: 14,
    },
    {
      id: 'MN-04',
      satelliteId,
      label: 'Altitude lower (-0.40 u)',
      delta: { radiusDelta: -0.4 },
      fuelCost: 12,
    },
  ];
}

function getPeerEntry(peerKnowledge, satId) {
  if (!peerKnowledge) return null;
  return peerKnowledge instanceof Map ? peerKnowledge.get(satId) : peerKnowledge[satId];
}

function getPeerOrbitConfig(fallbackCfg, peerEntry) {
  const st = peerEntry?.state;
  if (
    st &&
    typeof st.radius === 'number' &&
    typeof st.inclinationDeg === 'number' &&
    typeof st.raanDeg === 'number' &&
    typeof st.speed === 'number' &&
    typeof st.initialPhase === 'number'
  ) {
    return {
      ...fallbackCfg,
      radius: st.radius,
      inclinationDeg: st.inclinationDeg,
      raanDeg: st.raanDeg,
      speed: st.speed,
      initialPhase: st.initialPhase,
    };
  }
  return fallbackCfg;
}

export function validateManoeuvre(satelliteId, manoeuvre, simTime, options = {}) {
  const baseThreshold = options.threshold ?? THREAT_DISTANCE_THRESHOLD;
  const partitioned = Boolean(options.partitioned);
  const lookAheadSeconds = options.lookAheadSeconds ?? LOOK_AHEAD_SECONDS;
  const stepSeconds = options.stepSeconds ?? LOOK_AHEAD_STEP_SECONDS;
  const minFuelReserve = options.minFuelReserve ?? MIN_FUEL_RESERVE;
  const minOrbitRadius = options.minOrbitRadius ?? MIN_ORBIT_RADIUS;
  const maxPeerDataAge = options.maxPeerDataAge ?? MAX_PEER_DATA_AGE_SECONDS;
  const marginPerSecond = options.marginPerSecond ?? PARTITION_MARGIN_PER_SECOND;
  const peerKnowledge = options.peerKnowledge ?? null;

  const satelliteConfigs = getEffectiveSatelliteConfigs(options.orbitOverrides);
  const baseSat = satelliteConfigs.find((s) => s.id === satelliteId);
  if (!baseSat) {
    return {
      approved: false,
      manoeuvreId: manoeuvre.id,
      reason: `Unknown satellite ${satelliteId}`,
      minDistance: 0,
      closestObjectId: null,
      fuelAfter: 0,
    };
  }

  // During a partition, predict unreachable peers from last-known orbit params
  // and grow the required clearance margin with peer data age up to maxPeerDataAge.
  let maxObservedAge = 0;
  const effectivePeerConfigs = new Map();

  if (partitioned && peerKnowledge) {
    for (const sat of satelliteConfigs) {
      if (sat.id === satelliteId) continue;
      const entry = getPeerEntry(peerKnowledge, sat.id);
      if (!entry) {
        return {
          approved: false,
          manoeuvreId: manoeuvre.id,
          reason: `Rejected: missing peer data for ${sat.id} during partition`,
          minDistance: null,
          closestObjectId: sat.id,
          fuelAfter: null,
          stale: true,
        };
      }
      const age = Math.max(0, simTime - entry.timestamp);
      if (age > maxPeerDataAge) {
        return {
          approved: false,
          manoeuvreId: manoeuvre.id,
          reason: `Rejected: stale peer data for ${sat.id} (age ${age.toFixed(1)}s > ${maxPeerDataAge.toFixed(1)}s limit)`,
          minDistance: null,
          closestObjectId: sat.id,
          fuelAfter: null,
          stale: true,
        };
      }
      if (age > maxObservedAge) maxObservedAge = age;
      effectivePeerConfigs.set(sat.id, getPeerOrbitConfig(sat, entry));
    }
  }

  const ageMargin = partitioned ? maxObservedAge * marginPerSecond : 0;
  const threshold = baseThreshold + ageMargin;

  const currentFuel =
    typeof options.currentFuel === 'number' ? options.currentFuel : baseSat.baseFuel;
  const fuelAfter = Math.round(currentFuel - manoeuvre.fuelCost);

  if (fuelAfter < minFuelReserve) {
    return {
      approved: false,
      manoeuvreId: manoeuvre.id,
      reason: `Rejected: fuel after burn ${fuelAfter}% < ${minFuelReserve}% reserve`,
      minDistance: null,
      closestObjectId: null,
      fuelAfter,
    };
  }

  const candidateCfg = applyOrbitOverride(baseSat, manoeuvre.delta);
  if (candidateCfg.radius < minOrbitRadius) {
    return {
      approved: false,
      manoeuvreId: manoeuvre.id,
      reason: `Rejected: orbit radius ${candidateCfg.radius.toFixed(2)} u < ${minOrbitRadius.toFixed(2)} u floor`,
      minDistance: null,
      closestObjectId: null,
      fuelAfter,
    };
  }

  // Check predicted minimum distance over the look-ahead window against ALL debris & ALL other satellites.
  let minDistance = Infinity;
  let closestObjectId = null;
  let tcaOffset = 0;

  for (let dt = 0; dt <= lookAheadSeconds + 1e-9; dt += stepSeconds) {
    const sampleTime = simTime + dt;
    const candidatePos = getBodyKinematics(candidateCfg, sampleTime).position;

    for (const deb of DEBRIS_CONFIGS) {
      const dist = distanceBetween(candidatePos, getBodyKinematics(deb, sampleTime).position);
      if (dist < minDistance) {
        minDistance = dist;
        closestObjectId = deb.id;
        tcaOffset = dt;
      }
    }

    for (const sat of satelliteConfigs) {
      if (sat.id === satelliteId) continue;
      const peerCfg = effectivePeerConfigs.get(sat.id) ?? sat;
      const dist = distanceBetween(candidatePos, getBodyKinematics(peerCfg, sampleTime).position);
      if (dist < minDistance) {
        minDistance = dist;
        closestObjectId = sat.id;
        tcaOffset = dt;
      }
    }
  }

  const marginNote =
    partitioned && ageMargin > 0
      ? ` (incl. +${ageMargin.toFixed(3)} u margin for ${maxObservedAge.toFixed(1)}s data age)`
      : '';

  if (minDistance <= threshold) {
    return {
      approved: false,
      manoeuvreId: manoeuvre.id,
      reason: `Rejected: ${minDistance.toFixed(3)} u ≤ ${threshold.toFixed(3)} u${marginNote} vs ${closestObjectId} at T+${(simTime + tcaOffset).toFixed(1)}s`,
      minDistance,
      closestObjectId,
      tcaOffset,
      fuelAfter,
      threshold,
      ageMargin,
    };
  }

  return {
    approved: true,
    manoeuvreId: manoeuvre.id,
    reason: `Approved: min ${minDistance.toFixed(3)} u > ${threshold.toFixed(3)} u${marginNote} vs ${closestObjectId}; fuel after ${fuelAfter}% ≥ ${minFuelReserve}%`,
    minDistance,
    closestObjectId,
    tcaOffset,
    fuelAfter,
    threshold,
    ageMargin,
  };
}
