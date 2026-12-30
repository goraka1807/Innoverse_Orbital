// Pure JS local BM25 keyword retrieval over SYNTHETIC mission procedures.
// Matches the markdown files in docs/knowledge/. Zero LLM, backend, or dependencies.
// Retrieval is strictly informational and never changes validator or negotiation decisions.

export const MIN_RETRIEVAL_SCORE = 0.55;

export const KNOWLEDGE_CHUNKS = [
  {
    docId: 'PROC-COL-01',
    title: 'Collision Response Procedure',
    section: 'Detection Threshold',
    synthetic: true,
    excerpt:
      'Conjunction screening scans all 12 satellites against all 6 synthetic debris objects over a 30-second look-ahead window in 0.25-second steps. An alert is raised whenever predicted minimum separation falls at or below the 0.25 u distance threshold.',
  },
  {
    docId: 'PROC-COL-01',
    title: 'Collision Response Procedure',
    section: 'Candidate Avoidance Manoeuvres',
    synthetic: true,
    excerpt:
      'After task handover is awarded, the threatened satellite proposes simplified, simulated circular-orbit changes: MN-01 (+0.12 u, fuel cost 6%), MN-02 (-0.28 u, fuel cost 10%), MN-03 (+0.34 u, fuel cost 14%), and MN-04 (-0.40 u, fuel cost 12%).',
  },
  {
    docId: 'PROC-COL-01',
    title: 'Collision Response Procedure',
    section: 'Validator Checks',
    synthetic: true,
    excerpt:
      'The deterministic onboard validator checks every candidate against all 6 debris objects and all 11 other satellites over the 30-second look-ahead window, plus the minimum fuel reserve (20% remaining after burn) and minimum orbit radius floor (1.75 u). Agents cannot override a validator verdict.',
  },
  {
    docId: 'PROC-COL-01',
    title: 'Collision Response Procedure',
    section: 'Partition Margin and Execution',
    synthetic: true,
    excerpt:
      'During a communication partition, unreachable satellites are predicted from their last-known circular orbit parameters. The required clearance margin grows by +0.001 u per second of peer data age, up to a 60s maximum age limit beyond which approval is withheld as stale data. Only the lowest-cost approved manoeuvre is applied and deducted from fuel. If no candidate passes, the system records No safe manoeuvre and leaves the orbit unchanged.',
  },
  {
    docId: 'PROC-HND-01',
    title: 'Task Handover Procedure',
    section: 'Trigger and Announcement',
    synthetic: true,
    excerpt:
      'When SAT-07 receives a distance-threshold alert while owning an observation mission (OBS-01), it initiates one Contract Net handover negotiation per incident. It broadcasts an ANNOUNCE message containing the task ID, name, priority, and preferred orbital inclination.',
  },
  {
    docId: 'PROC-HND-01',
    title: 'Task Handover Procedure',
    section: 'Bid Eligibility and Rejections',
    synthetic: true,
    excerpt:
      'Each peer evaluates the announcement using only its own local state. An agent rejects the request if it is currently threatened (Alert), lacks minimum resources (fuel < 40% or battery < 35%), or cannot cover the target inclination (delta > 35°). Rejections must include a clear reason.',
  },
  {
    docId: 'PROC-HND-01',
    title: 'Task Handover Procedure',
    section: 'Scoring and Award',
    synthetic: true,
    excerpt:
      'Eligible agents submit a BID scored as 0.35 * (fuel / 100) + 0.35 * (battery / 100) + 0.20 * coverage - 0.25 * workload. Bidding closes when all peers reply or after the 4s bounded timeout. The highest score wins (ties broken by lowest satellite ID), receiving an AWARD and replying with CONFIRM.',
  },
  {
    docId: 'PROC-HND-01',
    title: 'Task Handover Procedure',
    section: 'No Bidder and Single Ownership',
    synthetic: true,
    excerpt:
      'If zero eligible bids arrive before timeout, the initiator logs NO_BIDDER and retains the mission. When a handover completes, mission reconciliation enforces that every observation mission has exactly one active owner.',
  },
  {
    docId: 'PROC-COM-01',
    title: 'Communication Loss and Recovery Procedure',
    section: 'Message Bus Partition',
    synthetic: true,
    excerpt:
      'All agent messages pass through the message bus. When disconnected, the constellation splits into Group A (SAT-01–SAT-06) and Group B (SAT-07–SAT-12). Cross-group messages and heartbeats are blocked; agents keep only the last-known state and timestamp received from each unreachable peer.',
  },
  {
    docId: 'PROC-COM-01',
    title: 'Communication Loss and Recovery Procedure',
    section: 'Heartbeats and Lease Expiry',
    synthetic: true,
    excerpt:
      'Agents broadcast heartbeats every 1s to refresh peer state timestamps and renew ownership leases (4s duration). During a partition, cross-group leases stop renewing and expire once simTime reaches leaseExpiresAt.',
  },
  {
    docId: 'PROC-COM-01',
    title: 'Communication Loss and Recovery Procedure',
    section: 'Provisional Claim and Conflict',
    synthetic: true,
    excerpt:
      'When an owner is unreachable past lease expiry, the lowest-ID healthy eligible satellite in the other group may issue a PROVISIONAL_CLAIM with an incremented version number. A CONFLICT message is logged because the mission is temporarily owned by both groups.',
  },
  {
    docId: 'PROC-COM-01',
    title: 'Communication Loss and Recovery Procedure',
    section: 'Reconnect Reconciliation',
    synthetic: true,
    excerpt:
      'When communication is restored, conflicts resolve deterministically. A reachable, healthy original owner (Nominal, fuel >= 40%, battery >= 35%) retains the task. Otherwise the claimant with the highest version wins, breaking ties by lowest satellite ID. The winning record advances its version, clears provisional claims, renews the lease, and logs RECONCILED.',
  },
];

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'if', 'in',
  'is', 'it', 'of', 'on', 'or', 'that', 'the', 'this', 'to', 'with', 'when',
]);

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

