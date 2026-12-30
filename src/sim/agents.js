// Pure JS Contract Net satellite agents and negotiation (no React, Three.js, or LLM).
// Each agent sees only its own satellite state and the messages it receives.

export const NEGOTIATION_TIMEOUT_SECONDS = 4;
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

  return {
    id,
    updateState(satState) {
      // Agent only stores a shallow copy of its own state.
      ownState = satState
        ? {
            id: satState.id,
            planeName: satState.planeName,
            inclinationDeg: satState.inclinationDeg,
            fuel: satState.fuel,
            battery: satState.battery,
            status: satState.status,
          }
        : null;
    },
    getOwnState() {
      return ownState;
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
      missions.clear();
      initialMissionIds.forEach((m) => missions.add(m));
    },
  };
}

function cloneMissions(missionDefs) {
  return missionDefs.map((m) => ({ ...m }));
}

export function createAgentCoordinator(options = {}) {
  const timeoutSeconds = options.timeoutSeconds ?? NEGOTIATION_TIMEOUT_SECONDS;
  const replyIntervalSeconds = options.replyIntervalSeconds ?? 0.1;
  const missionDefs = options.missions ?? INITIAL_MISSIONS;

  let missions = cloneMissions(missionDefs);
  const agents = new Map();
  const messageLog = [];
  const handledIncidents = new Set();
  const pendingReplies = [];
  let activeNegotiation = null;
  let lastNegotiation = null;
  let seq = 0;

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

    if (entry.to === 'ALL') {
      for (const agent of agents.values()) {
        if (agent.id !== entry.from) agent.receiveMessage(entry);
      }
    } else if (agents.has(entry.to)) {
      agents.get(entry.to).receiveMessage(entry);
    }

    return entry;
  }

  function closeNegotiation(simTime) {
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
      }

      recordMessage({
        time: simTime,
        incidentId: neg.incidentId,
        type: 'CONFIRM',
        from: winner.from,
        to: neg.initiatorId,
        taskId: neg.taskId,
        reason: `Accepted ${neg.taskId} (${neg.taskName}, ${neg.priority} priority)`,
      });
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
        closeNegotiation(simTime);
      }
    }

    return getState();
  }

  function getState() {
    return {
      missions: missions.map((m) => ({ ...m })),
      messages: messageLog.slice(),
      negotiation: activeNegotiation
        ? { ...activeNegotiation, bids: activeNegotiation.bids.slice(), rejections: activeNegotiation.rejections.slice() }
        : lastNegotiation
          ? { ...lastNegotiation, bids: lastNegotiation.bids.slice(), rejections: lastNegotiation.rejections.slice() }
          : null,
    };
  }

  function reset() {
    missions = cloneMissions(missionDefs);
    messageLog.length = 0;
    handledIncidents.clear();
    pendingReplies.length = 0;
    activeNegotiation = null;
    lastNegotiation = null;
    seq = 0;

    for (const [id, agent] of agents.entries()) {
      const owned = missions.filter((m) => m.ownerId === id).map((m) => m.id);
      agent.reset(owned);
    }
    return getState();
  }

  return { step, getState, reset, agents };
}
