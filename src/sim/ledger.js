// Pure JS coordination audit ledger using Web Crypto (ECDSA P-256, SHA-256).
// Demo key pairs are generated in memory only and never persisted.
// No blockchain network or external dependencies.

export const LEDGER_EVENT_TYPES = new Set([
  'AWARD',
  'CONFIRM',
  'APPROVED',
  'REJECTED',
  'APPLIED',
  'PROVISIONAL_CLAIM',
  'RECONCILED',
]);

const GENESIS_HASH = 'GENESIS';
const encoder = new TextEncoder();

export function isWebCryptoAvailable() {
  const subtle = globalThis.crypto?.subtle;
  return Boolean(
    subtle &&
      typeof subtle.generateKey === 'function' &&
      typeof subtle.sign === 'function' &&
      typeof subtle.verify === 'function' &&
      typeof subtle.digest === 'function'
  );
}

function canonicalStringify(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(canonicalStringify).join(',')}]`;
  }
  const keys = Object.keys(value).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalStringify(value[k])}`).join(',')}}`;
}

function toHex(buffer) {
  const bytes = new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function fromBase64(str) {
  const binary = atob(str);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function computeEntryHash(payload) {
  const data = encoder.encode(canonicalStringify(payload));
  const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
  return toHex(digest);
}

async function generateDemoKeyPair() {
  return globalThis.crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign', 'verify']
  );
}

async function signHash(privateKey, hashHex) {
  const sig = await globalThis.crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    privateKey,
    encoder.encode(hashHex)
  );
  return toBase64(sig);
}

async function verifySignature(publicKey, hashHex, signatureB64) {
  try {
    const sigBytes = fromBase64(signatureB64);
    return await globalThis.crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      publicKey,
      sigBytes,
      encoder.encode(hashHex)
    );
  } catch {
    return false;
  }
}

export async function verifyChain(actor, entries, publicKey) {
  if (!isWebCryptoAvailable()) {
    return {
      available: false,
      valid: false,
      actor,
      entryCount: entries.length,
      failedIndex: -1,
      failedSeq: null,
      reason: 'Web Crypto API unavailable (requires HTTPS or localhost)',
    };
  }

  if (!publicKey && entries.length > 0) {
    return {
      available: true,
      valid: false,
      actor,
      entryCount: entries.length,
      failedIndex: 0,
      failedSeq: entries[0].seq,
      reason: `Missing public key for ${actor}`,
    };
  }

  let expectedPrevHash = GENESIS_HASH;

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const expectedSeq = i + 1;

    if (entry.seq !== expectedSeq) {
      return {
        available: true,
        valid: false,
        actor,
        entryCount: entries.length,
        failedIndex: i,
        failedSeq: entry.seq,
        reason: `Sequence break at index ${i}: expected #${expectedSeq}, found #${entry.seq}`,
      };
    }

    if (entry.prevHash !== expectedPrevHash) {
      return {
        available: true,
        valid: false,
        actor,
        entryCount: entries.length,
        failedIndex: i,
        failedSeq: entry.seq,
        reason: `Broken prevHash link at ${actor} #${entry.seq}`,
      };
    }

    const recomputedHash = await computeEntryHash({
      seq: entry.seq,
      timestamp: entry.timestamp,
      actor: entry.actor,
      event: entry.event,
      prevHash: entry.prevHash,
    });

    if (recomputedHash !== entry.hash) {
      return {
        available: true,
        valid: false,
        actor,
        entryCount: entries.length,
        failedIndex: i,
        failedSeq: entry.seq,
        reason: `Hash mismatch at ${actor} #${entry.seq} (data altered)`,
      };
    }

    const sigOk = await verifySignature(publicKey, entry.hash, entry.signature);
    if (!sigOk) {
      return {
        available: true,
        valid: false,
        actor,
        entryCount: entries.length,
        failedIndex: i,
        failedSeq: entry.seq,
        reason: `Invalid ECDSA signature at ${actor} #${entry.seq}`,
      };
    }

    expectedPrevHash = entry.hash;
  }

  return {
    available: true,
    valid: true,
    actor,
    entryCount: entries.length,
    failedIndex: -1,
    failedSeq: null,
    reason: `Verified ${entries.length} entries`,
  };
}

export function cloneChainsSnapshot(chains) {
  const copy = {};
  for (const [actor, entries] of Object.entries(chains)) {
    copy[actor] = entries.map((entry) => ({
      ...entry,
      event: { ...entry.event },
    }));
  }
  return copy;
}

export function tamperCopy(chains, targetActor = null, targetIndex = 0) {
  const copy = cloneChainsSnapshot(chains);
  const actors = Object.keys(copy)
    .filter((actor) => copy[actor].length > 0)
    .sort();
  if (actors.length === 0) return { tampered: null, chains: copy };

  const actor = targetActor && copy[targetActor]?.length > 0 ? targetActor : actors[0];
  const idx = Math.min(Math.max(0, targetIndex), copy[actor].length - 1);
  copy[actor][idx].event.reason = `${copy[actor][idx].event.reason} [TAMPERED]`;

  return {
    tampered: { actor, seq: copy[actor][idx].seq, index: idx },
    chains: copy,
  };
}

