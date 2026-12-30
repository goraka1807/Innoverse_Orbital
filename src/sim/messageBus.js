// Pure JS message bus with deterministic Group A / Group B partition support.
// No React, Three.js, or external dependencies.

export const GROUP_A_IDS = new Set([
  'SAT-01',
  'SAT-02',
  'SAT-03',
  'SAT-04',
  'SAT-05',
  'SAT-06',
]);

export const GROUP_B_IDS = new Set([
  'SAT-07',
  'SAT-08',
  'SAT-09',
  'SAT-10',
  'SAT-11',
  'SAT-12',
]);

export function getSatelliteGroup(satelliteId) {
  if (GROUP_A_IDS.has(satelliteId)) return 'A';
  if (GROUP_B_IDS.has(satelliteId)) return 'B';
  return null;
}

export function createMessageBus() {
  let partitioned = false;
  const blockedLog = [];

  function setPartitioned(next) {
    partitioned = Boolean(next);
  }

  function isPartitioned() {
    return partitioned;
  }

  function canCommunicate(fromId, toId) {
    if (fromId === toId) return true;
    // Onboard validator is local to the satellite.
    if (fromId === 'VALIDATOR' || toId === 'VALIDATOR') return true;
    if (!partitioned) return true;
    return getSatelliteGroup(fromId) === getSatelliteGroup(toId);
  }

  function send(message, recipientIds, deliverFn) {
    const delivered = [];
    const blocked = [];

    const targets =
      message.to === 'ALL'
        ? recipientIds.filter((id) => id !== message.from)
        : [message.to];

    for (const targetId of targets) {
      if (canCommunicate(message.from, targetId)) {
        delivered.push(targetId);
        deliverFn(targetId, message);
      } else {
        blocked.push(targetId);
      }
    }

    if (blocked.length > 0) {
      blockedLog.push({
        time: message.time,
        type: message.type,
        from: message.from,
        blocked: blocked.slice(),
      });
    }

    return { delivered, blocked };
  }

  function getBlockedLog() {
    return blockedLog.slice();
  }

  function reset() {
    partitioned = false;
    blockedLog.length = 0;
  }

  return {
    setPartitioned,
    isPartitioned,
    canCommunicate,
    send,
    getBlockedLog,
    reset,
  };
}

// Returns sparse link pairs for clean 3D visualization.
export function getCommunicationLinks(satelliteIds, partitioned) {
  const links = [];
  const groupA = satelliteIds.filter((id) => getSatelliteGroup(id) === 'A').sort();
  const groupB = satelliteIds.filter((id) => getSatelliteGroup(id) === 'B').sort();

  const connectRing = (ids, group) => {
    for (let i = 0; i < ids.length; i++) {
      links.push({ from: ids[i], to: ids[(i + 1) % ids.length], group });
    }
  };

  if (partitioned) {
    connectRing(groupA, 'A');
    connectRing(groupB, 'B');
  } else {
    connectRing(groupA, 'ALL');
    connectRing(groupB, 'ALL');
    // Bridge links across Group A and Group B when connected.
    if (groupA.length > 0 && groupB.length > 0) {
      links.push({ from: groupA[0], to: groupB[0], group: 'BRIDGE' });
      links.push({ from: groupA[2], to: groupB[2], group: 'BRIDGE' });
      links.push({ from: groupA[4], to: groupB[4], group: 'BRIDGE' });
    }
  }

  return links;
}
