import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findProcedureForMessage,
  searchProcedures,
} from '../src/sim/knowledge.js';

test('BM25 retrieval matches collision response procedure for manoeuvre queries', () => {
  const { results } = searchProcedures('validator avoidance manoeuvre fuel reserve stale');
  assert.ok(results.length >= 1);
  assert.equal(results[0].docId, 'PROC-COL-01');
  assert.equal(results[0].synthetic, true);
  assert.ok(results[0].section);
  assert.ok(results[0].excerpt);
});

test('BM25 retrieval matches task handover procedure for negotiation queries', () => {
  const { results } = searchProcedures('Contract Net announce bid award confirm timeout');
  assert.ok(results.length >= 1);
  assert.equal(results[0].docId, 'PROC-HND-01');
  assert.equal(results[0].synthetic, true);
});

test('BM25 retrieval matches communication loss procedure for partition queries', () => {
  const { results } = searchProcedures('partition lease expiry provisional claim conflict reconciled');
  assert.ok(results.length >= 1);
  assert.equal(results[0].docId, 'PROC-COM-01');
  assert.equal(results[0].synthetic, true);
});

test('returns No matching procedure when score is below threshold', () => {
  const response = searchProcedures('quantum espresso recipe unicorn');
  assert.equal(response.results.length, 0);
  assert.equal(response.message, 'No matching procedure');
});

test('findProcedureForMessage attaches sources for manoeuvre, handover, and partition entries', () => {
  const handover = findProcedureForMessage({
    type: 'AWARD',
    reason: 'Awarded OBS-01 to SAT-03 (score 0.85)',
  });
  assert.equal(handover.docId, 'PROC-HND-01');

  const manoeuvre = findProcedureForMessage({
    type: 'APPROVED',
    reason: 'MN-02 Approved: fuel after 69% >= 20% reserve',
  });
  assert.equal(manoeuvre.docId, 'PROC-COL-01');

  const partition = findProcedureForMessage({
    type: 'CONFLICT',
    reason: 'Dual ownership on OBS-02 after lease expiry',
  });
  assert.equal(partition.docId, 'PROC-COM-01');

  // Non-procedure log entries stay quiet
  assert.equal(findProcedureForMessage({ type: 'BID', reason: 'Score 0.85' }), null);
});
