// Pure JS deterministic circular-orbit simulation (no React or Three.js).
// All values and alerts are simulated data using illustrative scene units.

export const EARTH_RADIUS = 1.5;
export const THREAT_DISTANCE_THRESHOLD = 0.25;
export const LOOK_AHEAD_SECONDS = 30;
export const LOOK_AHEAD_STEP_SECONDS = 0.25;
export const SCRIPTED_TCA_SECONDS = 18;
export const SCRIPTED_MISS_DISTANCE = 0.08;

const DEG_TO_RAD = Math.PI / 180;

export const PLANES = [
  { name: 'Plane A', inclinationDeg: 52, raanDeg: 0, radius: 2.15, speed: 0.16 },
  { name: 'Plane B', inclinationDeg: 52, raanDeg: 120, radius: 2.28, speed: 0.145 },
  { name: 'Plane C', inclinationDeg: 80, raanDeg: 240, radius: 2.41, speed: 0.13 },
];

const MISSIONS = [
  'Relay',
  'Earth Obs',
  'Nav Sync',
  'Comms',
  'Earth Obs',
  'Relay',
  'Comms',
  'Nav Sync',
  'Weather',
  'Relay',
  'Earth Obs',
  'Comms',
];

// SAT-03 starts with high resources; SAT-05 starts low so it rejects bids by the rules.
const INITIAL_FUEL = [90, 86, 96, 84, 28, 86, 79, 88, 85, 89, 82, 87];
const INITIAL_BATTERY = [84, 88, 94, 82, 26, 80, 76, 85, 82, 86, 83, 79];

export const SATELLITE_CONFIGS = PLANES.flatMap((plane, planeIndex) =>
  Array.from({ length: 4 }, (_, slotIndex) => {
    const number = planeIndex * 4 + slotIndex + 1;
    const id = `SAT-${String(number).padStart(2, '0')}`;
    const initialPhase = (slotIndex / 4) * Math.PI * 2 + planeIndex * 0.45;
    return {
      id,
      kind: 'satellite',
      planeIndex,
      planeName: plane.name,
      inclinationDeg: plane.inclinationDeg,
      raanDeg: plane.raanDeg,
      radius: plane.radius,
      speed: plane.speed,
      initialPhase,
      mission: MISSIONS[number - 1],
      baseFuel: INITIAL_FUEL[number - 1],
      baseBattery: INITIAL_BATTERY[number - 1],
    };
  })
);

export function computeOrbitPoint(radius, angle, inclinationRad, raanRad) {
  // Circle in XZ plane, tilted by inclination around X, rotated by RAAN around Y.
  const x0 = radius * Math.cos(angle);
  const z0 = radius * Math.sin(angle);

  const y1 = -z0 * Math.sin(inclinationRad);
  const z1 = z0 * Math.cos(inclinationRad);

  const cosR = Math.cos(raanRad);
  const sinR = Math.sin(raanRad);
  return {
    x: x0 * cosR + z1 * sinR,
    y: y1,
    z: -x0 * sinR + z1 * cosR,
  };
}

export function computeOrbitVelocity(radius, angle, angularSpeed, inclinationRad, raanRad) {
  // Analytical time derivative of computeOrbitPoint for circular motion.
  const dx0 = -radius * Math.sin(angle) * angularSpeed;
  const dz0 = radius * Math.cos(angle) * angularSpeed;

  const dy1 = -dz0 * Math.sin(inclinationRad);
  const dz1 = dz0 * Math.cos(inclinationRad);

  const cosR = Math.cos(raanRad);
  const sinR = Math.sin(raanRad);
  return {
    x: dx0 * cosR + dz1 * sinR,
    y: dy1,
    z: -dx0 * sinR + dz1 * cosR,
  };
}

