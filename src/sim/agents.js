// Pure JS Contract Net satellite agents, negotiation, and mission coordination
// (no React, Three.js, or LLM). Each agent sees only its own state and messages it receives.

import { detectConjunctions } from './simulation.js';
import { proposeAvoidanceManoeuvres, validateManoeuvre } from './validator.js';
import { createMessageBus, getSatelliteGroup } from './messageBus.js';
import { createAuditLedger } from './ledger.js';

export const NEGOTIATION_TIMEOUT_SECONDS = 4;
export const HEARTBEAT_INTERVAL_SECONDS = 1;
export const LEASE_DURATION_SECONDS = 4;
export const MIN_FUEL_TO_BID = 40;
export const MIN_BATTERY_TO_BID = 35;
export const MAX_INCLINATION_DELTA_DEG = 35;

export const INITIAL_MISSIONS = [
  {
    id: 'OBS-01',
    name: 'Coastal Flood Watch',
    priority: 'High',
    ownerId: 'SAT-07',
    preferredInclinationDeg: 52,
  },
  {
    id: 'OBS-02',
    name: 'Polar Ice Survey',
    priority: 'Medium',
    ownerId: 'SAT-02',
    preferredInclinationDeg: 52,
  },
  {
    id: 'OBS-03',
    name: 'Thermal Grid Check',
    priority: 'Low',
    ownerId: 'SAT-11',
    preferredInclinationDeg: 80,
  },
];

function createAgent(id, assignedMissionIds) {
  let ownState = null;
  const inbox = [];
  const missions = new Set(assignedMissionIds);
  const peerKnowledge = new Map();

  return {
    id,
    group: getSatelliteGroup(id),
    updateState(satState) {
      // Agent only stores a shallow copy of its own state (including its own circular orbit params).
      ownState = satState
        ? {
            id: satState.id,
            planeName: satState.planeName,
            inclinationDeg: satState.inclinationDeg,
            raanDeg: satState.raanDeg,
            radius: satState.radius,
            speed: satState.speed,
            initialPhase: satState.initialPhase,
            fuel: satState.fuel,
            battery: satState.battery,
            status: satState.status,
          }
        : null;
    },
    getOwnState() {
      return ownState;
    },
    recordPeerState(peerId, state, timestamp) {
      peerKnowledge.set(peerId, { state: { ...state }, timestamp });
    },
    getPeerKnowledge() {
      return new Map(peerKnowledge);
    },
    getAssignedMissions() {
      return Array.from(missions);
    },
    receiveMessage(message) {
      inbox.push(message);
    },
    getInbox() {
      return inbox.slice();
    },
    evaluateAnnouncement(announcement) {
      if (!ownState) {
        return {
          type: 'REJECT',
          reason: 'Own state unavailable',
        };
      }

      if (ownState.status === 'Alert') {
        return {
          type: 'REJECT',
          reason: 'Satellite currently threatened',
        };
      }

      const lowFuel = ownState.fuel < MIN_FUEL_TO_BID;
      const lowBattery = ownState.battery < MIN_BATTERY_TO_BID;
      if (lowFuel || lowBattery) {
        const parts = [];
        if (lowFuel) parts.push(`fuel ${ownState.fuel}% < ${MIN_FUEL_TO_BID}%`);
        if (lowBattery) parts.push(`battery ${ownState.battery}% < ${MIN_BATTERY_TO_BID}%`);
        return {
          type: 'REJECT',
          reason: `Low resources (${parts.join(', ')})`,
        };
      }

      const incDiff = Math.abs(ownState.inclinationDeg - announcement.preferredInclinationDeg);
      if (incDiff > MAX_INCLINATION_DELTA_DEG) {
        return {
          type: 'REJECT',
          reason: `Inclination ${ownState.inclinationDeg}° cannot cover target (${announcement.preferredInclinationDeg}°)`,
        };
      }

      const workload = missions.size;
      const coverage = Math.max(0, 1 - incDiff / 45);
      const score =
        0.35 * (ownState.fuel / 100) +
        0.35 * (ownState.battery / 100) +
        0.2 * coverage -
        0.25 * workload;

      const roundedScore = Number(score.toFixed(4));
      return {
        type: 'BID',
        score: roundedScore,
        fuel: ownState.fuel,
        battery: ownState.battery,
        workload,
        coverage: Number(coverage.toFixed(2)),
        reason: `Score ${roundedScore.toFixed(2)} (fuel ${ownState.fuel}%, bat ${ownState.battery}%, load ${workload}, cov ${Math.round(coverage * 100)}%)`,
      };
    },
    acceptAward(taskId) {
      missions.add(taskId);
    },
    releaseTask(taskId) {
      missions.delete(taskId);
    },
    reset(initialMissionIds) {
      ownState = null;
      inbox.length = 0;
      peerKnowledge.clear();
      missions.clear();
      initialMissionIds.forEach((m) => missions.add(m));
    },
  };
}

