# Architecture

Loovi separates product domains from AI harness infrastructure.

## Layers

1. `apps/` expose UI, API, and worker runtimes.
2. `services/` implement domain workflows such as content intelligence, media generation, reaction lab, and memory.
3. `packages/` provide reusable harness capabilities: schemas, model gateway, prompt harness, artifact store, eval harness, experiment harness, and orchestration.
4. `prompts/` and `skills/` define AI behavior in versioned, reviewable text.

## Main Data Flow

```text
Project Intake
  -> Experiment
  -> Growth Diagnosis
  -> Video Brief
  -> Pipeline Plan
  -> Scene Graph
  -> Asset Manifest
  -> Render Manifest
  -> YouTube Package
  -> Viewer Research Report
  -> Performance Report
  -> Learning Update
```

Every arrow should be mediated by schema validation, prompt/model run logs when AI is involved, and an evaluation gate where quality matters.

