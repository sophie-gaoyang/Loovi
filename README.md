# Loovi

Loovi is an AI video growth studio: a closed-loop system for turning channel intelligence, ideas, images, existing videos, and audience feedback into better YouTube videos.

The product is designed as a video-growth harness, not a single generator. Each project moves through explicit artifacts, review gates, model runs, evaluations, and learning updates.

## Core Loop

```text
Intake
  -> Content Intelligence
  -> Creative Planning
  -> Scene Graph
  -> Media Generation
  -> Video Assembly
  -> YouTube Packaging
  -> Reaction Lab
  -> Performance Analytics
  -> Learning Update
```

## Repository Shape

- `apps/`: deployable applications.
  - `web`: creator workspace and review UI.
  - `api`: product API and job submission layer.
  - `worker`: long-running AI, media, render, and evaluation jobs.
- `packages/`: reusable harness infrastructure.
  - `schemas`: typed artifact contracts.
  - `model-gateway`: provider routing, retries, cost and latency logs.
  - `prompt-harness`: prompt registry, rendering, versioning, and run logs.
  - `artifact-store`: artifact and asset lineage.
  - `eval-harness`: validators, stage gates, and quality checks.
  - `experiment-harness`: variants, replay, and experiment tracking.
  - `orchestrator`: workflow definitions and resumable stage execution.
  - `ui`, `shared`: reusable UI and shared utilities.
- `services/`: product-domain logic.
- `skills/`: operating manuals for AI roles.
- `prompts/`: versioned prompt templates and golden examples.
- `examples/`, `data/`, `tests/`, `infra/`, `docs/`: supporting materials.

## MVP Target

The first usable loop should:

1. Ingest a YouTube channel or channel JSON.
2. Generate a growth diagnosis and video briefs.
3. Produce an editable scene graph.
4. Generate images, narration, subtitles, and a draft video.
5. Generate title, description, thumbnail, and posting recommendations.
6. Run viewer reaction/interview analysis on the draft.
7. Emit a learning update for the next project.

## Frontend Generation With Lovable

This repo is prepared for Lovable-based frontend generation.

- Start with `LOVABLE.md` for high-level instructions.
- Use `docs/lovable-frontend-brief.md` as the detailed product/design prompt.
- Generate frontend code inside `apps/web/`.
- Keep backend, worker, harness packages, services, prompts, and skills unchanged unless explicitly requested.

## Run locally (UI)

From the repo root:

```bash
npm install
npm run dev
```

Then open **`http://127.0.0.1:8080/`** (or **`http://localhost:8080/`**). The dev server must stay running in a terminal; if you stop it, the browser will show “can’t connect to the server.”

**New users:** open **`/guide`** (or click **2–3 min guide** / sidebar **Guide**, or press **?** for page Help) for a 2–3 minute first-value walkthrough.

## Development

This repo is intentionally scaffold-first. Implement packages from the center outward:

1. `packages/schemas`
2. `packages/artifact-store`
3. `packages/model-gateway`
4. `packages/prompt-harness`
5. `packages/eval-harness`
6. `packages/orchestrator`
7. `apps/api`, `apps/worker`, `apps/web`

## API And Model Requirements

Provider calls should be centralized in `packages/model-gateway`; the frontend should never call AI APIs directly.

Read:

- `docs/api-model-requirements.md`
- `configs/model-requirements.yaml`

