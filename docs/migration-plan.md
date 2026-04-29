# Migration Plan

Map the existing product blocks into Loovi:

- YouTube chat/channel tool -> `services/content-intelligence` and `services/youtube-growth`.
- Video narrator -> `services/media-generation` and `services/video-assembly`.
- Reel maker -> `services/creative-planning`, `services/media-generation`, `services/video-assembly`, and `services/youtube-growth`.
- Video summarizer -> `services/ingestion`, `services/creative-planning`, and `services/video-assembly`.
- User reaction observer -> `services/reaction-lab`.
- Kling multishot agent -> `services/creative-planning` with a video-generation export adapter.
- Lecture pipeline -> optional route under `services/ingestion` and `services/video-assembly`.

Migration priority:

1. Normalize schemas.
2. Import prompt templates.
3. Wrap provider calls through the model gateway.
4. Persist artifacts through the artifact store.
5. Add evaluation gates and replay fixtures.

