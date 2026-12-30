import test from 'node:test';
import assert from 'node:assert/strict';
import { getSimulationSnapshot } from '../src/sim/simulation.js';
import {
  LEASE_DURATION_SECONDS,
  createAgentCoordinator,
} from '../src/sim/agents.js';
import {
  MAX_PEER_DATA_AGE_SECONDS,
  proposeAvoidanceManoeuvres,
  validateManoeuvre,
} from '../src/sim/validator.js';

function advance(coordinator, from, to, step = 0.5) {
  let state;
  for (let t = from; t <= to + 1e-9; t += step) {
    const snap = getSimulationSnapshot(t, coordinator.getSimOverrides());
    state = coordinator.step(snap);
  }
  return state;
}

test('message bus blocks cross-group messages during partition and restores on reconnect', () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 2, 0.5);

  const bus = coordinator.messageBus;
  assert.equal(bus.canCommunicate('SAT-01', 'SAT-07'), true);

  coordinator.disconnect(2);
  assert.equal(coordinator.isPartitioned(), true);
  assert.equal(bus.canCommunicate('SAT-01', 'SAT-06'), true);
  assert.equal(bus.canCommunicate('SAT-07', 'SAT-12'), true);
  assert.equal(bus.canCommunicate('SAT-01', 'SAT-07'), false);
  assert.equal(bus.canCommunicate('SAT-03', 'SAT-09'), false);

  // Heartbeats during partition must not update cross-group peer timestamps.
  const sat01Before = coordinator.agents.get('SAT-01').getPeerKnowledge().get('SAT-08');
  advance(coordinator, 2.5, 5.0, 0.5);
  const sat01After = coordinator.agents.get('SAT-01').getPeerKnowledge().get('SAT-08');
  assert.equal(sat01After.timestamp, sat01Before.timestamp);
  assert.ok(bus.getBlockedLog().length > 0);

  coordinator.reconnect(5.5);
  assert.equal(bus.canCommunicate('SAT-01', 'SAT-07'), true);
});

test('lease expiry triggers provisional claim, temporary dual ownership, and deterministic reconnect reconciliation', () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 3, 0.5);

  // Disconnect and let leases expire
  coordinator.disconnect(3);
  const duringPartition = advance(coordinator, 3.5, 3 + LEASE_DURATION_SECONDS + 0.5, 0.5);

  const obs02 = duringPartition.missions.find((m) => m.id === 'OBS-02');
  assert.equal(obs02.ownerId, 'SAT-02');
  assert.ok(obs02.provisionalClaims.length === 1, 'expected provisional claim on OBS-02');

  const claimantId = obs02.provisionalClaims[0].ownerId;
  assert.ok(duringPartition.messages.some((m) => m.type === 'PROVISIONAL_CLAIM'));
  assert.ok(duringPartition.messages.some((m) => m.type === 'CONFLICT'));

  // Confirm OBS-02 is temporarily owned by BOTH SAT-02 and claimant agent
  const ownersDuring = Array.from(coordinator.agents.values())
    .filter((a) => a.getAssignedMissions().includes('OBS-02'))
    .map((a) => a.id)
    .sort();
  assert.deepEqual(ownersDuring, ['SAT-02', claimantId].sort());

  // Reconnect: healthy reachable original owner SAT-02 keeps OBS-02
  const afterReconnect = coordinator.reconnect(3 + LEASE_DURATION_SECONDS + 1);
  const obs02After = afterReconnect.missions.find((m) => m.id === 'OBS-02');
  assert.equal(obs02After.ownerId, 'SAT-02');
  assert.equal(obs02After.provisionalClaims.length, 0);
  assert.ok(afterReconnect.messages.some((m) => m.type === 'RECONCILED'));

  const ownersAfter = Array.from(coordinator.agents.values())
    .filter((a) => a.getAssignedMissions().includes('OBS-02'))
    .map((a) => a.id);
  assert.deepEqual(ownersAfter, ['SAT-02']);
});

