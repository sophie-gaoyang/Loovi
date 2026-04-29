# Model Gateway

Central provider boundary for all model calls.

This package should own:

- OpenAI, Gemini, ElevenLabs, Runway, Kling, and future provider adapters.
- Model routing policies.
- Retries, fallbacks, rate-limit handling, and normalized errors.
- Cost, latency, prompt version, and output lineage logs.

No service or agent should call provider SDKs directly.

## API Boundary

AI APIs should be called only from provider adapters in this package.

Planned adapters:

- `providers/gemini.ts`
- `providers/openai.ts`
- `providers/elevenlabs.ts`
- `providers/runway.ts`
- `providers/kling.ts`
- `providers/youtube.ts`

The web app, UI package, prompts, skills, and domain services should not import provider SDKs directly.

See:

- `docs/api-model-requirements.md`
- `configs/model-requirements.yaml`

