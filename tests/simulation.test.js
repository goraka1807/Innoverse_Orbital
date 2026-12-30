import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEBRIS_CONFIGS,
  SATELLITE_CONFIGS,
  SCRIPTED_MISS_DISTANCE,
  SCRIPTED_TCA_SECONDS,
  THREAT_DISTANCE_THRESHOLD,
  detectConjunctions,
  distanceBetween,
  getBodyKinematics,
  getSimulationSnapshot,
} from '../src/sim/simulation.js';

test('constellation and debris counts match Phase 2 spec', () => {
  assert.equal(SATELLITE_CONFIGS.length, 12);
  assert.equal(DEBRIS_CONFIGS.length, 6);

  const snapshot = getSimulationSnapshot(0);
  for (const sat of snapshot.satellites) {
    assert.ok(sat.id);
    assert.ok(sat.position && typeof sat.position.x === 'number');
    assert.ok(sat.velocity && typeof sat.velocity.x === 'number');
    assert.equal(typeof sat.fuel, 'number');
    assert.equal(typeof sat.battery, 'number');
    assert.ok(sat.mission);
    assert.ok(sat.status === 'Nominal' || sat.status === 'Alert');
  }
});

test('circular-orbit movement is deterministic and preserves radius and orthogonality', () => {
  const sat = SATELLITE_CONFIGS[0];
  const a = getBodyKinematics(sat, 12.5);
  const b = getBodyKinematics(sat, 12.5);

  assert.deepEqual(a, b);

  const radius = Math.hypot(a.position.x, a.position.y, a.position.z);
  assert.ok(Math.abs(radius - sat.radius) < 1e-9);

  const dot =
    a.position.x * a.velocity.x +
    a.position.y * a.velocity.y +
    a.position.z * a.velocity.z;
  assert.ok(Math.abs(dot) < 1e-9, `expected orthogonal position/velocity, got dot=${dot}`);
});

test('reset to t=0 reproduces the exact initial snapshot', () => {
  const t0First = getSimulationSnapshot(0);
  const t15 = getSimulationSnapshot(15);
  const t0Reset = getSimulationSnapshot(0);

  assert.notDeepEqual(t0First.satellites[0].position, t15.satellites[0].position);
  assert.deepEqual(t0First, t0Reset);
});

test('scripted close approach between SAT-07 and DEB-01 is detected accurately', () => {
  const alerts = detectConjunctions(0);
  assert.ok(alerts.length >= 1, 'expected at least one threshold alert');

  const scripted = alerts.find((a) => a.satelliteId === 'SAT-07' && a.debrisId === 'DEB-01');
  assert.ok(scripted, 'expected scripted SAT-07 / DEB-01 alert');
  assert.ok(scripted.distance <= THREAT_DISTANCE_THRESHOLD);
  assert.ok(Math.abs(scripted.distance - SCRIPTED_MISS_DISTANCE) < 0.01);
  assert.ok(Math.abs(scripted.timeToClosestApproach - SCRIPTED_TCA_SECONDS) <= 0.5);

  // Confirm actual positions at scripted TCA match SCRIPTED_MISS_DISTANCE
  const sat7 = SATELLITE_CONFIGS.find((s) => s.id === 'SAT-07');
  const deb1 = DEBRIS_CONFIGS.find((d) => d.id === 'DEB-01');
  const actualDist = distanceBetween(
    getBodyKinematics(sat7, SCRIPTED_TCA_SECONDS).position,
    getBodyKinematics(deb1, SCRIPTED_TCA_SECONDS).position
  );
  assert.ok(Math.abs(actualDist - SCRIPTED_MISS_DISTANCE) < 1e-9);
});

test('snapshot marks threatened satellite and debris during active alert', () => {
  const snapshot = getSimulationSnapshot(0);
  const sat7 = snapshot.satellites.find((s) => s.id === 'SAT-07');
  const deb1 = snapshot.debris.find((d) => d.id === 'DEB-01');

  assert.equal(sat7.status, 'Alert');
  assert.equal(deb1.threatened, true);

  // After the close approach has passed well behind, alert clears from look-ahead window
  const after = getSimulationSnapshot(SCRIPTED_TCA_SECONDS + 2);
  const sat7After = after.satellites.find((s) => s.id === 'SAT-07');
  const deb1After = after.debris.find((d) => d.id === 'DEB-01');
  assert.equal(sat7After.status, 'Nominal');
  assert.equal(deb1After.threatened, false);
});
