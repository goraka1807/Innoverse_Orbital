import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import OrbitalScene from './components/OrbitalScene.jsx';
import { getSimulationSnapshot } from './sim/simulation.js';
import { createAgentCoordinator } from './sim/agents.js';
import { getCommunicationLinks, getSatelliteGroup } from './sim/messageBus.js';
import { findProcedureForMessage } from './sim/knowledge.js';
import { isWebCryptoAvailable, tamperCopy } from './sim/ledger.js';
import { DEMO_STEPS, getDemoStepCaption } from './sim/demo.js';
import ambientMusicUrl from '../audio/orbital-ambient.mp3?url';

function formatVec(vec) {
  return `X ${vec.x.toFixed(2)} · Y ${vec.y.toFixed(2)} · Z ${vec.z.toFixed(2)}`;
}

function formatClock(seconds) {
  return `Simulation time ${seconds.toFixed(1)} seconds`;
}

function displayId(value) {
  if (typeof value !== 'string') return value ?? '';
  const satellite = value.match(/^SAT-(\d+)$/);
  if (satellite) return `Satellite ${Number(satellite[1])}`;
  const debris = value.match(/^DEB-(\d+)$/);
  if (debris) return `Debris object ${Number(debris[1])}`;
  const task = value.match(/^OBS-(\d+)$/);
  if (task) return `Observation task ${Number(task[1])}`;
  if (value === 'ALL') return 'All satellites';
  if (value === 'BUS') return 'Communication system';
  if (value === 'VALIDATOR') return 'Safety checker';
  return value;
}

const MESSAGE_LABELS = {
  ANNOUNCE: 'Task request',
  BID: 'Offer to take the task',
  REJECT: 'Task declined',
  AWARD: 'Task assigned',
  CONFIRM: 'Task accepted',
  PROPOSE: 'Orbit change suggested',
  APPROVED: 'Safety check passed',
  REJECTED: 'Safety check failed',
  APPLIED: 'Orbit change made',
  THREAT_CLEARED: 'Close-pass warning cleared',
  NO_SAFE_MANOEUVRE: 'No safe orbit change found',
  NO_BIDDER: 'No satellite could take the task',
  PARTITION: 'Communication interrupted',
  RECONNECT: 'Communication restored',
  PROVISIONAL_CLAIM: 'Temporary task assignment',
  CONFLICT: 'Duplicate task assignment',
  RECONCILED: 'Task assignment resolved',
  HEARTBEAT: 'Status update',
};

function displayMessageReason(message) {
  const reason = message.reason ?? '';
  const task = displayId(message.taskId);
  const actor = displayId(message.from);
  const target = displayId(message.to);
  if (message.type === 'ANNOUNCE') {
    const debris = reason.match(/Threat (DEB-\d+)/)?.[1];
    const distance = reason.match(/min ([\d.]+) u/)?.[1];
    const seconds = reason.match(/TCA ([\d.]+)s/)?.[1];
    return `${actor} detected a possible close pass${debris ? ` with ${displayId(debris)}` : ''}${distance ? ` at ${distance} scene units` : ''}${seconds ? ` in ${seconds} seconds` : ''}, and asked another satellite to take ${task}.`;
  }
  if (message.type === 'BID') return `${actor} offered to take ${task}. Suitability score: ${Number(message.score ?? 0).toFixed(2)}.`;
  if (message.type === 'REJECT') {
    if (/Low resources/.test(reason)) {
      const fuel = reason.match(/fuel (\d+)% < (\d+)%/);
      const battery = reason.match(/battery (\d+)% < (\d+)%/);
      const details = [
        fuel && `fuel is ${fuel[1]}%, below the ${fuel[2]}% minimum`,
        battery && `battery charge is ${battery[1]}%, below the ${battery[2]}% minimum`,
      ].filter(Boolean).join(' and ');
      return `${actor} declined because ${details || 'its fuel or battery level is too low for this task'}.`;
    }
    if (/Inclination/.test(reason)) return `${actor} declined because its orbit does not suit this task.`;
    if (/currently threatened/i.test(reason)) return `${actor} declined because it also needs to avoid a close pass.`;
    return `${actor} could not take the task: ${reason.replace('Own state unavailable', 'its current status is unavailable')}.`;
  }
  if (message.type === 'AWARD') return `${task} was assigned to ${displayId(message.to)}.`;
  if (message.type === 'CONFIRM') return `${actor} accepted ${task}.`;
  if (message.type === 'PROPOSE') return `${actor} suggested ${displayManeuver(reason)}.`;
  if (message.type === 'APPROVED' || message.type === 'REJECTED') return displaySafetyReason(reason);
  if (message.type === 'APPLIED') {
    const fuel = reason.match(/fuel deducted (\d+)%/)?.[1];
    return `${actor} made the safety-checked orbit change${fuel ? `, using ${fuel}% fuel` : ''}.`;
  }
  if (message.type === 'THREAT_CLEARED') return 'The simulated close-pass warning ended after the orbit change.';
  if (message.type === 'NO_SAFE_MANOEUVRE') return 'Every proposed orbit change failed the safety checks, so the satellite stayed on its current path.';
  if (message.type === 'PARTITION') return 'Communication stopped between two groups of satellites.';
  if (message.type === 'RECONNECT') return 'Communication returned; the satellites are checking task assignments.';
  if (message.type === 'PROVISIONAL_CLAIM' || message.type === 'CONFLICT') return `${task} was temporarily assigned to more than one satellite.`;
  if (message.type === 'RECONCILED') return `The satellites resolved the assignment for ${task}.`;
  if (message.type === 'NO_BIDDER') return `No satellite could take ${task} in time.`;
  if (reason.startsWith('Awarded ')) return `${task} was assigned to ${displayId(reason.match(/ to (SAT-\d+)/)?.[1] ?? target)}.`;
  if (reason.startsWith('Accepted ')) return `${actor} accepted ${task}.`;
  return reason
    .replace(/\bSAT-(\d+)\b/g, (_, number) => `Satellite ${Number(number)}`)
    .replace(/\bDEB-(\d+)\b/g, (_, number) => `Debris object ${Number(number)}`)
    .replace(/\bOBS-(\d+)\b/g, (_, number) => `Observation task ${Number(number)}`)
    .replace(/\bT\+(\d+(?:\.\d+)?)s\b/g, 'at $1 seconds')
    .replace(/\b(\d+(?:\.\d+)?) u\b/g, '$1 scene units')
    .replace(/\bmanoeuvre\b/gi, 'orbit change')
    .replace(/\bvalidator\b/gi, 'safety checker')
    .replace(/\bpartition\b/gi, 'communication interruption')
    .replace(/\bprovisional claim\b/gi, 'temporary task assignment')
    .replace(/\bdual ownership\b/gi, 'duplicate task assignment')
    .replace(/\bheartbeat\b/gi, 'status update')
    .replace(/\bNominal\b/g, 'Normal');
}

