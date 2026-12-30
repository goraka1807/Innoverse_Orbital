import test from 'node:test';
import assert from 'node:assert/strict';
import { getSimulationSnapshot } from '../src/sim/simulation.js';
import { LEASE_DURATION_SECONDS, createAgentCoordinator } from '../src/sim/agents.js';
import {
  DEMO_STEPS,
  getDemoStepCaption,
  getDemoTotalSeconds,
} from '../src/sim/demo.js';

function advance(coordinator, from, to, step = 0.25) {
  let snapshot;
  let agentState;
  for (let t = from; t <= to + 1e-9; t += step) {
    snapshot = getSimulationSnapshot(t, coordinator.getSimOverrides());
    agentState = coordinator.step(snapshot);
  }
  return { snapshot, agentState };
}

test('end-to-end demo sequence runs through real logic from overview to ledger verify', async () => {
  assert.equal(getDemoTotalSeconds(), 120);
  const stepIds = DEMO_STEPS.map((s) => s.id);
  assert.deepEqual(stepIds, [
    'overview',
    'alert',
    'negotiation',
    'manoeuvres',
    'disconnect',
    'conflict',
    'reconnect',
    'ledger',
  ]);

  const coordinator = createAgentCoordinator();
  const initialSnapshot = getSimulationSnapshot(0);
  const initialAgent = coordinator.step(initialSnapshot);

  // 1. Overview
  const overviewCaption = getDemoStepCaption('overview', {
    snapshot: initialSnapshot,
    agentState: initialAgent,
  });
  assert.match(overviewCaption, /12 satellites/i);

  // 2. Real debris alert
  const alertCaption = getDemoStepCaption('alert', {
    snapshot: initialSnapshot,
    agentState: initialAgent,
  });
  assert.match(alertCaption, /SAT-07 \/ DEB-01/);

  // 3. Negotiation & 4. Manoeuvres
  const { snapshot: postNegSnap, agentState: postNeg } = advance(coordinator, 0.25, 3.0, 0.25);
  const negCaption = getDemoStepCaption('negotiation', {
    snapshot: postNegSnap,
    agentState: postNeg,
  });
  assert.match(negCaption, /SAT-03/);
  assert.ok(postNeg.negotiation.bids.length > 0, 'real peers should submit bids');
  assert.ok(postNeg.negotiation.rejections.length > 0, 'ineligible peers should be rejected');

  const mnCaption = getDemoStepCaption('manoeuvres', {
    snapshot: postNegSnap,
    agentState: postNeg,
  });
  assert.match(mnCaption, /rejected/i);
  assert.match(mnCaption, /applied/i);
  assert.ok(postNeg.manoeuvre.evaluations.some((e) => !e.verdict.approved));
  assert.ok(postNeg.manoeuvre.evaluations.some((e) => e.verdict.approved));
  assert.equal(postNeg.manoeuvre.status, 'APPLIED');

  // 5. Disconnect
  const discState = coordinator.disconnect(3.25);
  assert.equal(discState.partitioned, true);
  assert.ok(discState.messages.some((message) => message.type === 'PARTITION'));
  const discCaption = getDemoStepCaption('disconnect', {
    snapshot: postNegSnap,
    agentState: discState,
  });
  assert.match(discCaption, /Group A/i);

  // 6. Conflict after lease expiry
  const { snapshot: conflictSnap, agentState: conflictState } = advance(
    coordinator,
    3.5,
    3.25 + LEASE_DURATION_SECONDS + 0.5,
    0.5
  );
  const conflictCaption = getDemoStepCaption('conflict', {
    snapshot: conflictSnap,
    agentState: conflictState,
  });
  assert.match(conflictCaption, /dual-owned/i);
  assert.ok(conflictState.messages.some((message) => message.type === 'PROVISIONAL_CLAIM'));
  assert.ok(conflictState.messages.some((message) => message.type === 'CONFLICT'));

  // 7. Reconnect & reconcile
  const reconState = coordinator.reconnect(3.25 + LEASE_DURATION_SECONDS + 1.0);
  assert.equal(reconState.partitioned, false);
  assert.ok(reconState.messages.some((message) => message.type === 'RECONCILED'));
  const reconCaption = getDemoStepCaption('reconnect', {
    snapshot: conflictSnap,
    agentState: reconState,
  });
  assert.match(reconCaption, /Resolved/i);

  // 8. Ledger verify
  const ledgerStatus = await coordinator.ledger.verifyAll();
  assert.equal(ledgerStatus.valid, true);
  assert.ok(ledgerStatus.results.reduce((count, result) => count + result.entryCount, 0) > 0);
  const ledgerCaption = getDemoStepCaption('ledger', {
    snapshot: conflictSnap,
    agentState: reconState,
    ledgerStatus,
  });
  assert.match(ledgerCaption, /Ledger verified/i);
});
