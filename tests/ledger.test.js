import test from 'node:test';
import assert from 'node:assert/strict';
import { getSimulationSnapshot } from '../src/sim/simulation.js';
import { LEASE_DURATION_SECONDS, createAgentCoordinator } from '../src/sim/agents.js';
import {
  createAuditLedger,
  isWebCryptoAvailable,
  tamperCopy,
  verifyChain,
} from '../src/sim/ledger.js';

function advance(coordinator, from, to, step = 0.5) {
  for (let t = from; t <= to + 1e-9; t += step) {
    coordinator.step(getSimulationSnapshot(t, coordinator.getSimOverrides()));
  }
}

test('Web Crypto is available in test runtime and valid chains verify cleanly', async () => {
  assert.equal(isWebCryptoAvailable(), true);
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 3, 0.25);

  const verification = await coordinator.ledger.verifyAll();
  assert.equal(verification.available, true);
  assert.equal(verification.valid, true);
  assert.equal(verification.failures.length, 0);

  const merged = coordinator.ledger.getMergedView();
  const types = merged.map((e) => e.event.type);
  assert.ok(types.includes('AWARD'));
  assert.ok(types.includes('CONFIRM'));
  assert.ok(types.includes('APPROVED'));
  assert.ok(types.includes('REJECTED'));
  assert.ok(types.includes('APPLIED'));
});

test('altered data in a copied chain fails verification at the exact entry', async () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 3, 0.25);
  await coordinator.ledger.flush();

  const snapshot = coordinator.ledger.getChainsSnapshot();
  const { tampered, chains } = tamperCopy(snapshot, 'SAT-07', 0);
  assert.ok(tampered);

  const check = await coordinator.ledger.verifyAll(chains);
  assert.equal(check.valid, false);
  assert.equal(check.failures.length, 1);
  assert.equal(check.failures[0].actor, tampered.actor);
  assert.equal(check.failures[0].failedSeq, tampered.seq);
  assert.match(check.failures[0].reason, /Hash mismatch/i);

  // Original live ledger remains untouched and valid
  const liveCheck = await coordinator.ledger.verifyAll();
  assert.equal(liveCheck.valid, true);
});

test('wrong signature is detected by verifyChain', async () => {
  const ledger = createAuditLedger();
  ledger.recordEvent({
    time: 1,
    type: 'AWARD',
    from: 'SAT-07',
    to: 'SAT-03',
    taskId: 'OBS-01',
    reason: 'Awarded OBS-01 to SAT-03',
  });
  await ledger.flush();

  const chains = ledger.getChainsSnapshot();
  const wrongKeyPair = await globalThis.crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign', 'verify']
  );

  const check = await verifyChain('SAT-07', chains['SAT-07'], wrongKeyPair.publicKey);
  assert.equal(check.valid, false);
  assert.equal(check.failedSeq, 1);
  assert.match(check.reason, /signature/i);
});

test('removed entry breaks chain continuity and fails verification', async () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 3, 0.25);
  await coordinator.ledger.flush();

  const chains = coordinator.ledger.getChainsSnapshot();
  assert.ok(chains.VALIDATOR.length >= 2, 'expected multiple validator entries');
  chains.VALIDATOR.splice(0, 1);

  const check = await coordinator.ledger.verifyAll(chains);
  assert.equal(check.valid, false);
  assert.equal(check.failures[0].actor, 'VALIDATOR');
  assert.match(check.failures[0].reason, /Sequence break/i);
});

test('partitioned groups keep recording separate chains and merge cleanly on reconnect', async () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 3, 0.5);

  coordinator.disconnect(3);
  advance(coordinator, 3.5, 3 + LEASE_DURATION_SECONDS + 0.5, 0.5);

  const beforeMerge = await coordinator.ledger.verifyAll();
  assert.equal(beforeMerge.valid, true);
  assert.ok(coordinator.ledger.getMergedView().some((e) => e.event.type === 'PROVISIONAL_CLAIM'));

  const sat07ChainLengthBefore = coordinator.ledger.getChainsSnapshot()['SAT-07'].length;

  coordinator.reconnect(3 + LEASE_DURATION_SECONDS + 1);
  const merged = await coordinator.ledger.mergeViews();
  assert.equal(merged.verification.valid, true);
  assert.ok(merged.entries.some((e) => e.event.type === 'RECONCILED'));

  // Reconnect must not rewrite prior entries in SAT-07's chain
  const sat07ChainAfter = coordinator.ledger.getChainsSnapshot()['SAT-07'];
  assert.ok(sat07ChainAfter.length >= sat07ChainLengthBefore);
});

test('reset clears all ledger chains and merged entries', async () => {
  const coordinator = createAgentCoordinator();
  advance(coordinator, 0, 3, 0.25);
  await coordinator.ledger.flush();
  assert.ok(coordinator.ledger.getMergedView().length > 0);

  coordinator.reset();
  assert.equal(coordinator.ledger.getMergedView().length, 0);
  assert.deepEqual(coordinator.ledger.getChainsSnapshot(), {});
});
