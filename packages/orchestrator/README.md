# Orchestrator

Resumable workflow engine for Loovi.

The orchestrator coordinates:

- Pipeline route selection.
- Stage dependencies.
- Artifact reads and writes.
- Job dispatch to workers.
- Failure recovery and partial retries.
- Human review pauses.

Pipelines should be explicit definitions, not hidden inside UI handlers.

