# Worker App

Background execution runtime for Loovi pipelines.

Responsibilities:

- Run orchestrated pipeline stages.
- Execute model calls through `packages/model-gateway`.
- Generate media assets.
- Render videos and subtitles.
- Run evaluation gates.
- Persist artifacts and lineage through `packages/artifact-store`.
- Resume failed jobs from the latest valid artifact.

