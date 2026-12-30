# ORBITAL

ORBITAL is a browser-based satellite constellation simulation. Its rule-based agents negotiate task handovers, a deterministic validator evaluates simulated manoeuvres, and a signed in-memory ledger records selected events.

## Setup

Install the project dependencies:

```sh
npm install
```

No API key or explanation server is needed to run the simulation, use **Run demo**, or read locally retrieved procedure excerpts. To enable optional Gemini explanations, set `GEMINI_API_KEY` in a local `.env` file in the project root; the server reads that file and keeps the key server-side. Do not commit the key.

## Run commands

Start the frontend:

```sh
npm run dev
```

Open the local URL printed by Vite. For optional Gemini explanations, start this in a second terminal:

```sh
npm run server
```

The Vite development server forwards `/api` requests to the local explain server on port 8787.

Other project commands:

```sh
npm test       # run tests
npm run build  # create a production build in dist/
npm run preview # serve the production build locally
```

## Architecture

- `src/sim/` contains the deterministic orbit calculations, agent negotiation, manoeuvre validation, partition/reconnect handling, local procedure retrieval, ledger, and demo sequence.
- `src/App.jsx` and `src/components/OrbitalScene.jsx` provide the React interface and Three.js scene; Vite serves and builds the frontend.
- `server/explainServer.js` is an optional built-in Node HTTP server for Gemini explanations. It validates citations and returns a fallback when explanations are unavailable.

## Limitations

- **Simulated data:** satellites, debris, telemetry, alerts, and procedure content are illustrative, not live mission data.
- **Simplified orbits:** trajectories are deterministic circular paths in scene units; the distance-threshold check is not real orbital mechanics or collision probability analysis.
- **Rule-based agents:** negotiation and manoeuvre choices use fixed code rules, not autonomous ML or LLM decisions.
- **Demo keys:** ledger signing keys are generated in memory and are not persisted.
- **Not a blockchain:** the ledger is a local in-memory signed hash chain, not a distributed network.
