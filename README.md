<h1>
  Loovi
  <img
    src="docs/screenshots/loovi-mark.png"
    alt=""
    width="40"
    height="40"
    align="absmiddle"
  />
</h1>

**Make, package, test, learn — AI that grows your YouTube.**

Loovi is a closed-loop **AI video growth studio** for YouTube creators. It is not a one-click generator. It is an experiment harness: every video moves through typed artifacts, human review, measurable packaging, viewer testing, and a learning update that compounds into the next upload.

If you only remember one sentence: **generators ship content; Loovi runs the whole loop.**

---

## What problem it solves

Most AI video tools stop at *making something*. Creators still fail at the parts that decide growth:

| Half-loop | What breaks |
| --- | --- |
| Strong cut, weak package | Nobody clicks |
| Strong thumb, weak cut | Viewers bounce |
| Great upload, no diagnosis | The next video repeats the same mistake |
| Feedback in comments only | You never turn struggle into a scene edit |

Loovi treats growth as a **closed system**: set a success bar → make the video → package for the Home feed → test with viewers → score Results → remember what worked.

---

## What value it adds

- **One product surface for the full creator job** — set up, make, titles & thumbs, viewer test, results — not five disconnected tools.
- **YouTube-native packaging** — titles and thumbnails are previewed as a Home-feed card, because that is how viewers decide.
- **Inspectable AI** — every model run can carry prompt version, model, inputs/outputs, cost, latency, and evaluation.
- **Human edits as lineage** — creator changes are first-class data, not overwritten text.
- **Learning that compounds** — Results and Channel memory feed the next project’s Look, Shape, and packaging bets.
- **Resumable generation** — failed media or render steps should not force a full pipeline restart (harness design).

---

## How it works (creator jobs)

Creators move through five jobs. Labels are jobs people understand — not internal stage names.

```text
Set up  →  Make video  →  Titles & thumbs  →  Viewer test  →  Results
   │            │               │                 │             │
 Look /      Brief →         Package for       Where people   Score vs bar
 Shape /     scenes → cut    the click         struggle       + next move
 success bar                                              ↘ Channel memory
```

| Job | Route | What you do |
| --- | --- | --- |
| **Set up** | `/intake` | Paste a channel, accept Look × Shape, lock a success bar |
| **Make video** | `/workspace` | Approve brief, scenes, assets; generate the cut |
| **Titles & thumbs** | `/packaging` | Bind a title to a thumbnail; preview the YouTube card |
| **Viewer test** | `/insight` | Watch where people drop, confuse, or replay |
| **Results** | `/analytics` | Score vs the bar you set; ship the next play |

Supporting surfaces: **Home** (`/home`) for projects, **Channel memory** (`/memory`), **Guide** (`/guide`), **Settings** (`/settings`). Marketing landing lives at `/`.

### Sample project

The repo ships with a demo project so anyone can walk the loop without connecting YouTube:

- **Topic:** *Why some oceans glow blue at night* (bioluminescence — cinematic nature short)
- **Channel:** Sample channel (`@samplechannel`)
- **Intent:** Show packaging, scene review, viewer-test drops, and Results in ~2 minutes

---

## Product screenshots

Screenshots live in [`docs/screenshots/`](docs/screenshots/) and are committed to the repo so they render on GitHub.

### 1. Marketing landing

![Landing — brand, slogan, CTAs, and Home-feed packaging preview](docs/screenshots/01-landing.png)

*First impression: Loovi grows YouTube through a closed loop — not a one-click generator.*

### 2. How it works — five jobs

![How it works — Set up through Results](docs/screenshots/02-how-it-works.png)

*The creator jobs at a glance: set up → make → titles & thumbs → viewer test → results.*

### 3. Home — project list

![Home — glowing ocean sample project](docs/screenshots/03-home.png)

*Where creators pick up mid-loop and return between jobs.*

### 4. Set up

![Set up — channel Look and success bar](docs/screenshots/04-setup.png)

*Channel read, Look × Shape, and the success bar Results will score against.*

### 5. Make video — scenes

![Make video — scene strip and bioluminescence beats](docs/screenshots/05-make-video.png)

*Editable scene graph: order, duration, narration, approval — cinematic frames, not placeholders.*

### 6. Titles & thumbs