export function createAuditLedger() {
  const keyPairs = new Map();
  const chains = new Map();
  const pending = new Set();
  const tailByActor = new Map();
  let mergedEntries = [];
  let generation = 0;

  async function ensureKeyPair(actor) {
    if (!keyPairs.has(actor)) {
      keyPairs.set(actor, await generateDemoKeyPair());
    }
    return keyPairs.get(actor);
  }

  function recordEvent(message) {
    if (!message || !LEDGER_EVENT_TYPES.has(message.type)) return null;
    if (!isWebCryptoAvailable()) return null;

    const actor = message.from ?? 'UNKNOWN';
    if (!chains.has(actor)) chains.set(actor, []);

    const taskGeneration = generation;
    const prevTask = tailByActor.get(actor) ?? Promise.resolve();
    const task = prevTask
      .then(async () => {
        if (taskGeneration !== generation) return;
        const kp = await ensureKeyPair(actor);
        if (taskGeneration !== generation) return;
        const list = chains.get(actor);
        if (!list) return;
        const seq = list.length + 1;
        const prevHash = list.length === 0 ? GENESIS_HASH : list[list.length - 1].hash;
        const timestamp = Number((message.time ?? 0).toFixed(3));
        const event = {
          type: message.type,
          from: message.from,
          to: message.to,
          reason: message.reason ?? '',
        };
        if (message.taskId !== undefined) event.taskId = message.taskId;
        if (message.manoeuvreId !== undefined) event.manoeuvreId = message.manoeuvreId;
        if (message.version !== undefined) event.version = message.version;

        const hash = await computeEntryHash({ seq, timestamp, actor, event, prevHash });
        const signature = await signHash(kp.privateKey, hash);
        if (taskGeneration !== generation) return;
        list.push({ seq, timestamp, actor, event, prevHash, hash, signature });
      })
      .finally(() => {
        pending.delete(task);
      });

    pending.add(task);
    tailByActor.set(actor, task);
    return task;
  }

  async function flush() {
    while (pending.size > 0) {
      await Promise.all(Array.from(pending));
    }
  }

  function getChainsSnapshot() {
    const out = {};
    for (const [actor, entries] of chains.entries()) {
      out[actor] = entries.map((entry) => ({
        ...entry,
        event: { ...entry.event },
      }));
    }
    return out;
  }

  function getMergedView() {
    if (mergedEntries.length > 0) {
      return mergedEntries.map((entry) => ({ ...entry, event: { ...entry.event } }));
    }
    const all = [];
    for (const entries of chains.values()) {
      for (const entry of entries) {
        all.push({ ...entry, event: { ...entry.event } });
      }
    }
    all.sort((a, b) => {
      if (a.timestamp !== b.timestamp) return a.timestamp - b.timestamp;
      const cmp = a.actor.localeCompare(b.actor);
      return cmp !== 0 ? cmp : a.seq - b.seq;
    });
    return all;
  }

  async function verifyAll(overrideChains = null) {
    if (!isWebCryptoAvailable()) {
      return {
        available: false,
        valid: false,
        results: [],
        failures: [],
        reason: 'Web Crypto API unavailable (requires HTTPS or localhost)',
      };
    }

    await flush();
    const target = overrideChains ?? getChainsSnapshot();
    const actors = Object.keys(target).sort();
    const results = [];

    for (const actor of actors) {
      const publicKey = keyPairs.get(actor)?.publicKey ?? null;
      results.push(await verifyChain(actor, target[actor], publicKey));
    }

    const failures = results.filter((r) => !r.valid);
    return {
      available: true,
      valid: failures.length === 0,
      results,
      failures,
      reason:
        failures.length === 0
          ? `Verified ${results.length} chain(s)`
          : failures.map((f) => f.reason).join('; '),
    };
  }

  async function mergeViews() {
    await flush();
    const verification = await verifyAll();
    const combined = [];
    for (const entries of chains.values()) {
      for (const entry of entries) {
        combined.push({ ...entry, event: { ...entry.event } });
      }
    }
    combined.sort((a, b) => {
      if (a.timestamp !== b.timestamp) return a.timestamp - b.timestamp;
      const cmp = a.actor.localeCompare(b.actor);
      return cmp !== 0 ? cmp : a.seq - b.seq;
    });
    mergedEntries = combined;
    return {
      verification,
      entries: getMergedView(),
    };
  }

  function reset() {
    // Bump generation so any in-flight async signing ops discard their result cleanly.
    generation += 1;
    chains.clear();
    tailByActor.clear();
    mergedEntries = [];
    pending.clear();
  }

  return {
    available: isWebCryptoAvailable(),
    recordEvent,
    flush,
    getChainsSnapshot,
    getMergedView,
    verifyAll,
    mergeViews,
    reset,
    getPublicKey: (actor) => keyPairs.get(actor)?.publicKey ?? null,
  };
}
