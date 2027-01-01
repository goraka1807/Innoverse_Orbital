// Minimal built-in Node HTTP server exposing POST /api/explain for RAG explanations.
// Zero external dependencies. API key is read from .env on the server only.
// LLM output never affects validation, negotiation, or reconciliation.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';
export const DEFAULT_PORT = 8787;

export function loadEnvFile(filePath = path.resolve(process.cwd(), '.env')) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

export function extractCitedIds(text) {
  const cited = new Set();
  const str = String(text ?? '');

  // Catch any PROC-* style identifier and common bracketed doc IDs.
  const procMatches = str.match(/\bPROC-[A-Z0-9-]+\b/g) ?? [];
  for (const id of procMatches) cited.add(id);

  const bracketMatches = str.match(/\[([A-Z]{2,}-[A-Z0-9.-]+)\]/g) ?? [];
  for (const raw of bracketMatches) {
    cited.add(raw.slice(1, -1));
  }

  return Array.from(cited);
}

export function validateCitations(text, allowedDocIds) {
  const allowed = new Set(allowedDocIds);
  const citedIds = extractCitedIds(text);
  const invalidIds = citedIds.filter((id) => !allowed.has(id));
  return {
    valid: invalidIds.length === 0,
    citedIds,
    invalidIds,
  };
}

export function buildExplainPrompt(event, procedures) {
  const allowedIds = Array.from(new Set(procedures.map((p) => p.docId))).join(', ');
  const procText = procedures
    .map(
      (p) =>
        `[${p.docId}] ${p.title} — ${p.section} (SYNTHETIC)\n${p.excerpt}`
    )
    .join('\n\n');

  return [
    'You are explaining a single simulated satellite event briefly and factually to someone with no space or engineering background.',
    'Use everyday words, explain what happened and why, and avoid abbreviations, codes, and technical terms unless you explain them.',
    'Say "scene units" for u, "orbit change" instead of manoeuvre, and describe IDs as satellite or debris object numbers.',
    'Use ONLY the event details and the synthetic procedure excerpts supplied below.',
    `Write at most 2 concise sentences. Cite ONLY from these document IDs: ${allowedIds}.`,
    'Do not cite any other standard, agency, or document ID.',
    '',
    'EVENT:',
    `Type: ${event.type}`,
    `Route: ${event.from} -> ${event.to}`,
    `Simulation time: ${Number(event.time ?? 0).toFixed(1)} seconds`,
    `Details: ${event.reason ?? ''}`,
    '',
    'PROCEDURES:',
    procText,
  ].join('\n');
}

export function createExplainHandler(options = {}) {
  const apiKey = options.apiKey ?? process.env.GEMINI_API_KEY ?? '';
  const model = options.model ?? process.env.GEMINI_MODEL ?? DEFAULT_GEMINI_MODEL;
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;

  return async function explain(payload) {
    const event = payload?.event ?? null;
    const procedures = Array.isArray(payload?.procedures) ? payload.procedures : [];
    const fallbackExcerpt = procedures[0]?.excerpt ?? null;

    if (!event || procedures.length === 0) {
      return {
        available: false,
        message: 'LLM unavailable — no procedure context supplied',
        reason: 'Missing event or retrieved procedure sections',
        explanation: null,
        citedIds: [],
        fallbackExcerpt,
        procedures,
      };
    }

    const allowedDocIds = Array.from(new Set(procedures.map((p) => p.docId).filter(Boolean)));

    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return {
        available: false,
        message: 'LLM unavailable — API key not configured on server',
        reason: 'GEMINI_API_KEY is missing',
        explanation: null,
        citedIds: [],
        fallbackExcerpt,
        procedures,
      };
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`;
    const prompt = buildExplainPrompt(event, procedures);

    let response;
    try {
      response = await fetchImpl(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            maxOutputTokens: 160,
            temperature: 0.1,
          },
        }),
      });
    } catch (error) {
      return {
        available: false,
        message: 'LLM unavailable — network error',
        reason: error instanceof Error ? error.message : 'Network error',
        explanation: null,
        citedIds: [],
        fallbackExcerpt,
        procedures,
      };
    }

    if (!response?.ok) {
      return {
        available: false,
        message: 'LLM unavailable — API request failed',
        reason: `HTTP ${response?.status ?? 'unknown'}`,
        explanation: null,
        citedIds: [],
        fallbackExcerpt,
        procedures,
      };
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return {
        available: false,
        message: 'LLM unavailable — invalid API response',
        reason: 'Failed to parse JSON response',
        explanation: null,
        citedIds: [],
        fallbackExcerpt,
        procedures,
      };
    }

    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((part) => part?.text ?? '')
        .join('')
        .trim() ?? '';

    if (!text) {
      return {
        available: false,
        message: 'LLM unavailable — empty API response',
        reason: 'No text returned by model',
        explanation: null,
        citedIds: [],
        fallbackExcerpt,
        procedures,
      };
    }

    const check = validateCitations(text, allowedDocIds);
    if (!check.valid) {
      return {
        available: false,
        message: 'LLM explanation rejected — unsupported citation',
        reason: `Cited unsupported ID(s): ${check.invalidIds.join(', ')}`,
        explanation: null,
        citedIds: check.citedIds,
        fallbackExcerpt,
        procedures,
      };
    }

    return {
      available: true,
      model,
      explanation: text,
      citedIds: check.citedIds,
      fallbackExcerpt,
      procedures,
    };
  };
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 64 * 1024) {
        reject(new Error('Request body too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

export function startExplainServer(options = {}) {
  loadEnvFile();
  const port = Number(options.port ?? process.env.EXPLAIN_PORT ?? DEFAULT_PORT);
  const explain = createExplainHandler(options);

  const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'POST' && req.url === '/api/explain') {
      try {
        const payload = await readJsonBody(req);
        const result = await explain(payload);
        res.writeHead(200);
        res.end(JSON.stringify(result));
      } catch (error) {
        res.writeHead(400);
        res.end(
          JSON.stringify({
            available: false,
            message: 'Bad request',
            reason: error instanceof Error ? error.message : 'Invalid request',
          })
        );
      }
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`ORBITAL explain server listening on http://127.0.0.1:${port}/api/explain`);
  });

  return server;
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  startExplainServer();
}
