import { useCallback, useMemo, useState } from 'react';
import OrbitalScene from './components/OrbitalScene.jsx';
import { getSimulationSnapshot } from './sim/simulation.js';

function formatVec(vec) {
  return `${vec.x.toFixed(2)}, ${vec.y.toFixed(2)}, ${vec.z.toFixed(2)}`;
}

function formatClock(seconds) {
  return `T+${seconds.toFixed(1).padStart(5, '0')}s`;
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [resetToken, setResetToken] = useState(0);
  const [snapshot, setSnapshot] = useState(() => getSimulationSnapshot(0));

  const handleSnapshot = useCallback((nextSnapshot) => {
    setSnapshot(nextSnapshot);
  }, []);

  const handleReset = useCallback(() => {
    setResetToken((n) => n + 1);
  }, []);

  const selectedSatellite = useMemo(
    () => snapshot.satellites.find((sat) => sat.id === selectedId) ?? null,
    [snapshot.satellites, selectedId]
  );

  const primaryAlert = snapshot.alerts[0] ?? null;

  return (
    <div className="app">
      <OrbitalScene
        selectedId={selectedId}
        isPlaying={isPlaying}
        resetToken={resetToken}
        onSelect={setSelectedId}
        onSnapshot={handleSnapshot}
      />

      <header className="hud-top">
        <div className="brand-group">
          <div className="brand">
            <h1 className="brand-title">ORBITAL</h1>
            <span className="sim-label">Simulated data</span>
          </div>
          <p className="hud-meta">12 satellites · 6 debris · 3 planes</p>
        </div>

        <div className="sim-controls" role="group" aria-label="Simulation clock controls">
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
                <dd>{selectedSatellite.planeName}</dd>
              </div>
              <div>
                <dt>Fuel</dt>
                <dd>{selectedSatellite.fuel}%</dd>
              </div>
              <div>
                <dt>Battery</dt>
                <dd>{selectedSatellite.battery}%</dd>
              </div>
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
