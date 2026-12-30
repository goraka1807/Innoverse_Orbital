import { useCallback, useMemo, useRef, useState } from 'react';
import OrbitalScene from './components/OrbitalScene.jsx';
import { getSimulationSnapshot } from './sim/simulation.js';
import { createAgentCoordinator } from './sim/agents.js';
import { getSatelliteGroup } from './sim/messageBus.js';
import { findProcedureForMessage } from './sim/knowledge.js';

function formatVec(vec) {
  return `${vec.x.toFixed(2)}, ${vec.y.toFixed(2)}, ${vec.z.toFixed(2)}`;
}

function formatClock(seconds) {
  return `T+${seconds.toFixed(1).padStart(5, '0')}s`;
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedProcedure, setSelectedProcedure] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [resetToken, setResetToken] = useState(0);
  const [isLogOpen, setIsLogOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 640 : true
  );

  const coordinatorRef = useRef(null);
  if (!coordinatorRef.current) {
    coordinatorRef.current = createAgentCoordinator();
  }

  const [snapshot, setSnapshot] = useState(() => getSimulationSnapshot(0));
  const [agentState, setAgentState] = useState(() =>
    coordinatorRef.current.step(getSimulationSnapshot(0))
  );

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
    setSelectedProcedure(null);
    setSnapshot(initialSnapshot);
    setAgentState(coordinatorRef.current.step(initialSnapshot));
    setResetToken((n) => n + 1);
  }, []);

  const handleTogglePartition = useCallback(() => {
    const nextState = coordinatorRef.current.isPartitioned()
      ? coordinatorRef.current.reconnect(snapshot.simTime)
      : coordinatorRef.current.disconnect(snapshot.simTime);
    setAgentState(nextState);
  }, [snapshot.simTime]);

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
        </div>
      </header>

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

      <aside className={`agent-panel ${isLogOpen ? 'is-open' : 'is-collapsed'}`} aria-label="Agent negotiation log">
        <div className="agent-panel-header">
          <span className="agent-panel-title">Agent log</span>
          {negotiation && (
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
            {isLogOpen ? 'Hide' : 'Log'}
          </button>
        </div>

        {isLogOpen && (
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
                          <button
                            type="button"
                            className="log-source-btn"
                            onClick={() => setSelectedProcedure(procedure)}
                          >
                            {procedure.docId} · {procedure.section}
                          </button>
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
          <p className="proc-excerpt">{selectedProcedure.excerpt}</p>
          <p className="agent-sub">Local BM25 match (score {selectedProcedure.score}) · Read-only</p>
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