function cloneMissions(missionDefs) {
  return missionDefs.map((m) => ({
    ...m,
    version: 1,
    leaseExpiresAt: LEASE_DURATION_SECONDS,
    provisionalClaims: [],
  }));
}

export function createAgentCoordinator(options = {}) {
  const timeoutSeconds = options.timeoutSeconds ?? NEGOTIATION_TIMEOUT_SECONDS;
  const replyIntervalSeconds = options.replyIntervalSeconds ?? 0.1;
  const leaseDurationSeconds = options.leaseDurationSeconds ?? LEASE_DURATION_SECONDS;
  const heartbeatIntervalSeconds = options.heartbeatIntervalSeconds ?? HEARTBEAT_INTERVAL_SECONDS;
  const missionDefs = options.missions ?? INITIAL_MISSIONS;
  const proposeFn = options.proposeManoeuvres ?? proposeAvoidanceManoeuvres;

  const messageBus = createMessageBus();
  const ledger = options.ledger ?? createAuditLedger();
  let missions = cloneMissions(missionDefs);
  const agents = new Map();
  const messageLog = [];
  const handledIncidents = new Set();
  const pendingReplies = [];
  let orbitOverrides = {};
  let fuelDeductions = {};
  let manoeuvreResult = null;
  let activeNegotiation = null;
  let lastNegotiation = null;
  let lastHeartbeatAt = -Infinity;
  let lastSimTime = 0;
  let seq = 0;

  function reconcileMissions() {
    // Guarantee every mission has exactly one owner across mission records and agent sets.
    for (const mission of missions) {
      for (const agent of agents.values()) {
        if (agent.id === mission.ownerId) {
          agent.acceptAward(mission.id);
        } else {
          agent.releaseTask(mission.id);
        }
      }
    }
  }

  function ensureAgents(satellites) {
    if (agents.size > 0) return;
    for (const sat of satellites) {
      const owned = missions.filter((m) => m.ownerId === sat.id).map((m) => m.id);
      agents.set(sat.id, createAgent(sat.id, owned));
    }
  }

  function recordMessage(msg) {
    const entry = { id: ++seq, ...msg };
    messageLog.push(entry);
    ledger.recordEvent(entry);

    const recipientIds = Array.from(agents.keys());
    messageBus.send(entry, recipientIds, (targetId, deliveredMsg) => {
      agents.get(targetId)?.receiveMessage(deliveredMsg);
    });

    return entry;
  }

  function broadcastHeartbeats(simTime) {
    if (simTime - lastHeartbeatAt < heartbeatIntervalSeconds - 1e-9) return;
    lastHeartbeatAt = simTime;

    const recipientIds = Array.from(agents.keys());
    for (const sender of agents.values()) {
      const state = sender.getOwnState();
      if (!state) continue;

      const hb = {
        time: simTime,
        type: 'HEARTBEAT',
        from: sender.id,
        to: 'ALL',
        state,
      };
      messageBus.send(hb, recipientIds, (targetId, msg) => {
        agents.get(targetId)?.recordPeerState(msg.from, msg.state, simTime);
      });

      // Keep self-knowledge fresh for onboard validator checks.
      sender.recordPeerState(sender.id, state, simTime);

      // Renew leases for missions owned by healthy, active sender.
      for (const mission of missions) {
        if (mission.ownerId === sender.id && !messageBus.isPartitioned()) {
          mission.leaseExpiresAt = simTime + leaseDurationSeconds;
        }
      }
    }
  }

  function evaluateProvisionalClaims(simTime) {
    if (!messageBus.isPartitioned()) return;

    for (const mission of missions) {
      if (simTime < mission.leaseExpiresAt - 1e-9) continue;
      const ownerGroup = getSatelliteGroup(mission.ownerId);
      const otherGroup = ownerGroup === 'A' ? 'B' : 'A';

      if (mission.provisionalClaims.some((c) => c.group === otherGroup)) continue;

      // Pick lowest-ID healthy eligible satellite in the unreachable group.
      const candidates = Array.from(agents.values())
        .filter((agent) => {
          if (getSatelliteGroup(agent.id) !== otherGroup) return false;
          const st = agent.getOwnState();
          return (
            st &&
            st.status !== 'Alert' &&
            st.fuel >= MIN_FUEL_TO_BID &&
            st.battery >= MIN_BATTERY_TO_BID
          );
        })
        .sort((a, b) => a.id.localeCompare(b.id));

      if (candidates.length === 0) continue;
      const claimant = candidates[0];
      const claimVersion = mission.version + 1;
      const reason = `Owner ${mission.ownerId} (Group ${ownerGroup}) unreachable past lease T+${mission.leaseExpiresAt.toFixed(1)}s; Group ${otherGroup} provisional claim (v${claimVersion})`;

      mission.provisionalClaims.push({
        ownerId: claimant.id,
        group: otherGroup,
        version: claimVersion,
        claimedAt: simTime,
        reason,
      });
      claimant.acceptAward(mission.id);

      recordMessage({
        time: simTime,
        type: 'PROVISIONAL_CLAIM',
        from: claimant.id,
        to: 'ALL',
        taskId: mission.id,
        version: claimVersion,
        reason,
      });
      recordMessage({
        time: simTime,
        type: 'CONFLICT',
        from: claimant.id,
        to: 'ALL',
        taskId: mission.id,
        reason: `Dual ownership on ${mission.id}: ${mission.ownerId} (v${mission.version}) and ${claimant.id} (v${claimVersion})`,
      });
    }
  }

  function resolveConflicts(simTime) {
    for (const mission of missions) {
      if (mission.provisionalClaims.length === 0) continue;

      const originalOwner = agents.get(mission.ownerId);
      const originalState = originalOwner?.getOwnState();
      const originalHealthy =
        originalState &&
        originalState.status === 'Nominal' &&
        originalState.fuel >= MIN_FUEL_TO_BID &&
        originalState.battery >= MIN_BATTERY_TO_BID;

      const contenders = [
        { ownerId: mission.ownerId, version: mission.version, isOriginal: true },
        ...mission.provisionalClaims.map((c) => ({
          ownerId: c.ownerId,
          version: c.version,
          isOriginal: false,
        })),
      ];

      let winner;
      let rule;
      if (originalHealthy) {
        winner = contenders[0];
        rule = `original healthy owner ${winner.ownerId} kept ${mission.id}`;
      } else {
        contenders.sort((a, b) => {
          if (b.version !== a.version) return b.version - a.version;
          return a.ownerId.localeCompare(b.ownerId);
        });
        winner = contenders[0];
        rule = `highest version v${winner.version}, tie-break lowest ID → ${winner.ownerId}`;
      }

      const maxVersion = Math.max(...contenders.map((c) => c.version));
      mission.previousOwnerId =
        mission.ownerId !== winner.ownerId ? mission.ownerId : mission.previousOwnerId;
      mission.ownerId = winner.ownerId;
      mission.version = maxVersion + 1;
      mission.leaseExpiresAt = simTime + leaseDurationSeconds;
      mission.provisionalClaims = [];

      reconcileMissions();

      recordMessage({
        time: simTime,
        type: 'RECONCILED',
        from: winner.ownerId,
        to: 'ALL',
        taskId: mission.id,
        version: mission.version,
        reason: `Resolved ${mission.id} (${rule}; now v${mission.version})`,
      });
    }
  }

  function disconnect(simTime = lastSimTime) {
    if (messageBus.isPartitioned()) return getState();
    messageBus.setPartitioned(true);
    // Mark current leases relative to disconnect so expiry is predictable.
    for (const mission of missions) {
      mission.leaseExpiresAt = simTime + leaseDurationSeconds;
    }
    recordMessage({
      time: simTime,
      type: 'PARTITION',
      from: 'BUS',
      to: 'ALL',
      reason: 'Communication link lost — split into Group A (SAT-01–06) and Group B (SAT-07–12)',
    });
    return getState();
  }

  function reconnect(simTime = lastSimTime) {
    if (!messageBus.isPartitioned()) return getState();
    messageBus.setPartitioned(false);
    recordMessage({
      time: simTime,
      type: 'RECONNECT',
      from: 'BUS',
      to: 'ALL',
      reason: 'Communication link restored — reconciling mission ownership',
    });
    resolveConflicts(simTime);
    ledger.mergeViews();
    lastHeartbeatAt = -Infinity;
    broadcastHeartbeats(simTime);
    return getState();
  }

  function runAvoidanceValidation(satelliteId, incidentId, simTime, snapshot) {
    const satState = snapshot.satellites.find((s) => s.id === satelliteId);
    const currentFuel = satState ? satState.fuel : undefined;
    const candidates = proposeFn(satelliteId);
    const evaluations = [];

    for (const candidate of candidates) {
      recordMessage({
        time: simTime,
        incidentId,
        type: 'PROPOSE',
        from: satelliteId,
        to: 'VALIDATOR',
        manoeuvreId: candidate.id,
        reason: `${candidate.id} ${candidate.label} (fuel cost ${candidate.fuelCost}%, simplified simulated)`,
      });

      const agent = agents.get(satelliteId);
      const verdict = validateManoeuvre(satelliteId, candidate, simTime, {
        orbitOverrides,
        currentFuel,
        partitioned: messageBus.isPartitioned(),
        peerKnowledge: agent ? agent.getPeerKnowledge() : null,
      });
      evaluations.push({ candidate, verdict });

      recordMessage({
        time: simTime,
        incidentId,
        type: verdict.approved ? 'APPROVED' : 'REJECTED',
        from: 'VALIDATOR',
        to: satelliteId,
        manoeuvreId: candidate.id,
        reason: `${candidate.id} ${verdict.reason}`,
      });
    }

    const approvedList = evaluations
      .filter((entry) => entry.verdict.approved)
      .sort((a, b) => a.candidate.fuelCost - b.candidate.fuelCost);

    if (approvedList.length === 0) {
      manoeuvreResult = {
        incidentId,
        satelliteId,
        status: 'NO_SAFE_MANOEUVRE',
        selected: null,
        fuelDeducted: 0,
        threatCleared: false,
        evaluations,
        reason: 'No safe manoeuvre — orbit unchanged',
      };
      recordMessage({
        time: simTime,
        incidentId,
        type: 'NO_SAFE_MANOEUVRE',
        from: 'VALIDATOR',
        to: 'ALL',
        reason: manoeuvreResult.reason,
      });
      return;
    }

    const { candidate: chosen, verdict: chosenVerdict } = approvedList[0];
    orbitOverrides = { ...orbitOverrides, [satelliteId]: chosen.delta };
    fuelDeductions = {
      ...fuelDeductions,
      [satelliteId]: (fuelDeductions[satelliteId] ?? 0) + chosen.fuelCost,
    };

    recordMessage({
      time: simTime,
      incidentId,
      type: 'APPLIED',
      from: satelliteId,
      to: 'ALL',
      manoeuvreId: chosen.id,
      reason: `Applied ${chosen.id} ${chosen.label}; fuel deducted ${chosen.fuelCost}% (simplified simulated)`,
    });

    const postAlerts = detectConjunctions(simTime, { orbitOverrides });
    const threatCleared = !postAlerts.some((a) => a.satelliteId === satelliteId);

    manoeuvreResult = {
      incidentId,
      satelliteId,
      status: 'APPLIED',
      selected: chosen,
      verdict: chosenVerdict,
      fuelDeducted: chosen.fuelCost,
      threatCleared,
      evaluations,
      reason: threatCleared
        ? `Threat cleared after ${chosen.id} (min ${chosenVerdict.minDistance.toFixed(3)} u)`
        : `Threat remains after ${chosen.id}`,
    };

    recordMessage({
      time: simTime,
      incidentId,
      type: threatCleared ? 'THREAT_CLEARED' : 'NO_SAFE_MANOEUVRE',
      from: 'VALIDATOR',
      to: 'ALL',
      manoeuvreId: chosen.id,
      reason: manoeuvreResult.reason,
    });
  }

  function closeNegotiation(simTime, snapshot) {
    if (!activeNegotiation) return;
    const neg = activeNegotiation;
    const initiator = agents.get(neg.initiatorId);

    const validBids = neg.bids.slice().sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.from.localeCompare(b.from);
    });

    if (validBids.length === 0) {
      neg.status = 'NO_BIDDER';
      neg.closedAt = simTime;
      neg.reason = 'No eligible bids received before timeout';
      recordMessage({
        time: simTime,
        incidentId: neg.incidentId,
        type: 'NO_BIDDER',
        from: neg.initiatorId,
        to: 'ALL',
        taskId: neg.taskId,
        reason: neg.reason,
      });
    } else {
      const winner = validBids[0];
      neg.status = 'AWARDED';
      neg.winnerId = winner.from;
      neg.winningScore = winner.score;
      neg.closedAt = simTime;
      neg.reason = `Highest bid ${winner.score.toFixed(2)} (${winner.reason})`;

      recordMessage({
        time: simTime,
        incidentId: neg.incidentId,
        type: 'AWARD',
        from: neg.initiatorId,
        to: winner.from,
        taskId: neg.taskId,
        score: winner.score,
        reason: `Awarded ${neg.taskId} to ${winner.from} (score ${winner.score.toFixed(2)})`,
      });

      const winningAgent = agents.get(winner.from);
      if (winningAgent) winningAgent.acceptAward(neg.taskId);
      if (initiator) initiator.releaseTask(neg.taskId);

      const mission = missions.find((m) => m.id === neg.taskId);
      if (mission) {
        mission.ownerId = winner.from;
        mission.previousOwnerId = neg.initiatorId;
        mission.version += 1;
        mission.leaseExpiresAt = simTime + leaseDurationSeconds;
      }

      reconcileMissions();

      recordMessage({
        time: simTime,
        incidentId: neg.incidentId,
        type: 'CONFIRM',
        from: winner.from,
        to: neg.initiatorId,
        taskId: neg.taskId,
        reason: `Accepted ${neg.taskId} (${neg.taskName}, ${neg.priority} priority)`,
      });

      // After handover award, initiator proposes candidate avoidance manoeuvres for validation.
      if (snapshot) {
        runAvoidanceValidation(neg.initiatorId, neg.incidentId, simTime, snapshot);
      }
    }

    lastNegotiation = {
      ...neg,
      bids: neg.bids.slice(),
      rejections: neg.rejections.slice(),
    };
    activeNegotiation = null;
  }

  function step(snapshot) {
    ensureAgents(snapshot.satellites);

    // Update each agent with ONLY its own state
    for (const sat of snapshot.satellites) {
      const agent = agents.get(sat.id);
      if (agent) agent.updateState(sat);
    }

    const simTime = snapshot.simTime;
    lastSimTime = simTime;

    broadcastHeartbeats(simTime);
    evaluateProvisionalClaims(simTime);

    // Trigger at most one negotiation per incident when SAT-07 is threatened
    if (!activeNegotiation) {
      for (const alert of snapshot.alerts) {
        if (alert.satelliteId !== 'SAT-07') continue;
        const incidentId = `${alert.satelliteId}:${alert.debrisId}:${Math.round(alert.tcaTime)}`;
        if (handledIncidents.has(incidentId)) continue;

        const initiator = agents.get(alert.satelliteId);
        const ownedMissionIds = initiator ? initiator.getAssignedMissions() : [];
        if (ownedMissionIds.length === 0) continue;

        // Pick highest-priority observation task held by the threatened satellite
        const priorityRank = { High: 3, Medium: 2, Low: 1 };
        const ownedMissions = ownedMissionIds
          .map((id) => missions.find((m) => m.id === id))
          .filter(Boolean)
          .sort((a, b) => (priorityRank[b.priority] ?? 0) - (priorityRank[a.priority] ?? 0));

        const task = ownedMissions[0];
        if (!task) continue;

        handledIncidents.add(incidentId);

        const announce = recordMessage({
          time: simTime,
          incidentId,
          type: 'ANNOUNCE',
          from: alert.satelliteId,
          to: 'ALL',
          taskId: task.id,
          taskName: task.name,
          priority: task.priority,
          preferredInclinationDeg: task.preferredInclinationDeg,
          reason: `Threat ${alert.debrisId} (min ${alert.distance.toFixed(3)} u, TCA ${alert.timeToClosestApproach.toFixed(1)}s); requesting handover`,
        });

        const peers = Array.from(agents.values())
          .filter((a) => a.id !== alert.satelliteId)
          .sort((a, b) => a.id.localeCompare(b.id));

        activeNegotiation = {
          incidentId,
          initiatorId: alert.satelliteId,
          taskId: task.id,
          taskName: task.name,
          priority: task.priority,
          startedAt: simTime,
          deadline: simTime + timeoutSeconds,
          expectedReplies: peers.length,
          receivedReplies: 0,
          bids: [],
          rejections: [],
          status: 'OPEN',
          winnerId: null,
          reason: 'Awaiting peer bids',
        };

        // Each peer evaluates the announcement locally using only its own state
        peers.forEach((peer, index) => {
          const decision = peer.evaluateAnnouncement(announce);
          const deliverAt = simTime + (index + 1) * replyIntervalSeconds;
          pendingReplies.push({
            incidentId,
            deliverAt,
            from: peer.id,
            to: alert.satelliteId,
            taskId: task.id,
            decision,
          });
        });
        break;
      }
    }

    // Deliver any peer replies that have arrived by simTime
    if (activeNegotiation) {
      for (let i = pendingReplies.length - 1; i >= 0; i--) {
        const reply = pendingReplies[i];
        if (reply.incidentId !== activeNegotiation.incidentId) continue;
        if (reply.deliverAt > simTime + 1e-9) continue;

        pendingReplies.splice(i, 1);
        activeNegotiation.receivedReplies += 1;

        if (reply.decision.type === 'BID') {
          const msg = recordMessage({
            time: simTime,
            incidentId: reply.incidentId,
            type: 'BID',
            from: reply.from,
            to: reply.to,
            taskId: reply.taskId,
            score: reply.decision.score,
            reason: reply.decision.reason,
          });
          activeNegotiation.bids.push(msg);
        } else {
          const msg = recordMessage({
            time: simTime,
            incidentId: reply.incidentId,
            type: 'REJECT',
            from: reply.from,
            to: reply.to,
            taskId: reply.taskId,
            reason: reply.decision.reason,
          });
          activeNegotiation.rejections.push(msg);
        }
      }

      const timedOut = simTime >= activeNegotiation.deadline - 1e-9;
      const allReplied = activeNegotiation.receivedReplies >= activeNegotiation.expectedReplies;
      if (allReplied || timedOut) {
        // Drop any undelivered replies after timeout
        for (let i = pendingReplies.length - 1; i >= 0; i--) {
          if (pendingReplies[i].incidentId === activeNegotiation.incidentId) {
            pendingReplies.splice(i, 1);
          }
        }
        closeNegotiation(simTime, snapshot);
      }
    }

    return getState();
  }

  function getSimOverrides() {
    return {
      orbitOverrides: { ...orbitOverrides },
      fuelDeductions: { ...fuelDeductions },
    };
  }

  function getState() {
    return {
      partitioned: messageBus.isPartitioned(),
      missions: missions.map((m) => ({
        ...m,
        provisionalClaims: m.provisionalClaims.map((c) => ({ ...c })),
      })),
      messages: messageLog.slice(),
      manoeuvre: manoeuvreResult ? { ...manoeuvreResult } : null,
      simOverrides: getSimOverrides(),
      negotiation: activeNegotiation
        ? { ...activeNegotiation, bids: activeNegotiation.bids.slice(), rejections: activeNegotiation.rejections.slice() }
        : lastNegotiation
          ? { ...lastNegotiation, bids: lastNegotiation.bids.slice(), rejections: lastNegotiation.rejections.slice() }
          : null,
    };
  }

  function reset() {
    messageBus.reset();
    ledger.reset();
    missions = cloneMissions(missionDefs);
    messageLog.length = 0;
    handledIncidents.clear();
    pendingReplies.length = 0;
    orbitOverrides = {};
    fuelDeductions = {};
    manoeuvreResult = null;
    activeNegotiation = null;
    lastNegotiation = null;
    lastHeartbeatAt = -Infinity;
    lastSimTime = 0;
    seq = 0;

    for (const [id, agent] of agents.entries()) {
      const owned = missions.filter((m) => m.ownerId === id).map((m) => m.id);
      agent.reset(owned);
    }
    return getState();
  }

  return {
    step,
    getState,
    getSimOverrides,
    disconnect,
    reconnect,
    isPartitioned: () => messageBus.isPartitioned(),
    reset,
    agents,
    messageBus,
    ledger,
  };
}