function displayManeuver(reason) {
  const label = reason.match(/Altitude (raise|lower) \(([+-]?[\d.]+) u\)/i);
  if (label) return `${label[1] === 'raise' ? 'raise' : 'lower'} the orbit by ${Math.abs(Number(label[2]))} scene units`;
  return 'a possible change to the satellite’s orbit';
}

function displaySafetyReason(reason) {
  const distance = reason.match(/min ([\d.]+) u/ )?.[1] ?? reason.match(/Rejected: ([\d.]+) u/)?.[1];
  const limit = reason.match(/[≤>] ([\d.]+) u/)?.[1];
  const object = reason.match(/vs (SAT-\d+|DEB-\d+)/)?.[1]
    ?? reason.match(/closest object: (SAT-\d+|DEB-\d+)/)?.[1];
  const time = reason.match(/at T\+([\d.]+)s/)?.[1];
  if (/Approved:/.test(reason)) {
    return `This orbit change passed the safety check. The closest predicted object is ${object ? displayId(object) : 'another satellite or debris object'}, at ${distance} scene units.`;
  }
  if (/fuel after burn/.test(reason)) {
    const left = reason.match(/burn (\d+)%/)?.[1];
    const reserve = reason.match(/< (\d+)%/)?.[1];
    return `This orbit change was rejected because it would leave ${left}% fuel, below the ${reserve}% reserve.`;
  }
  if (/orbit radius/.test(reason)) return 'This orbit change was rejected because it would bring the satellite too close to Earth.';
  if (/stale peer data/.test(reason)) return 'This orbit change was rejected because information about another satellite is out of date.';
  if (/missing peer data/.test(reason)) return 'This orbit change was rejected because information about another satellite is missing.';
  return `This orbit change was rejected because ${object ? displayId(object) : 'another object'} could pass within ${distance} scene units${limit ? `, inside the ${limit}-unit safety limit` : ''}${time ? ` in ${time} seconds` : ''}.`;
}

