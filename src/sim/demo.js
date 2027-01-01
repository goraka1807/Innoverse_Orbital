// Guided story beats reflect events emitted by the real simulation and agents.

export const DEMO_STEPS = [
  { id: 'overview', label: 'Meet the satellites', durationSeconds: 4, action: null },
  { id: 'communication', label: 'A satellite asks for help', durationSeconds: 4, action: 'focus_communication' },
  { id: 'alert', label: 'An object passes nearby', durationSeconds: 5, action: 'focus_alert' },
  { id: 'negotiation', label: 'The satellites choose who helps', durationSeconds: 5, action: 'focus_coordination' },
  { id: 'manoeuvres', label: 'A safe path is chosen', durationSeconds: 5, action: 'focus_response' },
  { id: 'outcome', label: 'The warning ends', durationSeconds: 4, action: 'focus_outcome' },
  { id: 'disconnect', label: 'Communication stops', durationSeconds: 4, action: 'disconnect' },
  { id: 'conflict', label: 'A task is temporarily duplicated', durationSeconds: 5, action: 'wait_conflict' },
  { id: 'reconnect', label: 'Task assignments are resolved', durationSeconds: 4, action: 'reconnect' },
  { id: 'ledger', label: 'The action history is checked', durationSeconds: 4, action: 'verify_ledger' },
];

function displayObjectId(value) {
  const satellite = value?.match(/^SAT-(\d+)$/);
  if (satellite) return `Satellite ${Number(satellite[1])}`;
  const debris = value?.match(/^DEB-(\d+)$/);
  if (debris) return `Debris object ${Number(debris[1])}`;
  return value ?? 'the satellite';
}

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
      return 'Satellites and debris move around Earth in this simulated scene.';

    case 'communication': {
      const announcement = messages.find((message) => message.type === 'ANNOUNCE');
      return announcement
        ? `${displayObjectId(announcement.from)} asks other satellites to take over an observation task.`
        : 'Waiting for a satellite to ask for help.';
    }

    case 'alert': {
      const top = alerts[0];
      if (top) return `${displayObjectId(top.satelliteId)} and ${displayObjectId(top.debrisId)} may pass too close to one another.`;
      if (manoeuvre?.incidentId) {
        const [, debrisId] = manoeuvre.incidentId.split(':');
        return `A close-pass warning brought ${displayObjectId(manoeuvre.satelliteId)} and ${displayObjectId(debrisId)} into focus.`;
      }
      return 'The simulation has not detected a possible collision.';
    }

    case 'negotiation': {
      if (!negotiation) return 'No task transfer has started yet.';
      if (negotiation.status === 'AWARDED') {
        return `${displayObjectId(negotiation.winnerId)} accepts ${negotiation.taskName} from ${displayObjectId(negotiation.initiatorId)}.`;
      }
      if (negotiation.status === 'NO_BIDDER') {
        return `No satellite could take ${negotiation.taskName}, so ${displayObjectId(negotiation.initiatorId)} keeps it.`;
      }
      return 'Nearby satellites are deciding whether they can take the task.';
    }

    case 'manoeuvres': {
      if (!manoeuvre) return 'Waiting for the safety check of possible path changes.';
      const rejectedCount =
        manoeuvre.evaluations?.filter((e) => !e.verdict.approved).length ?? 0;
      const approvedCount =
        manoeuvre.evaluations?.filter((e) => e.verdict.approved).length ?? 0;
      if (manoeuvre.status === 'NO_SAFE_MANOEUVRE') return 'All suggested path changes were unsafe, so none was made.';
      return rejectedCount > 0 && approvedCount > 0
        ? `Unsafe options were rejected. A safety-checked path change was made for ${displayObjectId(manoeuvre.satelliteId)}.`
        : `A safety-checked path change was made for ${displayObjectId(manoeuvre.satelliteId)}.`;
    }

    case 'outcome':
      return manoeuvre?.threatCleared
        ? 'The possible collision warning ended after the path change.'
        : manoeuvre?.status === 'NO_SAFE_MANOEUVRE'
          ? 'No safe path change was available; the satellite stayed on its current path.'
          : 'The simulation has not reported that the warning ended.';

    case 'disconnect':
      return agentState?.partitioned
        ? 'Communication stopped between two groups of satellites.'
        : 'The satellites can still communicate.';

    case 'conflict': {
      const conflicted = missions.filter((m) => m.provisionalClaims?.length > 0);
      if (conflicted.length > 0) {
        const m = conflicted[0];
        const claimants = m.provisionalClaims.map((c) => c.ownerId).join(', ');
        return `${m.name} is temporarily assigned to ${displayObjectId(m.ownerId)} and ${claimants.split(', ').map(displayObjectId).join(', ')}.`;
      }
      return agentState?.partitioned
        ? 'The communication interruption is still active.'
        : 'No task has been temporarily assigned more than once.';
    }

    case 'reconnect': {
      const reconciled = messages.filter((m) => m.type === 'RECONCILED');
      if (reconciled.length > 0) {
        return 'The satellites resolved the temporary duplicate task assignment.';
      }
      return agentState?.partitioned
        ? 'Waiting for communication to return.'
        : 'Communication is back; no duplicate task assignment needed resolving.';
    }

    case 'ledger': {
      if (!ledgerStatus) return 'Checking that the action history is intact…';
      if (!ledgerStatus.available) return 'Secure browser checks are unavailable; the action history could not be checked.';
      return ledgerStatus.valid
        ? 'The action history passed its check; the records are intact.'
        : 'The action history did not pass its check; one or more records may have changed.';
    }

    default:
      return '';
  }
}
