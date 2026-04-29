# API And Model Requirements

This document defines where external AI APIs should be called, where they should not be called, which data should stay preset/static, and which keys/models Loovi needs.

## Boundary Rule

External AI provider calls must go through:

```text
packages/model-gateway
```

Domain services may request model work, but they should not import OpenAI, Gemini, ElevenLabs, Runway, Kling, or YouTube SDKs directly.

The goal is to keep every model run inspectable:

- provider
- model
- prompt version
- input artifact IDs
- output artifact ID
- cost
- latency
- retry/failure status
- eval result

## Where AI APIs Should Be Called

### `packages/model-gateway`

This is the only direct provider boundary.

It should own:

- provider adapters
- API keys
- model routing
- retries and fallbacks
- rate-limit handling
- normalized errors
- cost/latency logging
- model run records

Planned adapters:

```text
packages/model-gateway/src/providers/openai.ts
packages/model-gateway/src/providers/gemini.ts
packages/model-gateway/src/providers/elevenlabs.ts
packages/model-gateway/src/providers/runway.ts
packages/model-gateway/src/providers/kling.ts
packages/model-gateway/src/providers/youtube.ts
```

### `apps/worker`

The worker should execute long-running AI/media jobs, but only by calling service/orchestrator methods that route through `model-gateway`.

Examples:

- scene graph generation
- image generation
- TTS
- translation
- video generation
- reaction synthesis
- packaging generation
- learning update synthesis

### Domain Services

Services may define task-level logic and call the gateway.

Good examples:

- `services/content-intelligence`: asks gateway for growth diagnosis.
- `services/creative-planning`: asks gateway for scene graph generation.
- `services/media-generation`: asks gateway for image/TTS/translation/video tasks.
- `services/youtube-growth`: asks gateway for title/description/thumbnail strategy.
- `services/reaction-lab`: asks gateway for visual reaction analysis and interview synthesis.
- `services/memory`: asks gateway for learning update synthesis or future embeddings.

Services should not own raw SDK clients.

## Where AI APIs Should Not Be Called

### `apps/web`

Never call AI providers directly from the frontend.

Reasons:

- secrets would be exposed
- cost/rate limits become uncontrolled
- prompt/model lineage is lost
- eval gates can be bypassed
- outputs cannot be reliably replayed

The web app should call Loovi's API only.

### `packages/ui`

UI components must stay provider-agnostic. They can display model metadata, but must not trigger provider SDK calls directly.

### `prompts/`

Prompt files are static templates. They should not contain code, keys, or provider-specific runtime logic.

### `skills/`

Skills are operating manuals. They should describe behavior and constraints, not call APIs.

### Tests, Examples, And Lovable UI

Use mock data, fixtures, and golden examples by default. Avoid live model calls unless a test is explicitly marked as an integration test.

## Where Preset / Hard-Coded Data Is Appropriate

Preset data is useful when it is stable product configuration, not user-specific model output.

Good preset data:

- voice catalog and voice descriptions
- translation language list
- status labels
- stage definitions
- pipeline route definitions
- prompt registry metadata
- eval gate thresholds
- mock frontend/demo artifacts
- sample project fixtures
- model routing defaults

Current examples:

- `services/media-generation/src/voiceCatalog.ts`
- `services/media-generation/src/translationLanguages.ts`
- `packages/orchestrator/src/index.ts`
- `prompts/registry.yaml`
- `configs/model-requirements.yaml`

Do not hard-code:

- API keys
- user channel data
- generated scripts
- generated images/audio/video
- viewer reaction reports
- performance analytics
- learning updates
- provider responses

Those should be stored as artifacts or assets with lineage.

## Key Requirements

### Must-Have For Functional MVP

| Key | Why Needed | Primary Use |
| --- | --- | --- |
| `GEMINI_API_KEY` | Core multimodal/text generation | strategy, scene graph, translation, packaging, image generation, optional TTS |
| `DATABASE_URL` | Persistent product state | projects, artifacts, model runs, evals, memory |
| `REDIS_URL` | Background jobs | queueing long-running model/render jobs |
| `OBJECT_STORAGE_BUCKET` | Media storage | images, audio, videos, thumbnails, subtitles |

### Best-Have For Higher Quality

| Key | Why Useful | Primary Use |
| --- | --- | --- |
| `OPENAI_API_KEY` | Strong multimodal/reaction analysis | webcam frame analysis, interview synthesis, eval judging |
| `ELEVENLABS_API_KEY` | Higher-quality narration | premium TTS |
| `YOUTUBE_API_KEY` | More official YouTube data access | channel/video metadata and analytics where API access is available |

### Later / Optional

| Key | Why Useful | Primary Use |
| --- | --- | --- |
| `RUNWAY_API_KEY` | AI video generation | scene video clips from prompts |
| `KLING_API_KEY` | Direct Kling integration | API-based multishot video generation |

Kling can remain prompt-export-only before direct API integration.

## Model Requirements By Task

| Task | Service | Preferred Provider / Model | Required Key | MVP? | Fallback |
| --- | --- | --- | --- | --- | --- |
| Growth diagnosis | `content-intelligence` | Gemini `gemini-2.5-flash` | `GEMINI_API_KEY` | Yes | mock diagnosis from channel JSON |
| Scene graph | `creative-planning` | Gemini `gemini-2.5-flash` | `GEMINI_API_KEY` | Yes | preset scene templates |
| Translation | `media-generation` | Gemini `gemini-2.5-flash` | `GEMINI_API_KEY` | Yes | manual/disabled translation |
| YouTube packaging | `youtube-growth` | Gemini `gemini-2.5-flash` | `GEMINI_API_KEY` | Yes | preset packaging examples |
| Image generation | `media-generation` | Gemini `gemini-2.5-flash-image` | `GEMINI_API_KEY` | Yes | placeholder assets |
| Higher quality image | `media-generation` | Gemini `gemini-3-pro-image-preview` | `GEMINI_API_KEY` | No | flash image model |
| TTS | `media-generation` | Gemini `gemini-2.5-flash-preview-tts` | `GEMINI_API_KEY` | Yes | text-only narration |
| Premium TTS | `media-generation` | ElevenLabs `eleven_v3` | `ELEVENLABS_API_KEY` | No | Gemini TTS |
| Reaction visual analysis | `reaction-lab` | OpenAI `gpt-5-nano` | `OPENAI_API_KEY` | No | interview-only research |
| Reaction/interview synthesis | `reaction-lab` | OpenAI `gpt-5-nano` | `OPENAI_API_KEY` | No | Gemini text synthesis |
| Video generation | `media-generation` | Runway `gen4_turbo` / `gen4.5` / `veo3.1_fast` | `RUNWAY_API_KEY` | No | still image + narration video |
| YouTube data API | `ingestion` | YouTube Data API | `YOUTUBE_API_KEY` | No | uploaded JSON / yt-dlp-style extraction |

## Implementation Sequence

1. Keep frontend mock-only.
2. Implement `packages/model-gateway/src/providers/gemini.ts`.
3. Wire Gemini text generation for growth diagnosis, scene graph, translation, and packaging.
4. Add artifact logging before adding more providers.
5. Add Gemini image/TTS.
6. Add OpenAI for reaction analysis.
7. Add ElevenLabs for premium TTS.
8. Add Runway/Kling only after still-image video assembly works.