function displayLedgerReason(reason) {
  if (/^Verified \d+ chain/.test(reason)) return 'All action records passed the check.';
  if (/^Verified \d+ entries/.test(reason)) return 'All action records passed the check.';
  if (/Web Crypto API unavailable/.test(reason)) return 'Secure browser checks are unavailable. Open this demo over a secure connection to check the records.';
  if (/Missing public key for (.+)/.test(reason)) return `The signature from ${displayId(reason.match(/Missing public key for (.+)/)?.[1])} could not be checked because its verification key is missing.`;
  if (/Sequence break/.test(reason)) {
    const match = reason.match(/expected #(\d+), found #(\d+)/);
    return `The record order is broken: entry ${match?.[1]} was expected, but entry ${match?.[2]} was found.`;
  }
  if (/Broken prevHash link/.test(reason)) return 'One action record no longer links to the record before it.';
  if (/Hash mismatch/.test(reason)) return 'An action record may have been changed; its fingerprint no longer matches.';
  if (/Invalid ECDSA signature/.test(reason)) return 'A record’s digital signature could not be checked.';
  return 'The action history did not pass the check.';
}

function displayMissionName(name) {
  return ({
    'Earth Obs': 'Earth observation',
    'Nav Sync': 'Navigation synchronization',
    Comms: 'Communication',
    Relay: 'Communication relay',
    Weather: 'Weather monitoring',
  })[name] ?? name;
}

function displayProcedure(procedure) {
  const display = {
    'Detection Threshold': ['When a close-pass warning appears', 'The simulation checks each satellite against each debris object for possible close approaches during the next 30 seconds. A warning appears when the predicted closest distance is 0.25 scene units or less.'],
    'Candidate Avoidance Manoeuvres': ['Possible orbit changes', 'After a task is transferred, the satellite suggests four simple orbit changes. Each uses a different amount of fuel. The safety checker reviews every option before any change is made.'],
    'Validator Checks': ['Safety checks', 'The safety checker compares each suggested orbit change with all other satellites and debris over the next 30 seconds. It also checks the fuel reserve and minimum distance from Earth. A satellite cannot overrule the result.'],
    'Partition Margin and Execution': ['Safety during a communication break', 'When satellites cannot communicate, the safety checker uses the latest information it has. Older information requires a larger safety distance. If information is more than 60 seconds old, the change is not approved. The least fuel-consuming safe option is chosen; if none is safe, the satellite stays on its current path.'],
    'Trigger and Announcement': ['When a task transfer is requested', 'When Satellite 7 receives a close-pass warning while carrying an observation task, it asks the other satellites to take over that task. The request includes the task name and what kind of orbit is suitable.'],
    'Bid Eligibility and Rejections': ['Who can take a task', 'Each satellite checks its own status. It declines if it also faces a close pass, does not have enough fuel or battery, or follows an orbit that does not suit the task.'],
    'Scoring and Award': ['How a task is assigned', 'Satellites that can help make an offer. The simulation compares their available fuel, battery, task workload, and ability to cover the target. The highest-scoring offer wins; if scores tie, the lower-numbered satellite wins. The process ends when everyone replies or after four seconds.'],
    'No Bidder and Single Ownership': ['When no satellite can help', 'If no satellite offers to take the task in time, the current satellite keeps it. After a transfer, each task has one assigned satellite.'],
    'Message Bus Partition': ['When communication is interrupted', 'A communication interruption separates the satellites into two groups. The groups cannot exchange messages and use the latest information they received about one another.'],
    'Heartbeats and Lease Expiry': ['Status updates and temporary assignments', 'Satellites send status updates every second. A task assignment lasts four seconds and is renewed while communication works. During a communication interruption, assignments between the groups can expire.'],
    'Provisional Claim and Conflict': ['Temporary duplicate task assignments', 'If a task owner cannot be reached after its assignment expires, another available satellite in the other group may temporarily take the task. This can briefly leave two satellites assigned to it.'],
    'Reconnect Reconciliation': ['Resolving task assignments after communication returns', 'When communication returns, the satellites compare their assignments. A reachable original owner keeps the task; otherwise the newest assignment wins. If assignments are equally new, the lower-numbered satellite wins.'],
  }[procedure.section];
  return display
    ? { ...procedure, title: 'How the simulation works', section: display[0], excerpt: display[1] }
    : procedure;
}

function displayExplanation(text) {
  return text
    .replace(/\[(PROC-[A-Z]+-\d+)\]/g, '(related procedure)')
    .replace(/\bSAT-(\d+)\b/g, (_, number) => `Satellite ${Number(number)}`)
    .replace(/\bDEB-(\d+)\b/g, (_, number) => `Debris object ${Number(number)}`)
    .replace(/\bOBS-(\d+)\b/g, (_, number) => `Observation task ${Number(number)}`)
    .replace(/\bMN-(\d+)\b/g, (_, number) => `orbit-change option ${Number(number)}`)
    .replace(/\b(\d+(?:\.\d+)?)\s*u\b/g, '$1 scene units')
    .replace(/\bT\+(\d+(?:\.\d+)?)s\b/g, 'after $1 seconds')
    .replace(/\bmanoeuvre\b/gi, 'orbit change')
    .replace(/\bvalidator\b/gi, 'safety checker')
    .replace(/\bconjunction\b/gi, 'close approach')
    .replace(/\bseparation\b/gi, 'distance')
    .replace(/\binclination\b/gi, 'orbit angle')
    .replace(/\bNominal\b/g, 'Normal');
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedProcedure, setSelectedProcedure] = useState(null);
  const [explainCache, setExplainCache] = useState({});
  const [explainLoadingId, setExplainLoadingId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [experienceMode, setExperienceMode] = useState('welcome');
  const [resetToken, setResetToken] = useState(0);
  const [isLogOpen, setIsLogOpen] = useState(false);
  const [panelTab, setPanelTab] = useState('log');
  const [ledgerStatus, setLedgerStatus] = useState(null);
  const [tamperedEntry, setTamperedEntry] = useState(null);
  const [demoIndex, setDemoIndex] = useState(null);
  const [demoStepStartedAt, setDemoStepStartedAt] = useState(0);
  const [isMusicEnabled, setIsMusicEnabled] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.35);
  const [musicStatus, setMusicStatus] = useState('muted');

  const coordinatorRef = useRef(null);
  const appliedDemoStepRef = useRef(null);
  const audioRef = useRef(null);
  const audioFadeFrameRef = useRef(0);
  if (!coordinatorRef.current) {
    coordinatorRef.current = createAgentCoordinator();
  }

  const [snapshot, setSnapshot] = useState(() => getSimulationSnapshot(0));
  const [agentState, setAgentState] = useState(() =>
    coordinatorRef.current.step(getSimulationSnapshot(0))
  );
  const announcement = [...agentState.messages].reverse().find((message) => message.type === 'ANNOUNCE');

  useEffect(() => {
    const audio = new Audio(ambientMusicUrl);
    audio.loop = true;
    audio.preload = 'none';
    const handleAudioError = () => {
      setIsMusicEnabled(false);
      setMusicStatus('unavailable');
    };
    audio.addEventListener('error', handleAudioError);
    audioRef.current = audio;

    return () => {
      cancelAnimationFrame(audioFadeFrameRef.current);
      audio.removeEventListener('error', handleAudioError);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const fadeMusicTo = useCallback((audio, targetVolume, onComplete) => {
    cancelAnimationFrame(audioFadeFrameRef.current);
    const startVolume = audio.volume;
    const startTime = performance.now();
    const fadeDuration = 900;
    const step = (now) => {
      const progress = Math.min((now - startTime) / fadeDuration, 1);
      const easedProgress = progress * progress * (3 - 2 * progress);
      audio.volume = startVolume + (targetVolume - startVolume) * easedProgress;
      if (progress < 1) {
        audioFadeFrameRef.current = requestAnimationFrame(step);
      } else {
        onComplete?.();
      }
    };
    audioFadeFrameRef.current = requestAnimationFrame(step);
  }, []);

  const handleMusicToggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || musicStatus === 'unavailable') return;

    if (isMusicEnabled) {
      setIsMusicEnabled(false);
      setMusicStatus('muted');
      fadeMusicTo(audio, 0, () => audio.pause());
      return;
    }

    try {
      audio.volume = 0;
      await audio.play();
      setIsMusicEnabled(true);
      setMusicStatus('playing');
      fadeMusicTo(audio, musicVolume);
    } catch {
      setIsMusicEnabled(false);
      setMusicStatus('unavailable');
    }
  }, [fadeMusicTo, isMusicEnabled, musicStatus, musicVolume]);

  const handleMusicVolumeChange = useCallback((event) => {
    const nextVolume = Number(event.target.value);
    setMusicVolume(nextVolume);
    if (isMusicEnabled && audioRef.current) {
      cancelAnimationFrame(audioFadeFrameRef.current);
      audioRef.current.volume = nextVolume;
    }
  }, [isMusicEnabled]);

  useEffect(() => {
    const closePanelOnMobile = () => {
      if (window.innerWidth <= 640) setIsLogOpen(false);
    };
    window.addEventListener('resize', closePanelOnMobile);
    return () => window.removeEventListener('resize', closePanelOnMobile);
  }, []);

  const handleSnapshot = useCallback((nextSnapshot) => {
    const nextAgentState = coordinatorRef.current.step(nextSnapshot);
    const overrides = nextAgentState.simOverrides;
    const syncedSnapshot =
      Object.keys(overrides.orbitOverrides).length > 0 ||
      Object.keys(overrides.fuelDeductions).length > 0
        ? getSimulationSnapshot(nextSnapshot.simTime, overrides)
        : nextSnapshot;
    setSnapshot(syncedSnapshot);
    setAgentState(nextAgentState);
  }, []);

  const handleReset = useCallback(() => {
    const initialSnapshot = getSimulationSnapshot(0);
    coordinatorRef.current.reset();
    setDemoIndex(null);
    setDemoStepStartedAt(0);
    setSelectedProcedure(null);
    setExplainCache({});
    setExplainLoadingId(null);
    setLedgerStatus(null);
    setTamperedEntry(null);
    setSnapshot(initialSnapshot);
    setAgentState(coordinatorRef.current.step(initialSnapshot));
    setResetToken((n) => n + 1);
  }, []);

  const handleStartDemo = useCallback(() => {
    handleReset();
    appliedDemoStepRef.current = null;
    setExperienceMode('demo');
    setIsLogOpen(false);
    setSelectedId(null);
    setIsPlaying(true);
    setDemoStepStartedAt(0);
    setDemoIndex(0);
  }, [handleReset]);

  const handleExplore = useCallback(() => {
    if (experienceMode === 'welcome') setIsPlaying(true);
    setExperienceMode('explore');
    setDemoIndex(null);
    setIsLogOpen(false);
  }, [experienceMode]);

  const handleVerifyLedger = useCallback(async () => {
    setTamperedEntry(null);
    const result = await coordinatorRef.current.ledger.verifyAll();
    setLedgerStatus(result);
  }, []);

  const handleTamperDemo = useCallback(async () => {
    const ledger = coordinatorRef.current.ledger;
    if (!isWebCryptoAvailable()) {
      setLedgerStatus({
        available: false,
        valid: false,
        failures: [],
        reason: 'Web Crypto API unavailable (requires HTTPS or localhost)',
      });
      return;
    }
    await ledger.flush();
    const { tampered, chains } = tamperCopy(ledger.getChainsSnapshot());
    if (!tampered) {
      setLedgerStatus({
        available: true,
        valid: true,
        failures: [],
        reason: 'No ledger entries to tamper with yet',
      });
      return;
    }
    const result = await ledger.verifyAll(chains);
    setTamperedEntry(tampered);
    setLedgerStatus(result);
  }, []);

  const handleExplain = useCallback(
    async (msg, procedure) => {
      if (!procedure || procedure.notFound) return;
      const cacheKey = `${msg.id}:${msg.type}`;
      if (explainCache[cacheKey]) {
        setSelectedProcedure({ ...procedure, explain: explainCache[cacheKey] });
        return;
      }

      setExplainLoadingId(cacheKey);
      setSelectedProcedure({ ...procedure, explain: { loading: true } });

      let explainResult;
      try {
        const res = await fetch('/api/explain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: {
              type: msg.type,
              from: msg.from,
              to: msg.to,
              time: msg.time,
              reason: msg.reason,
            },
            procedures: [
              {
                docId: procedure.docId,
                title: procedure.title,
                section: procedure.section,
                excerpt: procedure.excerpt,
              },
            ],
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        explainResult = await res.json();
      } catch {
        explainResult = {
          available: false,
          message: 'LLM unavailable — showing retrieved procedure excerpt',
          fallbackExcerpt: procedure.excerpt,
        };
      }

      setExplainCache((prev) => ({ ...prev, [cacheKey]: explainResult }));
      setExplainLoadingId(null);
      setSelectedProcedure({ ...procedure, explain: explainResult });
    },
    [explainCache]
  );

  const handleTogglePartition = useCallback(() => {
    const nextState = coordinatorRef.current.isPartitioned()
      ? coordinatorRef.current.reconnect(snapshot.simTime)
      : coordinatorRef.current.disconnect(snapshot.simTime);
    setAgentState(nextState);
  }, [snapshot.simTime]);

  useEffect(() => {
    if (demoIndex === null) {
      appliedDemoStepRef.current = null;
      return;
    }
    if (appliedDemoStepRef.current === demoIndex) return;
    appliedDemoStepRef.current = demoIndex;

    const step = DEMO_STEPS[demoIndex];
    if (!step) {
      setDemoIndex(null);
      return;
    }

    if (step.action === 'focus_communication' && announcement?.from) {
      setSelectedId(announcement.from);
    }
    if (step.action === 'focus_alert' || step.action === 'focus_response' || step.action === 'focus_outcome') {
      const satelliteId = snapshot.alerts[0]?.satelliteId ?? agentState.manoeuvre?.satelliteId;
      if (satelliteId) setSelectedId(satelliteId);
    }
    if (step.action === 'focus_coordination') {
      const satelliteId = agentState.negotiation?.winnerId ?? agentState.manoeuvre?.satelliteId;
      if (satelliteId) setSelectedId(satelliteId);
    }
    if (step.action === 'disconnect') {
      setAgentState(coordinatorRef.current.disconnect(snapshot.simTime));
    }
    if (step.action === 'reconnect') {
      setAgentState(coordinatorRef.current.reconnect(snapshot.simTime));
    }
    if (step.action === 'verify_ledger') {
      void handleVerifyLedger();
    }
  }, [demoIndex, snapshot, agentState, announcement, handleVerifyLedger]);

  useEffect(() => {
    if (demoIndex === null || !isPlaying) return;
    const step = DEMO_STEPS[demoIndex];
    if (!step || snapshot.simTime - demoStepStartedAt < step.durationSeconds) return;

    const nextIndex = demoIndex + 1;
    if (nextIndex >= DEMO_STEPS.length) {
      setDemoIndex(null);
      return;
    }
    setDemoStepStartedAt(demoStepStartedAt + step.durationSeconds);
    setDemoIndex(nextIndex);
  }, [demoIndex, demoStepStartedAt, isPlaying, snapshot.simTime]);

  const selectedSatellite = useMemo(
    () => snapshot.satellites.find((sat) => sat.id === selectedId) ?? null,
    [snapshot.satellites, selectedId]
  );

  const selectedMissions = useMemo(
    () =>
      selectedSatellite
        ? agentState.missions.filter((m) => m.ownerId === selectedSatellite.id)
        : [],
    [agentState.missions, selectedSatellite]
  );

  const primaryAlert = snapshot.alerts[0] ?? null;
  const negotiation = agentState.negotiation;
  const manoeuvre = agentState.manoeuvre;
  const ledgerEntries = coordinatorRef.current.ledger.getMergedView();
  const cryptoAvailable = isWebCryptoAvailable();
  const activeDemoStep = demoIndex === null ? null : DEMO_STEPS[demoIndex];
  const demoFocusIds = activeDemoStep?.id === 'alert'
    ? [primaryAlert?.satelliteId ?? manoeuvre?.satelliteId, primaryAlert?.debrisId ?? manoeuvre?.incidentId?.split(':')[1]].filter(Boolean)
    : activeDemoStep?.id === 'negotiation'
      ? [negotiation?.initiatorId, negotiation?.winnerId].filter(Boolean)
      : activeDemoStep?.id === 'manoeuvres' || activeDemoStep?.id === 'outcome'
        ? [manoeuvre?.satelliteId].filter(Boolean)
        : activeDemoStep?.id === 'communication'
          ? [announcement?.from].filter(Boolean)
          : [];
  const communicationDemoActive = activeDemoStep?.id === 'communication' || activeDemoStep?.id === 'negotiation';
  const communicationLinks = communicationDemoActive
    ? getCommunicationLinks(snapshot.satellites.map((satellite) => satellite.id), agentState.partitioned)
    : [];
  const negotiationReplies = [
    ...(agentState.negotiation?.bids ?? []),
    ...(agentState.negotiation?.rejections ?? []),
  ].sort((a, b) => a.time - b.time || a.from.localeCompare(b.from));
  const actualCommunicationPeer = activeDemoStep?.id === 'negotiation'
    && agentState.negotiation?.status === 'AWARDED'
    ? agentState.negotiation.winnerId
    : negotiationReplies[0]?.from;
  const firstConnectedPeer = communicationLinks.find(
    (link) => link.from === announcement?.from || link.to === announcement?.from
  );
  const communicationPeerId = actualCommunicationPeer
    ?? (firstConnectedPeer
      ? firstConnectedPeer.from === announcement?.from
        ? firstConnectedPeer.to
        : firstConnectedPeer.from
      : null);
  const communicationBubbleIds = communicationDemoActive && announcement?.from && communicationPeerId
    && communicationPeerId !== announcement.from
    ? [announcement.from, communicationPeerId]
    : [];
  const communicationLinksToHighlight = communicationBubbleIds.length === 2
    ? [[communicationBubbleIds[0], communicationBubbleIds[1]]]
    : [];
  const rejectedManoeuvres = manoeuvre?.evaluations?.some((evaluation) => !evaluation.verdict.approved);
  const scenePresentation = {
    focusKey: activeDemoStep?.id ?? '',
    guidedDemo: Boolean(activeDemoStep),
    focusIds: demoFocusIds,
    highlightSatelliteIds: activeDemoStep?.id === 'negotiation'
      ? [negotiation?.initiatorId, negotiation?.winnerId].filter(Boolean)
      : demoFocusIds.filter((id) => id.startsWith('SAT-')),
    highlightLinks: communicationLinksToHighlight,
    communicationBubbleIds,
    warningSatelliteId: activeDemoStep?.id === 'manoeuvres' && rejectedManoeuvres
      ? manoeuvre?.satelliteId
      : null,
    showThreatCue: activeDemoStep?.id === 'alert' && Boolean(primaryAlert || manoeuvre?.incidentId),
    threatSatelliteId: primaryAlert?.satelliteId ?? manoeuvre?.satelliteId ?? null,
  };
  const demoElapsed = activeDemoStep
    ? Math.max(0, snapshot.simTime - demoStepStartedAt)
    : 0;
  const demoProgress = activeDemoStep
    ? Math.min(100, (demoElapsed / activeDemoStep.durationSeconds) * 100)
    : 0;

  return (
    <div className="app">
      <OrbitalScene
        selectedId={selectedId}
        isPlaying={isPlaying}
        resetToken={resetToken}
        simOverrides={agentState.simOverrides}
        partitioned={agentState.partitioned}
        presentation={scenePresentation}
        onSelect={setSelectedId}
        onSnapshot={handleSnapshot}
      />

      <header className={`hud-top ${experienceMode === 'welcome' ? 'hud-top-welcome' : ''}`}>
        {experienceMode !== 'welcome' && <div className="brand-group">
          <div className="brand">
            <h1 className="brand-title">ORBITAL</h1>
            <span className="sim-label">Simulated data</span>
          </div>
        </div>}

        {experienceMode !== 'welcome' && <div className="sim-controls" role="group" aria-label="Experience controls">
          <button type="button" className="ctrl-btn" onClick={() => setIsPlaying((playing) => !playing)}>
            {isPlaying ? 'Pause' : 'Resume'}
          </button>
          {experienceMode === 'demo' ? (
            <button type="button" className="ctrl-btn" onClick={handleExplore}>Explore</button>
          ) : (
            <button type="button" className="ctrl-btn" onClick={handleStartDemo}>Guided tour</button>
          )}
          {experienceMode === 'demo' && (
            <button type="button" className="ctrl-btn demo-run-btn" onClick={handleStartDemo}>Replay tour</button>
          )}
          <button
            type="button"
            className={`ctrl-btn ${isLogOpen ? 'is-active' : ''}`}
            onClick={() => setIsLogOpen((open) => !open)}
            aria-expanded={isLogOpen}
          >
            Activity log
          </button>
        </div>}
      </header>

      {experienceMode === 'welcome' && (
        <section className="welcome-card" aria-label="Start exploring ORBITAL">
          <span className="welcome-kicker">A SIMULATION OF SATELLITES WORKING TOGETHER</span>
          <h2>ORBITAL</h2>
          <p>Watch satellites share a task and respond when an object passes nearby.</p>
          <div className="welcome-actions">
            <button type="button" className="start-demo-btn" onClick={handleStartDemo}>Start guided tour</button>
            <button type="button" className="explore-btn" onClick={handleExplore}>Explore the scene</button>
          </div>
          <span className="welcome-footnote">Simulated events · Drag to turn · Scroll or pinch to zoom</span>
        </section>
      )}

      {activeDemoStep && (
        <section className="demo-panel" aria-label="Guided tour" aria-live="polite">
          <div className="demo-heading">
            <span className="demo-step-count">
              PART {demoIndex + 1} OF {DEMO_STEPS.length}
            </span>
            <strong>{activeDemoStep.label}</strong>
          </div>
          <p className="demo-caption">
            {getDemoStepCaption(activeDemoStep.id, { snapshot, agentState, ledgerStatus })}
          </p>
          <div className="demo-progress" aria-hidden="true">
            <span style={{ width: `${demoProgress}%` }} />
          </div>
        </section>
      )}

      {experienceMode === 'demo' && primaryAlert && (
        <button
          type="button"
          className="alert-banner"
          onClick={() => setSelectedId(primaryAlert.satelliteId)}
          aria-live="polite"
        >
          <span className="alert-tag">Possible near miss</span>
          <span className="alert-text">
            {displayId(primaryAlert.satelliteId)} near {displayId(primaryAlert.debrisId)} · closest predicted distance{' '}
            {primaryAlert.distance.toFixed(2)} scene units · closest approach in{' '}
            {primaryAlert.timeToClosestApproach.toFixed(1)} seconds
          </span>
        </button>
      )}

      {isLogOpen && <aside className="agent-panel is-open" aria-label="Coordination messages and action history">
        <div className="agent-panel-header">
          <div className="tab-group" role="tablist" aria-label="Activity display">
            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'log'}
              className={`ctrl-btn tab-btn ${panelTab === 'log' ? 'is-active' : ''}`}
              onClick={() => {
                setPanelTab('log');
                setIsLogOpen(true);
              }}
            >
              Messages
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={panelTab === 'ledger'}
              className={`ctrl-btn tab-btn ${panelTab === 'ledger' ? 'is-active' : ''}`}
              onClick={() => {
                setPanelTab('ledger');
                setIsLogOpen(true);
              }}
            >
              Action history
            </button>
          </div>
          {panelTab === 'log' && negotiation && (
            <span
              className={`neg-status neg-${negotiation.status.toLowerCase()}`}
            >
              {negotiation.status === 'AWARDED'
                ? `${displayId(negotiation.taskId)} → ${displayId(negotiation.winnerId)}`
                : negotiation.status === 'NO_BIDDER'
                  ? 'No satellite available'
                  : 'Waiting for offers'}
            </span>
          )}
          {panelTab === 'log' && (
            <button
              type="button"
              className={`ctrl-btn ${agentState.partitioned ? 'ctrl-btn-alert' : ''}`}
              onClick={handleTogglePartition}
            >
              {agentState.partitioned ? 'Restore communication' : 'Pause communication'}
            </button>
          )}
          <button
            type="button"
            className="ctrl-btn panel-toggle"
            onClick={() => setIsLogOpen((open) => !open)}
          >
            {isLogOpen ? 'Hide activity' : 'Show activity'}
          </button>
        </div>

        {isLogOpen && panelTab === 'log' && (
          <>
            <ul className="mission-list" aria-label="Observation tasks">
              {agentState.missions.map((mission) => {
                const hasConflict = mission.provisionalClaims?.length > 0;
                const claimOwners = mission.provisionalClaims?.map((c) => c.ownerId) ?? [];
                return (
                  <li key={mission.id} className="mission-item">
                    <span className="mission-id">{displayId(mission.id)}</span>
                    <span className="mission-prio">Revision {mission.version}</span>
                    <span className={`mission-owner ${hasConflict ? 'owner-conflict' : ''}`}>
                      {hasConflict
                        ? `${displayId(mission.ownerId)} + ${claimOwners.map(displayId).join(', ')}`
                        : mission.previousOwnerId
                          ? `${displayId(mission.previousOwnerId)} → ${displayId(mission.ownerId)}`
                          : displayId(mission.ownerId)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <ol className="message-log" aria-live="polite">
              {agentState.messages.length === 0 ? (
                <li className="log-empty">No coordination messages yet</li>
              ) : (
                agentState.messages.map((msg) => {
                  const procedure = findProcedureForMessage(msg);
                  return (
                    <li key={msg.id} className="log-item">
                      <div className="log-meta">
                        <span className="log-time">{formatClock(msg.time)}</span>
                        <span className={`log-type type-${msg.type.toLowerCase()}`}>
                          {MESSAGE_LABELS[msg.type] ?? msg.type.toLowerCase().replaceAll('_', ' ')}
                        </span>
                        <span className="log-route">
                          {displayId(msg.from)} → {displayId(msg.to)}
                        </span>
                      </div>
                      <p className="log-reason">{displayMessageReason(msg)}</p>
                      {procedure &&
                        (procedure.notFound ? (
                          <span className="log-source-empty">No related explanation is available.</span>
                        ) : (
                          <div className="log-actions">
                            <button
                              type="button"
                              className="log-source-btn"
                              onClick={() => setSelectedProcedure(displayProcedure(procedure))}
                            >
                              Related: {displayProcedure(procedure).section}
                            </button>
                            <button
                              type="button"
                              className="log-explain-btn"
                              onClick={() => handleExplain(msg, displayProcedure(procedure))}
                              disabled={explainLoadingId === `${msg.id}:${msg.type}`}
                            >
                              {explainCache[`${msg.id}:${msg.type}`] ? 'View explanation' : 'Explain this message'}
                            </button>
                          </div>
                        ))}
                    </li>
                  );
                })
              )}
            </ol>
            <p className="agent-sub">
              Task offers · Simulated orbit changes
              {manoeuvre
                ? ` · ${
                    manoeuvre.status === 'NO_SAFE_MANOEUVRE'
                      ? 'No safe orbit change found'
                      : manoeuvre.threatCleared ? 'Close-pass warning cleared' : 'Orbit change made'
                  }`
                : ''}
            </p>
          </>
        )}

        {isLogOpen && panelTab === 'ledger' && (
          <div className="ledger-view">
            <div className="ledger-actions">
              <button type="button" className="ctrl-btn" onClick={handleVerifyLedger}>
                Check records
              </button>
              <button type="button" className="ctrl-btn" onClick={handleTamperDemo}>
                Test an altered copy
              </button>
            </div>

            {!cryptoAvailable ? (
              <p className="ledger-status ledger-fail">
                Secure browser checks are unavailable. Open this demo over a secure connection to check signatures.
              </p>
            ) : ledgerStatus ? (
              <p
                className={`ledger-status ${
                  ledgerStatus.valid ? 'ledger-ok' : 'ledger-fail'
                }`}
              >
                {ledgerStatus.valid
                  ? ledgerStatus.results?.reduce((count, result) => count + result.entryCount, 0) > 0
                    ? 'Check passed: the action records are intact.'
                    : 'There are no signed action records to check yet.'
                  : `Check failed: ${displayLedgerReason(ledgerStatus.reason)}`}
              </p>
            ) : (
              <p className="ledger-status">Check the digital signatures and links between action records.</p>
            )}

            <ol className="message-log" aria-label="Action history records">
              {ledgerEntries.length === 0 ? (
                <li className="log-empty">No signed action records yet</li>
              ) : (
                ledgerEntries.map((entry) => {
                  const isFailed =
                    (tamperedEntry &&
                      tamperedEntry.actor === entry.actor &&
                      tamperedEntry.seq === entry.seq) ||
                    ledgerStatus?.failures?.some(
                      (f) => f.actor === entry.actor && f.failedSeq === entry.seq
                    );
                  return (
                    <li
                      key={`${entry.actor}-${entry.seq}`}
                      className={`log-item ${isFailed ? 'ledger-entry-failed' : ''}`}
                    >
                      <div className="log-meta">
                        <span className="log-time">
                          {displayId(entry.actor)}, record {entry.seq}
                        </span>
                        <span className={`log-type type-${entry.event.type.toLowerCase()}`}>
                          {MESSAGE_LABELS[entry.event.type] ?? entry.event.type.toLowerCase().replaceAll('_', ' ')}
                        </span>
                        <span className="log-time">{formatClock(entry.timestamp)}</span>
                        {isFailed && <span className="ledger-fail-tag">CHECK FAILED</span>}
                      </div>
                      <p className="log-reason">
                        Record fingerprint {entry.hash.slice(0, 12)}… · previous record {entry.prevHash === 'GENESIS' ? 'start of history' : `${entry.prevHash.slice(0, 8)}…`}
                      </p>
                    </li>
                  );
                })
              )}
            </ol>
            <p className="agent-sub">Records are digitally signed for this demonstration and are not saved.</p>
          </div>
        )}
      </aside>}

      {selectedProcedure && (
        <section className="proc-modal" role="dialog" aria-label="Related explanation">
          <div className="proc-header">
            <span className="proc-id">Related explanation</span>
            <span className="sim-label">Simulated example</span>
            <button
              type="button"
              className="sat-close"
              onClick={() => setSelectedProcedure(null)}
              aria-label="Close explanation"
            >
              ×
            </button>
          </div>
          <p className="proc-title">
            {selectedProcedure.title} — {selectedProcedure.section}
          </p>
          {selectedProcedure.explain?.loading ? (
            <p className="proc-status">Preparing an explanation…</p>
          ) : selectedProcedure.explain?.available ? (
            <p className="proc-explain">{displayExplanation(selectedProcedure.explain.explanation)}</p>
          ) : selectedProcedure.explain ? (
            <p className="proc-status">{selectedProcedure.explain.message
              .replaceAll('LLM unavailable', 'Automatic explanation unavailable')
              .replaceAll('LLM explanation rejected', 'Automatic explanation could not be used')
              .replaceAll('showing retrieved procedure excerpt', 'showing the related explanation')
              .replaceAll('no procedure context supplied', 'no related procedure was found')
              .replaceAll('API key not configured on server', 'the explanation service is not set up')
              .replaceAll('network error', 'the explanation service could not be reached')
              .replaceAll('API request failed', 'the explanation service did not respond')
              .replaceAll('invalid API response', 'the explanation service returned an unreadable response')
              .replaceAll('empty API response', 'the explanation service returned no answer')
              .replaceAll('unsupported citation', 'the answer referred to an unrelated procedure')}</p>
          ) : null}
          <p className="proc-excerpt">{selectedProcedure.excerpt}</p>
          <p className="agent-sub">
            Related procedure · For reference only
          </p>
        </section>
      )}

      <footer className="hud-bottom">
        <div className="hud-bottom-left">
          <div className={`music-control ${musicStatus === 'unavailable' ? 'is-unavailable' : ''}`}>
            <button
              type="button"
              className={`ctrl-btn music-toggle ${isMusicEnabled ? 'is-playing' : ''}`}
              onClick={handleMusicToggle}
              aria-pressed={isMusicEnabled}
              disabled={musicStatus === 'unavailable'}
              title={musicStatus === 'unavailable' ? 'Add the ambient music file to enable music' : 'Turn ambient music on or off'}
            >
              <span className="music-glyph" aria-hidden="true">♫</span>
              <span>{musicStatus === 'unavailable' ? 'Audio unavailable' : isMusicEnabled ? 'Music On' : 'Music Off'}</span>
            </button>
            <label className="volume-control" aria-label="Ambient music volume">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={musicVolume}
                onChange={handleMusicVolumeChange}
                disabled={musicStatus === 'unavailable'}
                aria-label="Music volume"
              />
            </label>
          </div>
          {selectedSatellite && (
          <section className="sat-readout" aria-live="polite" aria-label="Selected satellite details">
            <div className="sat-readout-row">
              <span className="sat-id">{displayId(selectedSatellite.id)}</span>
              <span
                className={`status-badge ${
                  selectedSatellite.status === 'Alert' ? 'status-alert' : 'status-nominal'
                }`}
              >
                {selectedSatellite.status === 'Alert' ? 'Possible near miss' : 'No close pass predicted'}
              </span>
              <button
                type="button"
                className="sat-close"
                onClick={() => setSelectedId(null)}
                aria-label="Close satellite details"
              >
                ×
              </button>
            </div>

            <dl className="sat-grid">
              <div>
                <dt>Mission</dt>
                <dd>{displayMissionName(selectedSatellite.mission)}</dd>
              </div>
              <div>
                <dt>Orbit group</dt>
                <dd>
                  {selectedSatellite.planeName.replace('Plane', 'Orbit group')} · {getSatelliteGroup(selectedSatellite.id) === 'A' ? 'First communication group' : 'Second communication group'}
                </dd>
              </div>
              <div>
                <dt>Fuel available</dt>
                <dd>{selectedSatellite.fuel}%</dd>
              </div>
              <div>
                <dt>Battery charge</dt>
                <dd>{selectedSatellite.battery}%</dd>
              </div>
              {selectedMissions.length > 0 && (
                <div className="sat-grid-wide">
                  <dt>Observation tasks</dt>
                  <dd>
                    {selectedMissions.map((m) => `${displayId(m.id)} (${m.priority} priority)`).join(', ')}
                  </dd>
                </div>
              )}
              <div className="sat-grid-wide">
                <dt>Position (illustrative scene units)</dt>
                <dd>{formatVec(selectedSatellite.position)}</dd>
              </div>
              <div className="sat-grid-wide">
                <dt>Direction and speed (scene units per second)</dt>
                <dd>{formatVec(selectedSatellite.velocity)}</dd>
              </div>
            </dl>
            <p className="sat-sub">Simulated status · follows a circular path around Earth</p>
          </section>
          )}
        </div>
        {!selectedSatellite && (
          <p className="hud-hint">Drag to look around · Scroll or pinch to zoom · Select a satellite for details</p>
        )}
      </footer>
    </div>
  );
}
