# Loovi Agent Guide

Loovi is a closed-loop AI video growth studio. Treat the system as an experiment harness for creative work.

## Product Principles

- Prefer typed artifacts over loose prose between stages.
- Keep AI generation inspectable: every model call should have a prompt version, model config, inputs, outputs, cost, latency, and evaluation result.
- Human edits are first-class data. Preserve them as lineage, not as overwritten text.
- Every generated video should trace back to an experiment, brief, scene graph, asset manifest, render manifest, package, and learning update.
- Design for resumability. Failed media generation or rendering should not force a full pipeline restart.

## Repo Boundaries

- `apps/` contains deployable surfaces only.
- `packages/` contains reusable harness infrastructure.
- `services/` contains product-domain workflows.
- `skills/` documents AI role behavior.
- `prompts/` stores prompt templates and registry metadata.
- `docs/` explains decisions and contracts.

## Engineering Rules

- Do not let provider-specific SDK calls leak outside `packages/model-gateway`.
- Do not let agents write unvalidated artifacts directly; validate through `packages/schemas` and `packages/eval-harness`.
- Do not store binary generated media in git.
- Keep generated local outputs under `data/` or external object storage.