// Precompute BM25 index statistics once.
const K1 = 1.2;
const B = 0.75;

const indexedDocs = KNOWLEDGE_CHUNKS.map((chunk) => {
  const tokens = tokenize(`${chunk.title} ${chunk.section} ${chunk.excerpt}`);
  const termFreq = new Map();
  for (const token of tokens) {
    termFreq.set(token, (termFreq.get(token) ?? 0) + 1);
  }
  return { chunk, tokens, termFreq, length: tokens.length };
});

const docCount = indexedDocs.length;
const avgDocLength =
  indexedDocs.reduce((sum, doc) => sum + doc.length, 0) / Math.max(1, docCount);

const docFreq = new Map();
for (const doc of indexedDocs) {
  for (const term of doc.termFreq.keys()) {
    docFreq.set(term, (docFreq.get(term) ?? 0) + 1);
  }
}

export function searchProcedures(query, options = {}) {
  const limit = options.limit ?? 3;
  const minScore = options.minScore ?? MIN_RETRIEVAL_SCORE;
  const queryTerms = tokenize(query);

  if (queryTerms.length === 0) {
    return { results: [], message: 'No matching procedure' };
  }

  const uniqueTerms = Array.from(new Set(queryTerms));
  const scored = [];

  for (const doc of indexedDocs) {
    let score = 0;
    for (const term of uniqueTerms) {
      const tf = doc.termFreq.get(term) ?? 0;
      if (tf === 0) continue;
      const df = docFreq.get(term) ?? 0;
      const idf = Math.log((docCount - df + 0.5) / (df + 0.5) + 1);
      const denom = tf + K1 * (1 - B + B * (doc.length / avgDocLength));
      score += idf * ((tf * (K1 + 1)) / denom);
    }

    if (score >= minScore) {
      scored.push({
        docId: doc.chunk.docId,
        title: doc.chunk.title,
        section: doc.chunk.section,
        excerpt: doc.chunk.excerpt,
        synthetic: true,
        score: Number(score.toFixed(3)),
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const results = scored.slice(0, limit);

  return {
    results,
    message: results.length === 0 ? 'No matching procedure' : null,
  };
}

const RELEVANT_TYPES = new Set([
  'ANNOUNCE',
  'AWARD',
  'CONFIRM',
  'NO_BIDDER',
  'PROPOSE',
  'APPROVED',
  'REJECTED',
  'APPLIED',
  'THREAT_CLEARED',
  'NO_SAFE_MANOEUVRE',
  'PARTITION',
  'RECONNECT',
  'PROVISIONAL_CLAIM',
  'CONFLICT',
  'RECONCILED',
]);

export function findProcedureForMessage(msg) {
  if (!msg || !RELEVANT_TYPES.has(msg.type)) return null;
  const query = `${msg.type.replace(/_/g, ' ')} ${msg.reason ?? ''}`;
  const response = searchProcedures(query, { limit: 1 });
  return response.results[0] ?? { notFound: true, message: 'No matching procedure' };
}