test('reconnect picks highest version claimant when original owner is unhealthy', () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 3, 0.5);

  coordinator.disconnect(3);
  const during = advance(coordinator, 3.5, 3 + LEASE_DURATION_SECONDS + 0.5, 0.5);
  const claimantId = during.missions.find((m) => m.id === 'OBS-02').provisionalClaims[0].ownerId;

  // Mark original owner SAT-02 as unhealthy (low battery & fuel) before reconnect
  const sat02State = coordinator.agents.get('SAT-02').getOwnState();
  coordinator.agents.get('SAT-02').updateState({ ...sat02State, fuel: 10, battery: 10 });

  const afterReconnect = coordinator.reconnect(8);
  const obs02After = afterReconnect.missions.find((m) => m.id === 'OBS-02');
  assert.equal(obs02After.ownerId, claimantId);
  assert.equal(obs02After.provisionalClaims.length, 0);
});

test('validator approves safe manoeuvre after a 30s partition using age-grown margin', () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 2, 0.5);
  coordinator.disconnect(2);

  const peerKnowledge = coordinator.agents.get('SAT-07').getPeerKnowledge();
  // 30s into the partition: still within bounded max age (60s), margin grows with age (+0.030 u)
  const partitionTime = 32;

  const tightMn = proposeAvoidanceManoeuvres('SAT-07').find((c) => c.id === 'MN-02');
  const tightVerdict = validateManoeuvre('SAT-07', tightMn, partitionTime, {
    partitioned: true,
    peerKnowledge,
  });
  assert.equal(tightVerdict.approved, false);
  assert.ok(!tightVerdict.stale, 'should fail clearance margin, not stale-data rejection');
  assert.match(tightVerdict.reason, /margin for/i);

  const safeMn = proposeAvoidanceManoeuvres('SAT-07').find((c) => c.id === 'MN-04');
  assert.ok(safeMn, 'expected MN-04 (-0.40 u) to be a real candidate manoeuvre');
  const safeVerdict = validateManoeuvre('SAT-07', safeMn, partitionTime, {
    partitioned: true,
    peerKnowledge,
  });

  assert.equal(safeVerdict.approved, true);
  assert.ok(safeVerdict.ageMargin > 0.025, `expected grown margin, got ${safeVerdict.ageMargin}`);
  assert.match(safeVerdict.reason, /margin for/i);
});

test('validator rejects manoeuvre during partition when peer data exceeds max age', () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 2, 0.5);
  coordinator.disconnect(2);

  const mn02 = proposeAvoidanceManoeuvres('SAT-07').find((c) => c.id === 'MN-02');
  const peerKnowledge = coordinator.agents.get('SAT-07').getPeerKnowledge();

  // Beyond bounded MAX_PEER_DATA_AGE_SECONDS (60s), reject as stale
  const staleTime = 2 + MAX_PEER_DATA_AGE_SECONDS + 2;
  const verdict = validateManoeuvre('SAT-07', mn02, staleTime, {
    partitioned: true,
    peerKnowledge,
  });

  assert.equal(verdict.approved, false);
  assert.equal(verdict.stale, true);
  assert.match(verdict.reason, /stale peer data/i);
});

test('reset restores connectivity, clears claims and blocked logs deterministically', () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 3, 0.5);
  coordinator.disconnect(3);
  advance(coordinator, 3.5, 8, 0.5);

  const resetState = coordinator.reset();
  assert.equal(resetState.partitioned, false);
  assert.equal(coordinator.isPartitioned(), false);
  assert.equal(coordinator.messageBus.getBlockedLog().length, 0);
  assert.equal(resetState.messages.length, 0);
  for (const m of resetState.missions) {
    assert.equal(m.version, 1);
    assert.equal(m.provisionalClaims.length, 0);
  }
});
