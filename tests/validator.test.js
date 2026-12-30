import test from 'node:test';
import assert from 'node:assert/strict';
import { getSimulationSnapshot } from '../src/sim/simulation.js';
import { createAgentCoordinator } from '../src/sim/agents.js';
import {
  MIN_FUEL_RESERVE,
  proposeAvoidanceManoeuvres,
  validateManoeuvre,
} from '../src/sim/validator.js';

function runToCompletion(coordinator, start = 0, end = 3, step = 0.25) {
  let snapshot;
  let state;
  for (let t = start; t <= end + 1e-9; t += step) {
    const overrides = coordinator.getSimOverrides();
    snapshot = getSimulationSnapshot(t, overrides);
    state = coordinator.step(snapshot);
  }
  return { snapshot, state };
}

test('validator approves safe manoeuvre and genuinely rejects unsafe candidates', () => {
  const candidates = proposeAvoidanceManoeuvres('SAT-07');
  const mn01 = candidates.find((c) => c.id === 'MN-01');
  const mn02 = candidates.find((c) => c.id === 'MN-02');
  const mn03 = candidates.find((c) => c.id === 'MN-03');

  const v1 = validateManoeuvre('SAT-07', mn01, 1.2);
  assert.equal(v1.approved, false);
  assert.match(v1.reason, /DEB-01/);

  const v2 = validateManoeuvre('SAT-07', mn02, 1.2);
  assert.equal(v2.approved, true);
  assert.match(v2.reason, /Approved:/);

  const v3 = validateManoeuvre('SAT-07', mn03, 1.2);
  assert.equal(v3.approved, false);
  assert.match(v3.reason, /DEB-06/);
});

test('validator rejects manoeuvre that violates minimum fuel reserve', () => {
  const mn = {
    id: 'MN-FUEL',
    satelliteId: 'SAT-07',
    label: 'Large burn',
    delta: { radiusDelta: -0.28 },
    fuelCost: 65,
  };
  const verdict = validateManoeuvre('SAT-07', mn, 0, { currentFuel: 79 });
  assert.equal(verdict.approved, false);
  assert.ok(verdict.fuelAfter < MIN_FUEL_RESERVE);
  assert.match(verdict.reason, /reserve/i);
});

test('approved manoeuvre deducts fuel, clears threat, and logs verdict reasons', () => {
  const coordinator = createAgentCoordinator();
  const baseSat7 = getSimulationSnapshot(0).satellites.find((s) => s.id === 'SAT-07');
  const { state } = runToCompletion(coordinator, 0, 3, 0.25);

  assert.ok(state.manoeuvre);
  assert.equal(state.manoeuvre.status, 'APPLIED');
  assert.equal(state.manoeuvre.selected.id, 'MN-02');
  assert.equal(state.manoeuvre.fuelDeducted, 10);
  assert.equal(state.manoeuvre.threatCleared, true);

  const postSnapshot = getSimulationSnapshot(3, coordinator.getSimOverrides());
  const postSat7 = postSnapshot.satellites.find((s) => s.id === 'SAT-07');
  assert.equal(postSat7.fuel, baseSat7.fuel - 10);
  assert.equal(postSat7.status, 'Nominal');
  assert.equal(postSnapshot.alerts.length, 0);

  const types = state.messages.map((m) => m.type);
  assert.ok(types.includes('PROPOSE'));
  assert.ok(types.includes('REJECTED'));
  assert.ok(types.includes('APPROVED'));
  assert.ok(types.includes('APPLIED'));
  assert.ok(types.includes('THREAT_CLEARED'));
});

test('no safe manoeuvre leaves orbit and fuel unchanged', () => {
  const coordinator = createAgentCoordinator({
    proposeManoeuvres: (satelliteId) => [
      {
        id: 'MN-BAD',
        satelliteId,
        label: 'Small raise (+0.12 u)',
        delta: { radiusDelta: 0.12 },
        fuelCost: 6,
      },
    ],
  });

  const { state } = runToCompletion(coordinator, 0, 3, 0.25);
  assert.equal(state.manoeuvre.status, 'NO_SAFE_MANOEUVRE');
  assert.equal(state.manoeuvre.fuelDeducted, 0);
  assert.deepEqual(coordinator.getSimOverrides(), {
    orbitOverrides: {},
    fuelDeductions: {},
  });
  assert.ok(state.messages.some((m) => m.type === 'NO_SAFE_MANOEUVRE'));
});

test('every observation mission has exactly one owner after coordination', () => {
  const coordinator = createAgentCoordinator();
  const { state } = runToCompletion(coordinator, 0, 3, 0.25);

  for (const mission of state.missions) {
    const owners = [];
    for (const agent of coordinator.agents.values()) {
      if (agent.getAssignedMissions().includes(mission.id)) {
        owners.push(agent.id);
      }
    }
    assert.deepEqual(owners, [mission.ownerId]);
  }
});

test('reset clears manoeuvre overrides, restores fuel, and replays deterministically', () => {
  const coordinator = createAgentCoordinator();
  const first = runToCompletion(coordinator, 0, 3, 0.25);

  const resetState = coordinator.reset();
  assert.equal(resetState.manoeuvre, null);
  assert.deepEqual(coordinator.getSimOverrides(), {
    orbitOverrides: {},
    fuelDeductions: {},
  });

  const baseSat7 = getSimulationSnapshot(0).satellites.find((s) => s.id === 'SAT-07');
  const resetSat7 = getSimulationSnapshot(0, coordinator.getSimOverrides()).satellites.find(
    (s) => s.id === 'SAT-07'
  );
  assert.equal(resetSat7.fuel, baseSat7.fuel);
  assert.equal(resetSat7.status, 'Alert');

  const second = runToCompletion(coordinator, 0, 3, 0.25);
  assert.deepEqual(second.state, first.state);
});