function buildScriptedDebrisConfig() {
  const targetSat = SATELLITE_CONFIGS.find((sat) => sat.id === 'SAT-07');
  const satAngleAtTca = targetSat.initialPhase + targetSat.speed * SCRIPTED_TCA_SECONDS;
  const satPosAtTca = computeOrbitPoint(
    targetSat.radius,
    satAngleAtTca,
    targetSat.inclinationDeg * DEG_TO_RAD,
    targetSat.raanDeg * DEG_TO_RAD
  );

  const invLen = 1 / Math.hypot(satPosAtTca.x, satPosAtTca.y, satPosAtTca.z);
  const ux = satPosAtTca.x * invLen;
  const uy = satPosAtTca.y * invLen;
  const uz = satPosAtTca.z * invLen;

  const inclinationDeg = 88;
  const inclinationRad = inclinationDeg * DEG_TO_RAD;
  const angleAtTca = Math.asin(-uy / Math.sin(inclinationRad));

  const x0 = Math.cos(angleAtTca);
  const z1 = Math.sin(angleAtTca) * Math.cos(inclinationRad);
  const raanRad = Math.atan2(ux * z1 - uz * x0, ux * x0 + uz * z1);
  const raanDeg = raanRad / DEG_TO_RAD;

  const speed = -0.24;
  const initialPhase = angleAtTca - speed * SCRIPTED_TCA_SECONDS;

  return {
    id: 'DEB-01',
    kind: 'debris',
    inclinationDeg,
    raanDeg,
    radius: targetSat.radius + SCRIPTED_MISS_DISTANCE,
    speed,
    initialPhase,
    scriptedTarget: 'SAT-07',
  };
}

// 6 synthetic debris objects. DEB-01 is scripted to pass close to SAT-07 at t = 18s.
// The remaining 5 occupy higher/distinct shells well clear of the constellation.
export const DEBRIS_CONFIGS = [
  buildScriptedDebrisConfig(),
  { id: 'DEB-02', kind: 'debris', inclinationDeg: 38, raanDeg: 45, radius: 2.85, speed: -0.12, initialPhase: 0.4 },
  { id: 'DEB-03', kind: 'debris', inclinationDeg: 66, raanDeg: 165, radius: 2.98, speed: 0.11, initialPhase: 1.9 },
  { id: 'DEB-04', kind: 'debris', inclinationDeg: 28, raanDeg: 280, radius: 3.12, speed: -0.1, initialPhase: 3.1 },
  { id: 'DEB-05', kind: 'debris', inclinationDeg: 86, raanDeg: 95, radius: 3.25, speed: 0.095, initialPhase: 4.5 },
  { id: 'DEB-06', kind: 'debris', inclinationDeg: 44, raanDeg: 210, radius: 2.74, speed: -0.135, initialPhase: 5.4 },
];

