import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildExplainPrompt,
  createExplainHandler,
  validateCitations,
} from '../server/explainServer.js';

const sampleEvent = {
  type: 'APPROVED',
  from: 'VALIDATOR',
  to: 'SAT-07',
  time: 1.2,
  reason: 'MN-02 Approved: min 0.307 u > 0.250 u vs SAT-02; fuel after 69% >= 20%',
};

const sampleProcedures = [
  {
    docId: 'PROC-COL-01',
    title: 'Collision Response Procedure',
    section: 'Validator Checks',
    excerpt:
      'The deterministic onboard validator checks every candidate against all 6 debris objects and all 11 other satellites over the 30-second look-ahead window, plus the minimum fuel reserve (20% remaining after burn).',
  },
];

test('validateCitations accepts only supplied document IDs', () => {
  assert.equal(validateCitations('Cleared per [PROC-COL-01].', ['PROC-COL-01']).valid, true);
  assert.equal(validateCitations('Cleared per [PROC-FAKE-99].', ['PROC-COL-01']).valid, false);
  assert.equal(validateCitations('Cleared per [CCSDS-502].', ['PROC-COL-01']).valid, false);
});

test('explain handler returns mocked Gemini answer when citations are valid', async () => {
  let capturedUrl = '';
  let capturedBody = '';
  const mockFetch = async (url, init) => {
    capturedUrl = url;
    capturedBody = init.body;
    return {
      ok: true,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: 'MN-02 passed separation (0.307 u > 0.250 u) and retained 69% fuel [PROC-COL-01].',
                },
              ],
            },
          },
        ],
      }),
    };
  };

  const explain = createExplainHandler({
    apiKey: 'test-key',
    model: 'gemini-test-model',
    fetchImpl: mockFetch,
  });

  const result = await explain({ event: sampleEvent, procedures: sampleProcedures });
  assert.equal(result.available, true);
  assert.match(capturedUrl, /gemini-test-model:generateContent/);
  assert.match(capturedBody, /PROC-COL-01/);
  assert.match(result.explanation, /PROC-COL-01/);
  assert.deepEqual(result.citedIds, ['PROC-COL-01']);
});

test('explain handler rejects model answers citing unsupported document IDs', async () => {
  const mockFetch = async () => ({
    ok: true,
    json: async () => ({
      candidates: [
        {
          content: {
            parts: [{ text: 'Approved under [PROC-COL-01] and [CCSDS-999].' }],
          },
        },
      ],
    }),
  });

  const explain = createExplainHandler({
    apiKey: 'test-key',
    fetchImpl: mockFetch,
  });

  const result = await explain({ event: sampleEvent, procedures: sampleProcedures });
  assert.equal(result.available, false);
  assert.equal(result.explanation, null);
  assert.match(result.message, /rejected/i);
  assert.match(result.reason, /CCSDS-999/);
  assert.equal(result.fallbackExcerpt, sampleProcedures[0].excerpt);
});

test('explain handler falls back to retrieved excerpt when API key is missing or network fails', async () => {
  const noKey = createExplainHandler({ apiKey: '' });
  const r1 = await noKey({ event: sampleEvent, procedures: sampleProcedures });
  assert.equal(r1.available, false);
  assert.match(r1.message, /unavailable/i);
  assert.equal(r1.fallbackExcerpt, sampleProcedures[0].excerpt);

  const failingFetch = async () => {
    throw new Error('ECONNREFUSED');
  };
  const netFail = createExplainHandler({ apiKey: 'test-key', fetchImpl: failingFetch });
  const r2 = await netFail({ event: sampleEvent, procedures: sampleProcedures });
  assert.equal(r2.available, false);
  assert.match(r2.message, /unavailable/i);
  assert.equal(r2.fallbackExcerpt, sampleProcedures[0].excerpt);
});

test('buildExplainPrompt includes only supplied event and procedure sections', () => {
  const prompt = buildExplainPrompt(sampleEvent, sampleProcedures);
  assert.match(prompt, /PROC-COL-01/);
  assert.match(prompt, /MN-02/);
  assert.doesNotMatch(prompt, /NASA/);
  assert.doesNotMatch(prompt, /CCSDS/);
});
