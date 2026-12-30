// Repeatable 2-minute (120s) guided demo sequence driven entirely by real app logic.
// Every caption reads live runtime state; no outcomes are scripted or faked.

export const DEMO_STEPS = [
  { id: 'overview', label: 'Constellation', durationSeconds: 8, action: null },
  { id: 'alert', label: 'Debris alert', durationSeconds: 14, action: 'focus_alert' },
  { id: 'negotiation', label: 'Negotiation', durationSeconds: 16, action: 'open_log' },
  { id: 'manoeuvres', label: 'Manoeuvres', durationSeconds: 18, action: 'open_log' },
  { id: 'disconnect', label: 'Disconnect', durationSeconds: 16, action: 'disconnect' },
  { id: 'conflict', label: 'Conflict', durationSeconds: 18, action: 'wait_conflict' },
  { id: 'reconnect', label: 'Reconnect', durationSeconds: 16, action: 'reconnect' },
  { id: 'ledger', label: 'Ledger verify', durationSeconds: 14, action: 'verify_ledger' },
];

export function getDemoTotalSeconds() {
  return DEMO_STEPS.reduce((sum, step) => sum + step.durationSeconds, 0);
}

export function getDemoStepCaption(stepId, { snapshot, agentState, ledgerStatus }) {
  const alerts = snapshot?.alerts ?? [];
  const negotiation = agentState?.negotiation ?? null;
  const manoeuvre = agentState?.manoeuvre ?? null;
  const missions = agentState?.missions ?? [];
  const messages = agentState?.messages ?? [];

  switch (stepId) {
    case 'overview':
      return `${snapshot?.satellites?.length ?? 0} satellites and ${snapshot?.debris?.length ?? 0} synthetic debris orbiting on simulated circular paths.`;

    case 'alert': {
      const top = alerts[0];
      if (!top) {
        return manoeuvre?.threatCleared
          ? 'Distance-threshold alert is already cleared by an applied manoeuvre.'
          : 'No distance-threshold alert currently active in the look-ahead window.';
      }
      return `Real alert: ${top.satelliteId} / ${top.debrisId} predicted min ${top.distance.toFixed(3)} u (≤ ${top.threshold.toFixed(2)} u) at TCA ${top.timeToClosestApproach.toFixed(1)}s.`;
    }

    case 'negotiation': {
      if (!negotiation) return 'No handover negotiation has started yet.';
      if (negotiation.status === 'AWARDED') {
        const rejections = negotiation.rejections?.length ?? 0;
        return `Contract Net awarded ${negotiation.taskId} to ${negotiation.winnerId} (${negotiation.bids?.length ?? 0} bids, ${rejections} rejected).`;
      }
      if (negotiation.status === 'NO_BIDDER') {
        return `Negotiation closed with no eligible bidder; ${negotiation.initiatorId} retains ${negotiation.taskId}.`;
      }
      return `Negotiation open for ${negotiation.taskId} (${negotiation.receivedReplies}/${negotiation.expectedReplies} replies).`;
    }

    case 'manoeuvres': {
      if (!manoeuvre) return 'Waiting for validator manoeuvre evaluation.';
      const rejectedCount =
        manoeuvre.evaluations?.filter((e) => !e.verdict.approved).length ?? 0;
      const approvedCount =
        manoeuvre.evaluations?.filter((e) => e.verdict.approved).length ?? 0;
      if (manoeuvre.status === 'NO_SAFE_MANOEUVRE') {
        return `Validator rejected all ${rejectedCount} candidates — No safe manoeuvre; orbit unchanged.`;
      }
      return `Validator rejected ${rejectedCount}, approved ${approvedCount}; applied ${manoeuvre.selected?.id} (fuel -${manoeuvre.fuelDeducted}%).`;
    }

    case 'disconnect':
      return agentState?.partitioned
        ? 'Message bus partitioned into Group A (SAT-01–06) and Group B (SAT-07–12).'
        : 'Link is currently connected.';

    case 'conflict': {
      const conflicted = missions.filter((m) => m.provisionalClaims?.length > 0);
      if (conflicted.length > 0) {
        const m = conflicted[0];
        const claimants = m.provisionalClaims.map((c) => c.ownerId).join(', ');
        return `Lease expired: ${m.id} temporarily dual-owned by ${m.ownerId} and ${claimants}.`;
      }
      return agentState?.partitioned
        ? 'Partition active — waiting for cross-group ownership lease to expire.'
        : 'No dual-ownership conflict active.';
    }

    case 'reconnect': {
      const reconciled = messages.filter((m) => m.type === 'RECONCILED');
      if (reconciled.length > 0) {
        return reconciled[reconciled.length - 1].reason;
      }
      return agentState?.partitioned
        ? 'Still partitioned; awaiting reconnect.'
        : 'Links restored; no ownership conflicts required reconciliation.';
    }

    case 'ledger': {
      if (!ledgerStatus) return 'Verifying ECDSA P-256 / SHA-256 chains…';
      if (!ledgerStatus.available) return ledgerStatus.reason;
      return ledgerStatus.valid
        ? `Ledger verified: ${ledgerStatus.reason}.`
        : `Ledger check failed: ${ledgerStatus.reason}.`;
    }

    default:
      return '';
  }
}
