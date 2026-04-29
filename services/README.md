# Services

Domain services implement Loovi's product workflows.

- `ingestion`: source collection and extraction.
- `content-intelligence`: analysis of channels, transcripts, competitors, and content opportunities.
- `creative-planning`: briefs, routes, scene graphs, and creative variants.
- `media-generation`: images, video clips, narration, TTS, translation, and music direction.
- `video-assembly`: rendering, muxing, subtitles, and exports.
- `youtube-growth`: package generation and YouTube strategy.
- `reaction-lab`: viewer reaction capture, interviews, and synthesis.
- `memory`: durable channel, audience, creative, and operational learning.

Services should call harness packages instead of owning provider, prompt, artifact, or eval infrastructure directly.

