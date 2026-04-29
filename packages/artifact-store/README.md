# Artifact Store

Artifact and asset persistence boundary.

This package should provide:

- Artifact versioning and lineage.
- Asset references for images, audio, video, subtitles, thumbnails, and manifests.
- Reads for latest approved artifact vs latest draft.
- Links between experiments, variants, model runs, prompts, evals, and human edits.

In local development this can write to `data/`; in production it should map to database metadata plus object storage.

