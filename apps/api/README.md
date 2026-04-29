# API App

Backend API for product state, artifact reads/writes, job creation, auth, and integration webhooks.

The API should stay thin:

- Validate requests.
- Read/write product state.
- Submit long-running work to `apps/worker`.
- Stream job status and artifact updates back to clients.

Long-running model, media, render, and evaluation work belongs in the worker.

