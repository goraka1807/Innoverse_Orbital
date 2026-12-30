import test from 'node:test';
import assert from 'node:assert/strict';
import { getSimulationSnapshot } from '../src/sim/simulation.js';
import { createAgentCoordinator } from '../src/sim/agents.js';

function runNegotiationToCompletion(coordinator, start = 0, end = 5, step = 0.25) {
  let state;
  for (let t = start; t <= end + 1e-9; t += step) {
    state = coordinator.step(getSimulationSnapshot(t));
  }
  return state;
}

test('SAT-03 wins OBS-01 handover by the rules and task owner updates', () => {
  const coordinator = createAgentCoordinator();
  const state = runNegotiationToCompletion(coordinator, 0, 3, 0.25);

  assert.ok(state.negotiation);
  assert.equal(state.negotiation.status, 'AWARDED');
  assert.equal(state.negotiation.winnerId, 'SAT-03');

  const obs01 = state.missions.find((m) => m.id === 'OBS-01');
  assert.equal(obs01.ownerId, 'SAT-03');
  assert.equal(obs01.previousOwnerId, 'SAT-07');

  const types = state.messages.map((m) => m.type);
  assert.equal(types[0], 'ANNOUNCE');
  assert.ok(types.includes('BID'));
  assert.ok(types.includes('REJECT'));
  assert.ok(types.includes('AWARD'));
  assert.ok(types.includes('CONFIRM'));

  // Confirm SAT-03 strictly had the highest bid score among all bidders
  const bids = state.messages.filter((m) => m.type === 'BID');
  const maxScore = Math.max(...bids.map((b) => b.score));
  const sat03Bid = bids.find((b) => b.from === 'SAT-03');
  assert.equal(sat03Bid.score, maxScore);
});

test('SAT-05 rejects handover request for low resources', () => {
  const coordinator = createAgentCoordinator();
  const state = runNegotiationToCompletion(coordinator, 0, 3, 0.25);

  const sat05Msg = state.messages.find((m) => m.from === 'SAT-05');
  assert.ok(sat05Msg, 'expected message from SAT-05');
  assert.equal(sat05Msg.type, 'REJECT');
  assert.match(sat05Msg.reason, /Low resources/i);
  assert.match(sat05Msg.reason, /fuel/i);
  assert.match(sat05Msg.reason, /battery/i);
});

test('runs only one negotiation per incident', () => {
  const coordinator = createAgentCoordinator();
  runNegotiationToCompletion(coordinator, 0, 5, 0.25);
  const afterSecondPass = runNegotiationToCompletion(coordinator, 5.25, 10, 0.25);

  const announces = afterSecondPass.messages.filter((m) => m.type === 'ANNOUNCE');
  assert.equal(announces.length, 1);
});

test('handles no-bidder case when no peer agent is eligible', () => {
  const coordinator = createAgentCoordinator({ timeoutSeconds: 4 });
  const base = getSimulationSnapshot(0);
  const lowResourceSnapshot = {
    ...base,
    satellites: base.satellites.map((sat) =>
      sat.id === 'SAT-07' ? sat : { ...sat, fuel: 15, battery: 12 }
    ),
  };

  coordinator.step(lowResourceSnapshot);
  const finalState = coordinator.step({ ...lowResourceSnapshot, simTime: 4.5 });

  assert.equal(finalState.negotiation.status, 'NO_BIDDER');
  assert.equal(finalState.negotiation.winnerId, null);
  const noBidderMsg = finalState.messages.find((m) => m.type === 'NO_BIDDER');
  assert.ok(noBidderMsg);

  // Task ownership remains with SAT-07 when no bidder accepts
  const obs01 = finalState.missions.find((m) => m.id === 'OBS-01');
  assert.equal(obs01.ownerId, 'SAT-07');
});

test('agents only store their own satellite state and received messages', () => {
  const coordinator = createAgentCoordinator();
  runNegotiationToCompletion(coordinator, 0, 3, 0.25);

  const sat03 = coordinator.agents.get('SAT-03');
  assert.equal(sat03.getOwnState().id, 'SAT-03');
  assert.ok(sat03.getInbox().some((m) => m.type === 'ANNOUNCE'));
  assert.ok(sat03.getInbox().some((m) => m.type === 'AWARD'));
});

test('reset restores initial ownership, clears logs, and replays deterministically', () => {
  const coordinator = createAgentCoordinator();
  const firstRun = runNegotiationToCompletion(coordinator, 0, 3, 0.25);

  const resetState = coordinator.reset();
  assert.equal(resetState.messages.length, 0);
  assert.equal(resetState.negotiation, null);
  assert.equal(resetState.missions.find((m) => m.id === 'OBS-01').ownerId, 'SAT-07');

  const secondRun = runNegotiationToCompletion(coordinator, 0, 3, 0.25);
  assert.deepEqual(secondRun, firstRun);
});
