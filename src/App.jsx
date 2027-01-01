import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import OrbitalScene from './components/OrbitalScene.jsx';
import { getSimulationSnapshot } from './sim/simulation.js';
import { createAgentCoordinator } from './sim/agents.js';
import { getSatelliteGroup } from './sim/messageBus.js';
import { findProcedureForMessage } from './sim/knowledge.js';
import { isWebCryptoAvailable, tamperCopy } from './sim/ledger.js';
import { DEMO_STEPS, getDemoStepCaption } from './sim/demo.js';

function formatVec(vec) {
  return `${vec.x.toFixed(2)}, ${vec.y.toFixed(2)}, ${vec.z.toFixed(2)}`;
}

function formatClock(seconds) {
  return `T+${seconds.toFixed(1).padStart(5, '0')}s`;
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedProcedure, setSelectedProcedure] = useState(null);
  const [explainCache, setExplainCache] = useState({});
  const [explainLoadingId, setExplainLoadingId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [resetToken, setResetToken] = useState(0);
  const [isLogOpen, setIsLogOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 640 : true
  );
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

  useEffect(() => {
    const audio = new Audio('/audio/orbital-ambient.mp3');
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
    if (window.innerWidth > 640) {
      setPanelTab('log');
      setIsLogOpen(true);
    }
    setIsPlaying(true);
    setDemoStepStartedAt(0);
    setDemoIndex(0);
  }, [handleReset]);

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

    if (step.action === 'focus_alert') {
      const satelliteId = snapshot.alerts[0]?.satelliteId ?? agentState.manoeuvre?.satelliteId;
      if (satelliteId) setSelectedId(satelliteId);
    }
    if (step.action === 'open_log') {
      if (window.innerWidth > 640) {
        setPanelTab('log');
        setIsLogOpen(true);
      }
    }
    if (step.action === 'disconnect') {
      setAgentState(coordinatorRef.current.disconnect(snapshot.simTime));
    }
    if (step.action === 'reconnect') {
      setAgentState(coordinatorRef.current.reconnect(snapshot.simTime));
    }
    if (step.action === 'verify_ledger') {
      if (window.innerWidth > 640) {
        setPanelTab('ledger');
        setIsLogOpen(true);
      }
      void handleVerifyLedger();
    }
  }, [demoIndex, snapshot, agentState, handleVerifyLedger]);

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

  const handleSkipDemoStep = useCallback(() => {
    if (demoIndex === null) return;
    const nextIndex = demoIndex + 1;
    if (nextIndex >= DEMO_STEPS.length) {
      setDemoIndex(null);
      return;
    }
    setDemoStepStartedAt(snapshot.simTime);
    setDemoIndex(nextIndex);
  }, [demoIndex, snapshot.simTime]);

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
        onSelect={setSelectedId}
        onSnapshot={handleSnapshot}
      />

      <header className="hud-top">
        <div className="brand-group">
          <div className="brand">
            <h1 className="brand-title">ORBITAL</h1>
            <span className="sim-label">Simulated data</span>
          </div>
          <p className="hud-meta">
            12 satellites · 6 debris · {agentState.partitioned ? 'Partition A | B' : 'Links connected'}
          </p>
        </div>

        <div className="sim-controls" role="group" aria-label="Simulation controls">
          <span className="sim-clock" aria-label="Simulation clock">
            {formatClock(snapshot.simTime)}
          </span>
          <button
            type="button"
            className="ctrl-btn"
            onClick={() => setIsPlaying((playing) => !playing)}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className={`ctrl-btn ${agentState.partitioned ? 'ctrl-btn-alert' : ''}`}
            onClick={handleTogglePartition}
          >
            {agentState.partitioned ? 'Reconnect' : 'Disconnect'}
          </button>
          <button type="button" className="ctrl-btn" onClick={handleReset}>
            Reset
          </button>
          <button type="button" className="ctrl-btn demo-run-btn" onClick={handleStartDemo}>
            Run demo
          </button>
          <div className={`music-control ${musicStatus === 'unavailable' ? 'is-unavailable' : ''}`}>
            <button
              type="button"
              className={`ctrl-btn music-toggle ${isMusicEnabled ? 'is-playing' : ''}`}
              onClick={handleMusicToggle}
              aria-pressed={isMusicEnabled}
              disabled={musicStatus === 'unavailable'}
              title={musicStatus === 'unavailable' ? 'Add /audio/orbital-ambient.mp3 to enable music' : 'Toggle ambient music'}
            >
              <span className="music-glyph" aria-hidden="true">♫</span>
              <span>{musicStatus === 'unavailable' ? 'Audio unavailable' : isMusicEnabled ? 'Music on' : 'Music off'}</span>
            </button>
            <label className="volume-control" aria-label="Ambient music volume">
              <span className="volume-icon" aria-hidden="true">◖</span>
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
        </div>
      </header>

      {activeDemoStep && (
        <section className="demo-panel" aria-label="Guided demo" aria-live="polite">
          <div className="demo-heading">
            <span className="demo-step-count">
              STEP {demoIndex + 1} / {DEMO_STEPS.length}
            </span>
            <strong>{activeDemoStep.label}</strong>
          </div>
          <p className="demo-caption">
            {getDemoStepCaption(activeDemoStep.id, { snapshot, agentState, ledgerStatus })}
          </p>
          <div className="demo-progress" aria-hidden="true">
            <span style={{ width: `${demoProgress}%` }} />
          </div>
          <div className="demo-controls" role="group" aria-label="Demo playback controls">
            <button
              type="button"
              className="ctrl-btn"
              onClick={() => setIsPlaying((playing) => !playing)}
            >
              {isPlaying ? 'Pause' : 'Resume'}
            </button>
            <button type="button" className="ctrl-btn" onClick={handleSkipDemoStep}>
              Skip
            </button>
            <button type="button" className="ctrl-btn" onClick={handleStartDemo}>
              Reset demo
            </button>
          </div>
        </section>
      )}

      {primaryAlert && (
        <button
          type="button"
          className="alert-banner"
          onClick={() => setSelectedId(primaryAlert.satelliteId)}
          aria-live="polite"
        >
          <span className="alert-tag">Distance threshold</span>
          <span className="alert-text">
            {primaryAlert.satelliteId} / {primaryAlert.debrisId} · min{' '}
            {primaryAlert.distance.toFixed(3)} u (≤ {primaryAlert.threshold.toFixed(2)} u) · TCA{' '}
            {primaryAlert.timeToClosestApproach.toFixed(1)}s
          </span>
        </button>
      )}

      <aside className={`agent-panel ${isLogOpen ? 'is-open' : 'is-collapsed'}`} aria-label="Agent log and audit ledger">
        <div className="agent-panel-header">
          <div className="tab-group" role="tablist" aria-label="Panel view">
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
              Log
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
              Ledger
            </button>
          </div>
          {panelTab === 'log' && negotiation && (
            <span
              className={`neg-status neg-${negotiation.status.toLowerCase()}`}
            >
              {negotiation.status === 'AWARDED'
                ? `${negotiation.taskId} → ${negotiation.winnerId}`
                : negotiation.status === 'NO_BIDDER'
                  ? 'No bidder'
                  : 'Open'}
            </span>
          )}
          <button
            type="button"
            className="ctrl-btn panel-toggle"
            onClick={() => setIsLogOpen((open) => !open)}
          >
            {isLogOpen ? 'Hide' : 'Open'}
          </button>
        </div>

        {isLogOpen && panelTab === 'log' && (
          <>
            <ul className="mission-list" aria-label="Observation missions">
              {agentState.missions.map((mission) => {
                const hasConflict = mission.provisionalClaims?.length > 0;
                const claimOwners = mission.provisionalClaims?.map((c) => c.ownerId) ?? [];
                return (
                  <li key={mission.id} className="mission-item">
                    <span className="mission-id">{mission.id}</span>
                    <span className="mission-prio">v{mission.version}</span>
                    <span className={`mission-owner ${hasConflict ? 'owner-conflict' : ''}`}>
                      {hasConflict
                        ? `${mission.ownerId} + ${claimOwners.join(', ')}`
                        : mission.previousOwnerId
                          ? `${mission.previousOwnerId} → ${mission.ownerId}`
                          : mission.ownerId}
                    </span>
                  </li>
                );
              })}
            </ul>

            <ol className="message-log" aria-live="polite">
              {agentState.messages.length === 0 ? (
                <li className="log-empty">No negotiation messages yet</li>
              ) : (
                agentState.messages.map((msg) => {
                  const procedure = findProcedureForMessage(msg);
                  return (
                    <li key={msg.id} className="log-item">
                      <div className="log-meta">
                        <span className="log-time">{formatClock(msg.time)}</span>
                        <span className={`log-type type-${msg.type.toLowerCase()}`}>
                          {msg.type}
                        </span>
                        <span className="log-route">
                          {msg.from} → {msg.to}
                        </span>
                      </div>
                      <p className="log-reason">{msg.reason}</p>
                      {procedure &&
                        (procedure.notFound ? (
                          <span className="log-source-empty">{procedure.message}</span>
                        ) : (
                          <div className="log-actions">
                            <button
                              type="button"
                              className="log-source-btn"
                              onClick={() => setSelectedProcedure(procedure)}
                            >
                              {procedure.docId} · {procedure.section}
                            </button>
                            <button
                              type="button"
                              className="log-explain-btn"
                              onClick={() => handleExplain(msg, procedure)}
                              disabled={explainLoadingId === `${msg.id}:${msg.type}`}
                            >
                              {explainCache[`${msg.id}:${msg.type}`] ? 'Explanation' : 'Explain'}
                            </button>
                          </div>
                        ))}
                    </li>
                  );
                })
              )}
            </ol>
            <p className="agent-sub">
              Contract Net · Simplified simulated manoeuvres
              {manoeuvre
                ? ` · ${
                    manoeuvre.status === 'NO_SAFE_MANOEUVRE'
                      ? 'No safe manoeuvre'
                      : `${manoeuvre.selected?.id} ${manoeuvre.threatCleared ? 'cleared threat' : 'applied'}`
                  }`
                : ''}
            </p>
          </>
        )}

        {isLogOpen && panelTab === 'ledger' && (
          <div className="ledger-view">
            <div className="ledger-actions">
              <button type="button" className="ctrl-btn" onClick={handleVerifyLedger}>
                Verify
              </button>
              <button type="button" className="ctrl-btn" onClick={handleTamperDemo}>
                Tamper copy
              </button>
            </div>

            {!cryptoAvailable ? (
              <p className="ledger-status ledger-fail">
                Web Crypto API unavailable (requires HTTPS or localhost). Cannot verify signatures.
              </p>
            ) : ledgerStatus ? (
              <p
                className={`ledger-status ${
                  ledgerStatus.valid ? 'ledger-ok' : 'ledger-fail'
                }`}
              >
                {ledgerStatus.valid
                  ? `Verified: ${ledgerStatus.reason}`
                  : `FAILED: ${ledgerStatus.reason}`}
              </p>
            ) : (
              <p className="ledger-status">Click Verify to check ECDSA signatures and hash links.</p>
            )}

            <ol className="message-log" aria-label="Audit ledger entries">
              {ledgerEntries.length === 0 ? (
                <li className="log-empty">No signed ledger entries yet</li>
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
                          {entry.actor} #{entry.seq}
                        </span>
                        <span className={`log-type type-${entry.event.type.toLowerCase()}`}>
                          {entry.event.type}
                        </span>
                        <span className="log-time">{formatClock(entry.timestamp)}</span>
                        {isFailed && <span className="ledger-fail-tag">FAILED</span>}
                      </div>
                      <p className="log-reason">
                        {entry.hash.slice(0, 12)}… · prev {entry.prevHash.slice(0, 8)}
                        {entry.prevHash !== 'GENESIS' ? '…' : ''}
                      </p>
                    </li>
                  );
                })
              )}
            </ol>
            <p className="agent-sub">ECDSA P-256 · SHA-256 · In-memory demo keys</p>
          </div>
        )}
      </aside>

      {selectedProcedure && (
        <section className="proc-modal" role="dialog" aria-label="Procedure reference">
          <div className="proc-header">
            <span className="proc-id">{selectedProcedure.docId}</span>
            <span className="sim-label">SYNTHETIC</span>
            <button
              type="button"
              className="sat-close"
              onClick={() => setSelectedProcedure(null)}
              aria-label="Close procedure"
            >
              ×
            </button>
          </div>
          <p className="proc-title">
            {selectedProcedure.title} — {selectedProcedure.section}
          </p>
          {selectedProcedure.explain?.loading ? (
            <p className="proc-status">Requesting explanation…</p>
          ) : selectedProcedure.explain?.available ? (
            <p className="proc-explain">{selectedProcedure.explain.explanation}</p>
          ) : selectedProcedure.explain ? (
            <p className="proc-status">{selectedProcedure.explain.message}</p>
          ) : null}
          <p className="proc-excerpt">{selectedProcedure.excerpt}</p>
          <p className="agent-sub">
            Local BM25 match (score {selectedProcedure.score}) · Read-only
            {selectedProcedure.explain?.available ? ` · ${selectedProcedure.explain.model}` : ''}
          </p>
        </section>
      )}

      <footer className="hud-bottom">
        {selectedSatellite ? (
          <section className="sat-readout" aria-live="polite" aria-label="Selected satellite state">
            <div className="sat-readout-row">
              <span className="sat-id">{selectedSatellite.id}</span>
              <span
                className={`status-badge ${
                  selectedSatellite.status === 'Alert' ? 'status-alert' : 'status-nominal'
                }`}
              >
                {selectedSatellite.status}
              </span>
              <button
                type="button"
                className="sat-close"
                onClick={() => setSelectedId(null)}
                aria-label="Clear selection"
              >
                ×
              </button>
            </div>

            <dl className="sat-grid">
              <div>
                <dt>Mission</dt>
                <dd>{selectedSatellite.mission}</dd>
              </div>
              <div>
                <dt>Plane</dt>
                <dd>
                  {selectedSatellite.planeName} · Grp {getSatelliteGroup(selectedSatellite.id)}
                </dd>
              </div>
              <div>
                <dt>Fuel</dt>
                <dd>{selectedSatellite.fuel}%</dd>
              </div>
              <div>
                <dt>Battery</dt>
                <dd>{selectedSatellite.battery}%</dd>
              </div>
              {selectedMissions.length > 0 && (
                <div className="sat-grid-wide">
                  <dt>Obs Tasks</dt>
                  <dd>
                    {selectedMissions.map((m) => `${m.id} (${m.priority})`).join(', ')}
                  </dd>
                </div>
              )}
              <div className="sat-grid-wide">
                <dt>Position (u)</dt>
                <dd>{formatVec(selectedSatellite.position)}</dd>
              </div>
              <div className="sat-grid-wide">
                <dt>Velocity (u/s)</dt>
                <dd>{formatVec(selectedSatellite.velocity)}</dd>
              </div>
            </dl>
            <p className="sat-sub">Simulated state · circular orbit</p>
          </section>
        ) : (
          <p className="hud-hint">Drag to rotate · Scroll or pinch to zoom · Tap a satellite</p>
        )}
      </footer>
    </div>
  );
}