export function distanceBetween(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

export function getBodyKinematics(config, simTime) {
  const angle = config.initialPhase + simTime * config.speed;
  const inclinationRad = config.inclinationDeg * DEG_TO_RAD;
  const raanRad = config.raanDeg * DEG_TO_RAD;
  return {
    position: computeOrbitPoint(config.radius, angle, inclinationRad, raanRad),
    velocity: computeOrbitVelocity(config.radius, angle, config.speed, inclinationRad, raanRad),
  };
}

function clampPercent(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function applyOrbitOverride(cfg, override) {
  if (!override) return cfg;
  return {
    ...cfg,
    radius: cfg.radius + (override.radiusDelta ?? 0),
    initialPhase: cfg.initialPhase + (override.phaseDelta ?? 0),
    speed: cfg.speed + (override.speedDelta ?? 0),
    inclinationDeg: cfg.inclinationDeg + (override.inclinationDeltaDeg ?? 0),
    raanDeg: cfg.raanDeg + (override.raanDeltaDeg ?? 0),
  };
}

export function getEffectiveSatelliteConfigs(orbitOverrides = null) {
  if (!orbitOverrides) return SATELLITE_CONFIGS;
  return SATELLITE_CONFIGS.map((cfg) => {
    const override =
      orbitOverrides instanceof Map ? orbitOverrides.get(cfg.id) : orbitOverrides[cfg.id];
    return override ? applyOrbitOverride(cfg, override) : cfg;
  });
}

function getFuelDeduction(fuelDeductions, id) {
  if (!fuelDeductions) return 0;
  return fuelDeductions instanceof Map ? fuelDeductions.get(id) ?? 0 : fuelDeductions[id] ?? 0;
}

export function detectConjunctions(simTime, options = {}) {
  const threshold = options.threshold ?? THREAT_DISTANCE_THRESHOLD;
  const lookAheadSeconds = options.lookAheadSeconds ?? LOOK_AHEAD_SECONDS;
  const stepSeconds = options.stepSeconds ?? LOOK_AHEAD_STEP_SECONDS;
  const satelliteConfigs = getEffectiveSatelliteConfigs(options.orbitOverrides);

  const alerts = [];

  for (const sat of satelliteConfigs) {
    for (const deb of DEBRIS_CONFIGS) {
      let minDistance = Infinity;
      let tcaOffset = 0;

      for (let dt = 0; dt <= lookAheadSeconds + 1e-9; dt += stepSeconds) {
        const sampleTime = simTime + dt;
        const satPos = getBodyKinematics(sat, sampleTime).position;
        const debPos = getBodyKinematics(deb, sampleTime).position;
        const dist = distanceBetween(satPos, debPos);

        if (dist < minDistance) {
          minDistance = dist;
          tcaOffset = dt;
        }
      }

      if (minDistance <= threshold) {
        alerts.push({
          satelliteId: sat.id,
          debrisId: deb.id,
          distance: minDistance,
          timeToClosestApproach: tcaOffset,
          tcaTime: simTime + tcaOffset,
          threshold,
        });
      }
    }
  }

  alerts.sort((a, b) => a.distance - b.distance);
  return alerts;
}

export function getSimulationSnapshot(simTime, options = {}) {
  const alerts = detectConjunctions(simTime, options);
  const threatenedSatIds = new Set(alerts.map((a) => a.satelliteId));
  const threatenedDebIds = new Set(alerts.map((a) => a.debrisId));
  const satelliteConfigs = getEffectiveSatelliteConfigs(options.orbitOverrides);

  const satellites = satelliteConfigs.map((cfg) => {
    const { position, velocity } = getBodyKinematics(cfg, simTime);
    // Gentle deterministic battery cycle representing simulated sun/eclipse oscillation.
    const battery = clampPercent(cfg.baseBattery + Math.sin(simTime * 0.12 + cfg.initialPhase) * 6);
    const fuel = clampPercent(cfg.baseFuel - getFuelDeduction(options.fuelDeductions, cfg.id));
    return {
      id: cfg.id,
      planeIndex: cfg.planeIndex,
      planeName: cfg.planeName,
      inclinationDeg: cfg.inclinationDeg,
      raanDeg: cfg.raanDeg,
      radius: cfg.radius,
      speed: cfg.speed,
      initialPhase: cfg.initialPhase,
      position,
      velocity,
      fuel,
      battery,
      mission: cfg.mission,
      status: threatenedSatIds.has(cfg.id) ? 'Alert' : 'Nominal',
    };
  });

  const debris = DEBRIS_CONFIGS.map((cfg) => {
    const { position, velocity } = getBodyKinematics(cfg, simTime);
    return {
      id: cfg.id,
      inclinationDeg: cfg.inclinationDeg,
      raanDeg: cfg.raanDeg,
      radius: cfg.radius,
      speed: cfg.speed,
      initialPhase: cfg.initialPhase,
      position,
      velocity,
      threatened: threatenedDebIds.has(cfg.id),
    };
  });

  return {
    simTime,
    threshold: options.threshold ?? THREAT_DISTANCE_THRESHOLD,
    lookAheadSeconds: options.lookAheadSeconds ?? LOOK_AHEAD_SECONDS,
    satellites,
    debris,
    alerts,
  };
}
