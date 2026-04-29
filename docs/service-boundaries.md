# Service Boundaries

## Domain Services

- `ingestion`: YouTube, video, image, PDF, slide, frame, shot, and transcript extraction.
- `content-intelligence`: channel analysis, competitor analysis, transcript/topic analysis.
- `creative-planning`: briefs, hooks, outlines, scene graphs, and creative variants.
- `media-generation`: image, video, narration, TTS, music, and translation generation.
- `video-assembly`: ffmpeg, muxing, subtitles, timing, format conversion, and final exports.
- `youtube-growth`: titles, descriptions, thumbnails, chapters, pinned comments, and growth recommendations.
- `reaction-lab`: webcam reaction capture, visual reaction analysis, interviews, and synthesis.
- `memory`: channel, audience, creative, and operational memory.

## Harness Packages

- `model-gateway`: only place provider SDKs should be used.
- `prompt-harness`: prompt rendering, versioning, and run records.
- `artifact-store`: artifact persistence, asset references, and lineage.
- `eval-harness`: validators, checks, gates, and waivers.
- `experiment-harness`: variants, replay, and success metric comparison.
- `orchestrator`: pipeline state, dependencies, retries, and human review pauses.

## AI API Boundary

Allowed to call external AI/provider APIs directly:

- `packages/model-gateway/src/providers/*`

Allowed to request model work through the gateway:

- `apps/worker`
- `packages/orchestrator`
- domain services under `services/`

Not allowed to call AI/provider APIs directly:

- `apps/web`
- `packages/ui`
- `prompts`
- `skills`
- frontend mock/demo code
- normal unit tests

Stable preset data belongs in source when it is product configuration: voice catalogs, translation languages, pipeline stages, prompt registry metadata, eval thresholds, and demo fixtures. User/project outputs belong in artifacts and assets, not hard-coded source.

For key/model details, see `docs/api-model-requirements.md`.