![Titles & thumbs — YouTube card and package choice](docs/screenshots/06-packaging.png)

*Title + thumbnail bound as one package, previewed the way viewers see Home.*

### 7. Viewer test

![Viewer test — retention and viewer problems](docs/screenshots/07-viewer-test.png)

*Where people drop, confuse, or replay — qualitative proof before Results.*

### 8. Results

![Results — score vs bar and next moves](docs/screenshots/08-results.png)

*Quantitative outcome vs the Set up goal, plus the next play back into the loop.*

### 9. Channel memory

![Channel memory — what Loovi keeps for next time](docs/screenshots/09-memory.png)

*Learnings that compound into the next video’s Look, Shape, and packaging bets.*

### 10. Quick tour / guide

![Guide — walk the sample loop](docs/screenshots/10-guide.png)

*2–3 minute tour of every job without connecting YouTube.*

### 11. Settings

![Settings — generation strategy and model slots](docs/screenshots/11-settings.png)

*Outcome tiers, integrations, and advanced model routing (UI catalog ahead of live APIs).*

---

## Engineering & AI structure

Loovi separates **product surfaces** from **harness infrastructure**. The UI proposes; schemas, eval, and the model gateway keep generation inspectable and resumable.

```text
apps/          Deployable surfaces (web UI, API, worker)
services/      Product-domain workflows
packages/      Reusable harness (schemas, gateway, prompts, eval, orchestrator…)
prompts/       Versioned prompt templates
skills/        AI role operating manuals
docs/          Architecture, contracts, design
```

### Main artifact flow

```text
Intake → Experiment → Diagnosis → Brief → Scene graph
  → Asset / render manifests → YouTube package
  → Viewer research → Performance report → Learning update
```

Every AI-mediated arrow should eventually carry:

1. **Schema validation** (`packages/schemas`)
2. **Prompt + model run log** (`prompt-harness` / `model-gateway`)
3. **Eval gate** where quality matters (`eval-harness`)
4. **Lineage** for human edits (`artifact-store`)

### Hard rules

- Provider SDKs stay inside `packages/model-gateway` — the frontend never calls AI vendors directly.
- Agents do not write unvalidated artifacts; they go through schemas + eval.
- Binary media stays out of git (`data/` or object storage).
- Generation strategy in the UI (Fast / Balanced / Best) maps to routed models (e.g. Seedance, Kling, Runway) — catalog-first; live APIs land behind the gateway.

See also: [`docs/architecture.md`](docs/architecture.md), [`docs/workflows.md`](docs/workflows.md), [`docs/api-model-requirements.md`](docs/api-model-requirements.md), [`CLAUDE.md`](CLAUDE.md).

---

## Repository map

| Path | Role |
| --- | --- |
| `src/` | Primary Vite / TanStack web app (creator workspace + landing) |
| `apps/web/` | Deployable web surface (often mirrored with `src/`) |
| `apps/api`, `apps/worker` | Product API and long-running jobs |
| `packages/*` | Schemas, model gateway, prompt/eval/experiment harness, orchestrator |
| `services/` | Domain workflows (intelligence, media, reaction, memory…) |
| `prompts/`, `skills/` | Versioned AI behavior |
| `docs/` | Decisions, contracts, design |
| `docs/screenshots/` | README product screenshots (add here) |

---

## Run locally

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:8080/** (or `http://localhost:8080/`).

| Path | What you get |
| --- | --- |
| `/` | Marketing landing |
| `/home` | Project list |
| `/guide` | 2–3 min quick tour |
| `/intake` → `/workspace` → `/packaging` → `/insight` → `/analytics` | Full sample loop |

Press **?** in the app for page Help, or **⌘K** for the command palette.

---

## Product principles (short)

1. Prefer **typed artifacts** over loose prose between stages.
2. Keep AI **inspectable** — prompt, model, cost, latency, eval.
3. Treat **human edits** as lineage.
4. Trace every video back to experiment → brief → scenes → package → learning.
5. Design for **resumability** — partial failure must not force a full restart.

---

## Status

Scaffold + interactive frontend demo of the closed loop. Backend harness packages and live model APIs are implemented from the center outward (`schemas` → gateway → prompts → eval → orchestrator → api/worker). The sample project is UI-complete so product and design can be evaluated before wiring production generation.

---

## License

UNLICENSED — private product repository.
