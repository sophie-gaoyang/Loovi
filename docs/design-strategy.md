# Loovi Frontend Design Strategy (v1.1)

The single document that governs every frontend build decision. Folds in the v1.0 evaluation (R1–R8), the requirements gap analysis (D1–D6, G1–G8), and the missing-entirely items (a11y, perf, state, errors, edit lineage, copy voice).

## Changelog from v1.0
- 8-vs-9 stage ambiguity resolved — §2.2 lists the canonical 9 stages.
- Mock data bound to `packages/schemas` types (§5).
- Intake fields enumerated (§3.2).
- Stack divergence documented: TanStack Start + Vite, mirrored to `apps/web/` (§9).
- Over-tall shell fixed — Header + LoopRail merged into 64px strip; LoopRail collapsible (§2.2, R1).
- Typewriter narration removed; skeleton-shimmer reveal only (§3.3, R2).
- Three wedges collapsed to two: Glass-box Production + Closed-loop Learning (§0, R3).
- Cmd-K moved Phase 1 → Phase 6 (§6, R5).
- Elevation contradiction resolved (§1.3, R6).
- Workspace responsive breakpoints defined (§3.3, R7).
- "47 things" counter reframed as a real ledger (§3.6, R8).
- Token→utility mappings made explicit (§1.1).
- Status vocab gains EDITING + GENERATED (§1.6).
- Shareable deep-link routes added (§2.3).
- AI-Led Interview promoted to first-class section (§3.5, G3).
- New: §11 Accessibility, §12 Performance budget, §13 State management, §14 Error taxonomy, §15 Edit lineage UX, §16 Copy voice.

## Changelog from v1.1 → v1.2
- New §17 — YouTube reference patterns and what Loovi borrows / inverts. Folds in the 2024 brand refresh, 2025 Studio updates (Ask Studio, A/B testing, simplified Advanced Analytics), and current viewer behavior data (23.7% avg retention, 55% drop in first 60s, valued-watch-time shift).
- §1.4 — adds **ambient project color** as an optional accent derived from the active project's thumbnail / poster frame. Opt-in, never replaces semantic tokens.
- §1.5 — codifies **single-solid-CTA-per-screen**, mirroring YouTube's red Subscribe convention (already enforced by `NextMoveBar` — now written down).
- §3.6 — Analytics gains a planned **Advanced Mode** pivot view, modeled on YouTube Studio's 2025 simplified advanced analytics.
- §3.8 — Reaction Lab gains explicit lineage from YouTube's audience-retention chart with timestamp scrubber.

---

## 0. Strategic Foundation

### Product positioning
Loovi is the harness around YouTube video creation: a closed-loop workspace where every artifact is inspectable, every approval is tracked, and every published video makes the next one smarter.

### The two defensible UX wedges
Every feature must reinforce at least one. If it reinforces zero, cut it.

1. **Glass-box Production** — every step of the loop is visible, every AI artifact shows prompt version, model, cost, latency, eval status, and human edit history. Nothing is a black box. (Subsumes the v1.0 "Loop visibility" + "Lineage inspection" wedges — they share components and reinforce the same trust mechanic.)
2. **Closed-loop Learning** — viewer reactions and analytics produce one-click edits applied back to the brief, and channel memory seeds the next experiment.

### What Loovi is NOT
❌ Not a chatbot UI · ❌ Not a video editor (Descript/CapCut own that) · ❌ Not a raw generation playground (Runway owns that) · ❌ Not a one-shot clipper (Opus Clip owns that) · ❌ Not a finished-video review tool (Frame.io owns that)

### Target user
Primary: prosumer YouTube creator running 2–8 video experiments/month. Secondary: small media team (2–5 people). Default density = comfortable; power-density toggle deferred to Phase 7+.

---

## 1. Design System

### 1.1 Color tokens (`src/styles.css`, oklch)

All tokens defined in `:root`/`.dark` AND mapped in `@theme inline { --color-<name>: var(--<name>) }` so they reach Tailwind utilities. **Tokens that aren't mapped don't exist.**

```
/* Surfaces */
--background:        oklch(0.14 0.012 250)
--surface:           oklch(0.18 0.014 250)
--surface-elevated:  oklch(0.22 0.016 250)
--surface-hover:     oklch(0.24 0.016 250)
--border:            oklch(0.28 0.012 250)
--border-strong:     oklch(0.36 0.014 250)

/* Text — raised lightness for WCAG AA on --background */
--foreground:        oklch(0.96 0.005 250)
--muted-foreground:  oklch(0.72 0.010 250)   /* was 0.65 */
--subtle-foreground: oklch(0.58 0.008 250)   /* was 0.50; AA at 14px+ only */

/* Brand */
--primary:           oklch(0.72 0.18 265)    /* electric indigo */
--primary-glow:      oklch(0.78 0.20 280)
--primary-foreground:oklch(0.99 0.005 250)

/* Semantic */
--accent:            oklch(0.78 0.16 55)     /* warm amber — APPROVAL GATES ONLY */
--success:           oklch(0.74 0.16 155)
--warning:           oklch(0.78 0.15 75)
--destructive:       oklch(0.62 0.22 25)

/* Domain */
--scene-track:       oklch(0.30 0.04 250)
--lineage:           oklch(0.55 0.08 280)
```

**Required `@theme inline` mappings** (otherwise unreachable from components):
`--color-surface`, `--color-surface-elevated`, `--color-surface-hover`, `--color-border-strong`, `--color-subtle-foreground`, `--color-primary-glow`, `--color-scene-track`, `--color-lineage`, `--color-success`, `--color-warning`.

**Gradients (rare, intentional):** `--gradient-primary` (indigo → violet, hero/primary CTA + Loop Rail fill); `--gradient-cinematic` (90% transparent vignette on hero panels).

**Hard rule:** No raw color classes in components (`bg-blue-500`, `text-white`). PRs that violate this are rejected.

### 1.2 Typography
Three families (down from four — Inter Tight collapsed into Inter with optical sizing).

| Use | Font | Weight | Size |
|---|---|---|---|
| Display titles | Inter (opsz 28+) | 600 | 28–40px |
| Section headers | Inter | 600 | 18–22px |
| Body / UI | Inter | 400–500 | 14–15px |
| Editorial brief text | Fraunces | 400 | 18–20px (Brief artifact only) |
| Metadata, prompts, model IDs, lineage | JetBrains Mono | 400–500 | 11–12px |

Mono-for-metadata is sacred — it's the single biggest "harness, not chatbot" signal. Total webfont budget: ~280KB subset, `font-display: swap`. Fraunces + Mono load on first navigation to `/workspace`, not in shell bundle.

### 1.3 Spacing, radius, elevation
- 8px grid; 4px allowed for icon padding.
- Card padding: 16px (compact), 20px (comfortable), 32px (hero).
- Section gap: 24–32px.
- `--radius: 0.625rem` (10px); pills: 9999px; modals: 12px.

**Elevation principle:** Elevation is signaled by hairline borders + inset top-glow `inset 0 1px 0 oklch(1 0 0 / 0.04)`. **One named exception:** modal scrim shadow uses `0 8px 32px oklch(0 0 0 / 0.4)`. No other drop shadows exist. No nested boxed cards — use dividers inside cards.

### 1.4 Motion

| Token | Duration | Easing | Use |
|---|---|---|---|
| `--ease-out` | 200ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Default UI |
| `--ease-stage` | 400ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Stage transitions |
| `--ease-celebrate` | 1200ms | `ease-out` | Loop completion shimmer |

**Restraint:** route changes = 200ms cross-fade only. Loading = skeleton, never spinner. LoopRail = pulse only on actively-running stage. Approval = scale 0.96→1 + check icon morph.

**Banned:** parallax, glow trails, particles, bouncing buttons, neon shadows, **typewriter character-streaming** (it's a chatbot affordance — scenes appear via skeleton-shimmer block reveal). All non-essential motion respects `prefers-reduced-motion`.

### 1.5 Iconography
`lucide-react` only. 1.5px stroke. 16px (inline), 18px (buttons), 20px (nav). Reserved vocabulary: `Clapperboard`→scenes · `FileVideo`→assets · `Sparkles`→AI generate · `GitBranch`→variants · `FlaskConical`→experiments · `Gauge`→analytics · `Eye`→reaction lab · `ShieldCheck`→approved · `CircleDot`→in review · `Workflow`→loop · `History`→lineage · `PencilLine`→human edit.

### 1.6 Status vocabulary (color + glyph, color-blind safe)

| Status | Color | Glyph | When |
|---|---|---|---|
| GENERATED | muted | ○ | Initial AI generation, untouched |
| EDITING | info (primary, dimmed) | ✎ | Human has uncommitted local edits |
| REVIEW | accent (amber) | ◐ | Awaiting human approval |
| APPROVED | success | ✓ | Human signed off |
| REJECTED | destructive | ✗ | Human rejected, regenerate needed |
| SUPERSEDED | subtle | ⤴ | Replaced by newer version |
| RUNNING | primary | ● (pulse) | AI actively generating |
| FAILED | destructive | ⚠ | Eval gate failed |

(`DRAFT` from v1.0 was ambiguous — split into `GENERATED` for AI output and `EDITING` for human-in-progress.) All pills: 11px JetBrains Mono, uppercase, 6px horizontal padding, 2px vertical, capsule.

---

## 2. Information Architecture

### 2.1 Top-level navigation (5 sections, fixed order)
`Intake → Workspace → Packaging → Insight → Analytics` — sidebar nav matches the production sequence, not alphabetical or frequency.

### 2.2 Persistent shell
**Total chrome: 64px top + sidebar (240px expanded / 56px icon-mode). Down from 148px in v1.0.**

- **Sidebar** — 5 nav items + project switcher at top + memory/settings at bottom.
- **TopStrip (64px)** — merges old ProjectHeader + LoopRail. Layout: project name + stage chip (left) · LoopRail centered · primary metric + last-saved + share/export (right).
- **NextMoveBar** — floating bottom-right pill (not full-width sticky). Context-aware primary CTA + ⌘↵ shortcut hint.
- **CmdK Palette** — global, summoned anywhere (built in Phase 6).

**LoopRail behavior:** First-time users see expanded labels. After first stage completion, rail collapses to a 6px progress strip with hover-to-expand. State persists per user.

**The 9 canonical loop stages** (LoopRail's source of truth):
1. **Intake** — channel/asset/idea collection
2. **Diagnosis** — patterns, opportunities, risks
3. **Brief** — promise, hook, audience, format
4. **Scene Graph** — ordered scenes with prompts and narration
5. **Media Generation** — image/video/audio/subtitle assets
6. **Assembly** — render manifest, timeline lock
7. **Packaging** — title/description/thumbnail/chapters
8. **Reaction Lab** — viewer research and interview synthesis
9. **Learning Update** — channel/audience/creative/operational memory

(v1.0 said "9-stage rail" but the brief implied 8. Resolved by promoting Assembly to a first-class stage between Media Generation and Packaging — it has its own artifacts and approval gate.)

### 2.3 Routes (TanStack Router, file-based)
```
src/routes/
  __root.tsx                              — shell wrapper
  index.tsx                               — project dashboard
  intake.tsx                              — /intake
  intake.$projectId.tsx                   — /intake/:projectId (shareable)
  workspace.tsx                           — /workspace
  workspace.scene.$sceneId.tsx            — /workspace/scene/:sceneId
  packaging.tsx                           — /packaging
  insight.tsx                             — /insight
  analytics.tsx                           — /analytics
  analytics.experiment.$expId.tsx         — /analytics/experiment/:expId (shareable)
  memory.tsx                              — /memory (channel memory ledger)
  settings.tsx                            — /settings
```

Every route exports `head()` with **unique** title + description + og:title (enforced by §7 quality gate). Hash anchors only for in-page TOCs.

### 2.4 Project switcher
Top of sidebar; click → dropdown with recent 8 projects, each showing a mini-loop-rail. Abandoned projects (no activity 7+ days) get a subtle pull-back glow. "Create new project" lives at the bottom of the dropdown — never as a primary CTA in the shell.

---

## 3. The Five Screens

### 3.1 Project Dashboard (`/`)
Quick status across all experiments + entry point to new work. Grid of project cards (mini-loop-rail, primary metric sparkline, stage chip, last activity). Above grid: "Live: last published" widget with one-click "Start next experiment from this learning →". Empty state: "Start with my channel" (primary) + "Try a demo project" (secondary). Never one path.

### 3.2 Intake (`/intake`)
Two-column. Left = progressive form (12 fields revealed in 4 sections). Right = live preview pane updating as user types (channel favicon+name fetched within 400ms).

**Sections (revealed sequentially):**
1. **Project Setup** — project name, creator/channel, target audience, content goal, target language/market
2. **Inputs** — video idea (textarea), YouTube channel URL, competitor channel URL, existing video URL, upload placeholders (images / PDF / long video / subtitles)
3. **Experiment Design** — goal, hypothesis, primary metric, secondary metrics, variant ideas
4. **Generated Diagnosis Preview** — shown after "Run diagnosis": 3 patterns, 3 opportunities, 3 risks, 3 recommended briefs

(Field list bound to `docs/lovable-frontend-brief.md` §"Intake".)

**Fast-path onboarding** (renamed from "90-second"): paste channel URL → skeleton diagnosis (cached templates while live runs in background) → pick one auto-generated brief → arrive in Workspace with scenes pre-generating. The *shape* of the path matters; time depends on real APIs. UI shows honest progress, never a fake progress bar.

### 3.3 Workspace (`/workspace`) — the daily-use surface, highest polish budget
~80% of session time.

**Three-column layout (resizable, persisted):**

| Column | Width | Contents |
|---|---|---|
| Left: Stage Sidebar | 240px | Vertical pipeline of 9 stages with status dots; click opens that stage's artifact |
| Center: Artifact Editor | fluid | Selected artifact — Brief card, Scene card, Asset review |
| Right: Harness Panel | 320px | `promptVersion · provider · model · evalStatus · costUsd · latencyMs · lineage tree · humanEditCount · "Inspect prompt →"` (fields bound to `packages/schemas` `ModelRun`) |

**Bottom strip:** Scene Timeline (film-strip — thumbnails, duration ticks, audio waveform, subtitle track, amber approval markers). Visible whenever a scene-related artifact is open.

**Responsive breakpoints:**
- ≥1440px: full three-column
- 1024–1439px: Harness Panel becomes slide-over drawer (toggle in TopStrip)
- 768–1023px: Stage Sidebar collapses to icon rail; Harness drawer
- <768px: single column, current artifact only; LoopRail collapses to current+next stage

**Key interactions:**
- Drag scene cards to reorder (lift + shadow on grab)
- **Slash menu, fixed vocabulary** in narration/prompt fields: `/regenerate`, `/shorten`, `/lengthen`, `/add-hook`, `/make-mysterious`, `/make-direct`. Closed set, not open-ended (prevents chatbot drift).
- **Streaming generation:** scene cards fill via skeleton → indigo shimmer → final content appears as a block. **No character-by-character typewriter.**
- Approval gate = full-width amber bar at top of artifact, collapses to green hairline when approved
- Optimistic approvals + 5s undo toast
- Edit lineage visible (see §15)

### 3.4 Packaging (`/packaging`)
Sections (scroll, not tabs — encourages full review):
1. **Title Variants** — 3-card showdown with predicted CTR bars + risk notes
2. **Description** — editable with chapters, hashtags, pinned comment
3. **Thumbnail Concepts** — shown at actual mobile size (88×50) next to desktop. Mobile readability score + promise alignment indicator
4. **A/B Test Plan** — changed/controlled variables, success metric, decision rule in plain English ("Ship variant B if CTR > 6% after 1k impressions")

### 3.5 Insight (`/insight`) — Insight-to-Action wedge, extra polish budget
1. **Reaction Session** — video preview + webcam status placeholder + sampled frames strip + start/stop test buttons
2. **Visual Reaction Analysis** — engagement, attention stability, emotional peaks, confusion moments, **confidence/caveats prominent** (cautious framing — every signal carries a confidence band)
3. **AI-Led Interview (first-class section, not sidebar):**
   - Chat transcript with timestamp-grounded questions and viewer quotes
   - Each AI question shows the harness metadata that produced it (prompt version, model, why this question now)
   - Quotes link back to scrubber position
   - Transcript exportable as artifact
   - This is a Lineage signal — shows "structured AI research" vs "AI chatting"
4. **Recommended Edits** — anchored frame-precise comments (Frame.io-inspired). Click any frame on scrubber → see flagged moment + "Apply edit to scene 03" one-click button. **The most polished interaction in the app.**

### 3.6 Analytics (`/analytics`)
1. **Experiment Overview** — goal, hypothesis, variants, status
2. **Performance Cards** — CTR, 30s retention, AVD, engagement rate, viewer confusion score
3. **Variant Comparison** — side-by-side, winner highlighted in success-green
4. **Learning Updates** — channel/audience/creative/operational memory cards with confidence + supporting artifacts
5. **Channel Memory Ledger preview** — 3-row "Latest learnings" with link to full ledger at `/memory`. **No "47 things" growing-counter framing** — it's a serious epistemic record with sources, weights, and decay, not a gamified score.
6. **Model/Prompt Health** — prompt versions, model runs, cost, latency, failed gates (data from `modelMetadata.ts`)

CTA at bottom: "Apply learnings to next project →" (seeds next intake — closes the loop).

---

## 4. Component Architecture

### 4.1 Naming
Named by product concept, not UI primitive. `SceneCard` not `Card`. `ApprovalGate` not `Banner`. `LoopRail` not `Stepper`.

### 4.2 Inventory (build order in §6)
- **Shell (Tier 1):** `AppShell` · `TopStrip` (project header + loop rail merged) · `LoopRail` · `NextMoveBar` · `StageSidebar`
- **Artifact primitives (Tier 2):** `ArtifactCard` · `StatusPill` · `HarnessMetadataPanel` · `LineageBreadcrumb` · `ApprovalGate` · `PromptRunBadge` · `ModelRunBadge` · `EditLineageDrawer`
- **Workspace (Tier 3):** `SceneCard` · `SceneTimeline` · `BriefCard` · `AssetCard` · `SlashMenu` · `StreamingScenePlaceholder`
- **Packaging (Tier 4):** `TitleVariantCard` · `ThumbnailConceptCard` · `ABTestPlanCard` · `DescriptionEditor`
- **Insight (Tier 5):** `ReactionScrubber` · `AnchoredCommentPin` · `ReactionAnalysisCard` · `InterviewTranscript` · `RecommendedEditCard`
- **Analytics (Tier 6):** `MetricCard` · `VariantComparison` · `LearningUpdateCard` · `ChannelMemoryLedger` · `ModelHealthCard`
- **Power-user (Tier 6):** `CmdKPalette`
- **Empty/onboarding:** `OnboardingWizard` · `EmptyStateLaunchpad` · `LiveLastPublishedWidget`

### 4.3 Rules
- All components consume design tokens. Zero hardcoded colors.
- Every artifact component accepts `status`, `lineage`, `harness` props uniformly — even if not displayed yet.
- Loading state = skeleton matching real shape. Never spinner.
- Empty state = launchpad with primary + secondary CTA. Never blank.
- Error state = inline message + retry action. Never modal. (See §14.)

---

## 5. Mock Data Strategy

All mocks live in `src/lib/mock/` and are **typed against `packages/schemas`** so future backend wiring is a drop-in.

```
src/lib/mock/
  experiment.ts            — Experiment
  growthDiagnosis.ts       — GrowthDiagnosis
  videoBrief.ts            — VideoBrief
  sceneGraph.ts            — SceneGraph (with full lineage)
  assetManifest.ts         — AssetManifest + AssetManifestItem[]
  youtubePackage.ts        — YouTubePackage
  viewerResearchReport.ts  — ViewerResearchReport
  learningUpdate.ts        — LearningUpdate[]
  modelMetadata.ts         — ModelRun[] (referencing prompts/registry.yaml IDs)
  failedRun.ts             — at least one FAILED + REJECTED fixture
  project.ts               — composes the above into demo projects
```

**Quality rules:**
- Realistic creator language ("Mystery-first science short", not "Test Project 1")
- Every AI-generated artifact has populated harness metadata (no nulls)
- **Three demo projects:** one fully complete (showcase loop closure), one mid-flight (showcase stage rail), one with a failed run (exercises §14 error states)
- Numbers reasonable to a real creator: CTR 4–8%, retention 35–55%, costs $0.01–$0.20
- Prompt versions match IDs in `prompts/registry.yaml` so the harness panel feels real

---

## 6. Build Sequence

### Phase 1 — Foundation (visible chrome on every screen)
1. Design tokens in `src/styles.css` (with `@theme inline` mappings, fonts, spacing, motion)
2. Inter + Fraunces + JetBrains Mono with `font-display: swap`
3. `AppShell` + `TopStrip` (merged 64px header+rail) + `LoopRail` (collapsible) + `NextMoveBar` (floating)
4. `StageSidebar` + project switcher
5. `StatusPill` + `LineageBreadcrumb` + `HarnessMetadataPanel`
6. Mock data scaffolding for one demo project

**Acceptance:** navigating between empty Intake/Workspace/Packaging/Insight/Analytics shows the full shell; the LoopRail correctly highlights the current stage based on route; the NextMoveBar shows a contextual CTA. Even with no content, the app feels like Loovi.

### Phase 2 — Workspace
1. `BriefCard` with editable promise/hook/audience + `ApprovalGate`
2. `SceneCard` + drag-to-reorder
3. `SceneTimeline` film-strip
4. `AssetCard` with harness metadata
5. `SlashMenu` (fixed vocabulary) inside narration fields
6. Skeleton-shimmer scene generation animation
7. `EditLineageDrawer` (see §15)

**Acceptance:** open demo project, see brief + 6 scenes + timeline, approve a scene, regenerate via slash menu, watch skeleton-shimmer generation, view edit lineage on any artifact.

### Phase 3 — Intake & onboarding
1. Intake form with progressive reveal + live preview (12 fields per §3.2)
2. Fast-path onboarding (paste URL → skeleton diagnosis → pick brief → workspace)
3. Empty state launchpads on dashboard

### Phase 4 — Packaging
Title variants with predicted CTR bars; description editor with chapters; thumbnail concepts at mobile + desktop scale; A/B test plan card.

### Phase 5 — Insight (extra polish budget)
Reaction scrubber + emotional waveform; anchored frame-precise comment pins; AI-Led Interview (first-class per §3.5); Recommended Edits with one-click "Apply to scene" — must be buttery.

### Phase 6 — Analytics, loop closure, power-user
Performance metric cards; variant comparison; learning update cards; channel memory ledger (`/memory`); "Apply learnings to next project →" CTA wiring back to Intake; **`CmdKPalette`** (deferred from Phase 1 — only earns its keep with 30+ commands).

### Phase 7 — Retention polish
Live last-published widget on dashboard; loop-completion celebration shimmer; undo system across all generate/approve/edit actions; keyboard shortcut overlay (`?` key); `prefers-reduced-motion` audit; WCAG AA contrast audit.

---

## 7. Quality Gates (every PR must pass)
1. **Token discipline:** zero hardcoded colors, zero `text-white`/`bg-black`.
2. **Loop visibility:** LoopRail renders on every authenticated route and highlights the current stage.
3. **Next Move:** every screen has a contextual primary CTA in the NextMoveBar.
4. **Empty states:** every empty state has a launchpad with two CTAs.
5. **Status + glyph:** every status pill has both color and glyph.
6. **Lineage present:** every AI-generated artifact shows harness metadata bound to `packages/schemas`.
7. **Keyboard:** every primary action has a shortcut, surfaced in tooltip.
8. **Reduced motion:** all non-essential animation disabled under `prefers-reduced-motion`.
9. **Mobile graceful degradation:** harness drawer; loop rail collapses; sidebar off-canvas (per §3.3 breakpoints).
10. **Mock data realism:** no "lorem ipsum", no "Test 1".
11. **Route metadata:** every route exports `head()` with unique title + description + og:title.
12. **Contrast:** every foreground/background pair passes WCAG AA (verified in `docs/design-tokens.md`).

---

## 8. Anti-patterns (never ship)
❌ Chatbot bubble UI as a primary surface
❌ AI avatar / persona icons (no robot heads, no smiley LLM mascots)
❌ Typewriter character-by-character text streaming
❌ Purple-pink AI gradients, glowing orbs, magic-wand iconography
❌ Pure black `#000` backgrounds (use deep blue-black)
❌ Cyan/teal accents (too "generic AI startup")
❌ Glassmorphism, heavy drop shadows
❌ Emojis in UI chrome
❌ Spinners (always skeletons)
❌ Modals for errors (always inline — see §14)
❌ Blank-canvas empty states
❌ Tabs that hide critical sections users need to see together
❌ Hash-anchor "single-page" navigation for major sections
❌ Asking for sign-up before showing first AI value
❌ Gamified counters ("47 things learned!") — use real ledgers
❌ Fake progress bars during real async work

---

## 9. Decisions deferred (called out before they trip a future build)
- **Stack divergence (resolved, documented):** Original brief specified Next.js App Router. Lovable scaffold runs Vite + TanStack Router/Start. We use TanStack Start. Generated frontend lives in `src/` (live preview) and is mirrored to `apps/web/src/` to satisfy the monorepo structure in `LOVABLE.md`. **Mirror policy:** any change to `src/routes/`, `src/components/`, `src/lib/mock/` must be copied to `apps/web/` in the same PR.
- **Real-time collaboration cursors** — out of scope v1; designed-for in v2.
- **Mobile native app** — web-responsive only for v1.
- **Theme switcher** — dark-only for v1; light theme is a v2 design exercise.
- **Internationalization** — copy in English; structure tokens-ready for i18n.
- **Real backend wiring** — all data mocked until product-eng explicitly asks for Cloud integration.
- **Power-density toggle** — defined in §0 but not implemented until Phase 7+.

---

## 10. North-star test for any future feature
1. Does it reinforce one of the **two wedges** (Glass-box Production / Closed-loop Learning)?
2. Does it have a clear **next move** after it?
3. Does it work with **no real data** (mock-friendly)?
4. Does it respect the **calm aesthetic** (no neon, no chatbots, no spinners)?

If any answer is no → don't ship it, or rework until all four are yes.

---

## 11. Accessibility
- **Contrast:** every foreground/background pair tested for WCAG AA. `--muted-foreground` raised to L=0.72; `--subtle-foreground` to L=0.58 (AA at 14px+ only — not used for small text).
- **Focus:** visible 2px `--border-strong` ring on all interactive elements; `:focus-visible` only.
- **LoopRail ARIA:** `role="progressbar"` with `aria-valuenow` (current stage index), `aria-valuemin=1`, `aria-valuemax=9`, plus `aria-label="Production loop, stage X of 9: <stage name>"`.
- **Status pills:** `aria-label` includes status name (color-blind users on screen readers get the same info).
- **Streaming generation:** announced via `aria-live="polite"`; skeleton-shimmer is `aria-hidden`, only completed content is announced.
- **Slash menu:** full keyboard nav; `role="listbox"` with `aria-activedescendant`.
- **Reduced motion:** `prefers-reduced-motion: reduce` disables shimmer, cross-fades, scale-on-approve. Status changes still animate via opacity-only transitions <100ms.
- **Keyboard shortcuts:** every primary action has one; overlay summoned with `?`.

---

## 12. Performance budget
- **Shell bundle:** ≤80KB gzipped (AppShell + TopStrip + LoopRail + NextMoveBar + StageSidebar + tokens). Loaded on every route.
- **Per-route bundle:** ≤40KB gzipped after route-level code splitting.
- **Webfonts:** ≤280KB total (Inter + Fraunces + Mono, subset). Inter loads in shell; Fraunces + Mono load on first navigation to `/workspace`.
- **First contentful paint:** <1.2s on cable; <2.5s on slow 3G.
- **Largest contentful paint:** <2.0s on cable.
- **Interaction to next paint (INP):** <200ms for slash menu, drag-to-reorder, approval click.
- **Route transition:** <100ms perceived (cross-fade is 200ms but skeleton shows immediately).
- **Mock data files:** lazy-imported per route, not bundled in shell.

---

## 13. State management
- **Route state (URL):** TanStack Router for navigation, route params, search params. Deep links (`/workspace/scene/:sceneId`, `/analytics/experiment/:expId`) are first-class.
- **Server-state (artifacts):** TanStack Query, even against mocks. Keys mirror artifact IDs (`['scene', sceneId]`, `['brief', briefId]`). Mock fetchers in `src/lib/mock/` simulate latency (50–200ms) so loading states are exercised in dev.
- **Optimistic updates:** TanStack Query `onMutate` for approvals/rejections; rollback on error. 5s undo toast tied to mutation key.
- **Local UI state:** React `useState` / `useReducer` per component. No global store unless 3+ components need the same state.
- **Persisted UI state** (sidebar collapsed, column widths, LoopRail expanded/collapsed): `localStorage` via a tiny typed wrapper at `src/lib/storage.ts`. Never store artifact data in localStorage.
- **No Redux, no MobX, no Jotai** for v1 — TanStack Query + URL + local state cover everything.

---

## 14. Error taxonomy
All errors render **inline** (never modal) with a defined treatment:

| Error class | Where it shows | UI | Retry |
|---|---|---|---|
| **Network failure** | Inside the artifact card | Hairline destructive border + inline message + Retry button | Manual button |
| **Model timeout** | HarnessMetadataPanel + artifact card | Status pill → `FAILED ⚠` + "Model timed out at Xs" | "Retry with same prompt" |
| **Quota exhausted** | NextMoveBar + artifact card | Warning amber band + "Upgrade or wait Xh" | Disabled until reset |
| **Rate limit** | Artifact card | "Retrying in Xs…" countdown, auto | Auto with backoff |
| **Invalid input** | Inline under field | Destructive helper text + field highlight | User-corrected |
| **Eval gate failed** | HarnessMetadataPanel | `FAILED ⚠` + "Failed gate: <name>" + "Regenerate" + "Override (logged)" | Two paths |
| **Schema validation** (mock data drift) | Toast in dev only | Dev-only red toast with link to fixture file | N/A |

No spinners. No blocking modals. No silent failures (every error logs to the lineage tree).

---

## 15. Edit lineage UX
The Glass-box wedge requires that human edits are **first-class data, preserved as lineage, not overwritten**. Concrete UI:

- **`EditLineageDrawer`** opens from the right side of any artifact (icon: `History`). Shows reverse-chronological list of versions:
  - `v3 — APPROVED · you · 2h ago`
  - `v2 — EDITING · you · 2h ago · "tightened hook"`
  - `v1 — GENERATED · gpt-4o · prompt v3.2 · 2h ago`
- **Inline diff view** when comparing two versions (red strike / green underline at word level for text; thumbnail diff for images).
- **Each version is restorable** — restoring creates a new version (`v4`) marked `SUPERSEDED ⤴` for v3, never deletes.
- **`humanEditCount`** in the HarnessMetadataPanel links to the drawer.
- **AI regenerations preserve human edit context** — when slash-menu `/regenerate` runs, the prompt includes "preserve the user's edits to the hook" as system context. This is shown in the resulting `ModelRun` metadata so users can see how their edits influenced the next generation.

---

## 16. Copy voice
The visual system is calm and editorial; the words must match.

**Do:**
- Noun phrases for status and labels ("Awaiting approval", "Scene 3", "Last published 2 days ago")
- Plain language for decisions ("Ship variant B if CTR > 6% after 1k impressions")
- Cautious framing for inferred signals ("Likely confusion at 0:34 — confidence 62%")
- Mono font for anything machine-generated (model IDs, prompt versions, costs)

**Don't:**
- Exclamation marks in chrome (`Generated!` → `Generated`)
- Second-person hype ("You crushed it!" → just show the metric)
- Verbs that imply emotion the AI can't have ("I think…", "Let's…", "I'm excited to…")
- Emoji in UI chrome (allowed only in user-generated content like pinned comments)
- Marketing adjectives ("Powerful new AI" → "GPT-4o, prompt v3.2")
- Ellipses for personality ("Hmm…" → "Generating")

**Tone reference:** Linear's product copy. Notion's empty states. YouTube Studio's metric labels. Never ChatGPT's chattiness.

---

## 17. YouTube reference patterns

Loovi sits one layer above YouTube — it is the harness that produces what creators publish to YouTube and reads back what YouTube reports. The visual and interaction language should feel **adjacent to YouTube Studio**, not adjacent to consumer YouTube. This section catalogs what we borrow, what we invert, and what we explicitly reject, grounded in the 2024–2025 state of the platform.

### 17.1 Two YouTubes, two design languages

YouTube ships two surfaces with deliberately different design languages. Loovi must understand the difference because it lives next to **both** in the creator's day.

| Surface | Audience | Visual register | What we learn |
|---|---|---|---|
| **youtube.com** (consumer) | Viewers | Brand-forward: red accents, ambient color halos, large thumbnails, generous whitespace, pill buttons, single solid CTA (Subscribe) | Restraint with color; the *content* is the UI; one dominant CTA at a time |
| **studio.youtube.com** (Studio) | Creators | Sober ops tool: near-monochrome, dense tables, tabular numbers, small icons, Material chrome, charts with one accent color | Dense data is fine if typography is calm; tables beat cards for repeatable workflows; charts use one accent, never rainbow |

**Loovi's position:** closer to Studio than to consumer YouTube. Dense, monochrome, tabular, with a single accent CTA. Consumer-YouTube cues (ambient color, large thumbnails) appear only inside artifact previews — never in the chrome.

### 17.2 Patterns Loovi borrows directly

These map cleanly onto patterns we already ship; this section names the lineage so future contributors don't drift.

1. **Audience-retention curve as a primary diagnostic.** YouTube Studio's orange retention line over a horizontal video-length axis with a thumbnail scrubber is the most legible viewer-behavior visualization on the web. `ReactionScrubber` (§3.7) is a direct descendant. Keep the dual-trace (retention + sentiment) only because we have a second signal worth showing; collapse to single-trace if sentiment is missing rather than padding with noise.
2. **Single solid CTA per screen.** YouTube's homepage has exactly one solid red button (Subscribe) on a video page — everything else is a translucent pill. `NextMoveBar` enforces the same rule for Loovi. Codified now in §1.5.
3. **Pill metadata chips with mono numerals.** Studio's analytics cards show metric + delta + sparkline in a tight vertical stack with `tabular-nums`. Our `PerformanceMetricCard` and `StatusPill` follow the same grammar.
4. **Right-side preview while editing.** Studio's upload flow shows a "how this card will appear in search / up-next" preview pinned to the right. Intake's live brief preview (§3.2) plays the same role for the brief artifact. Extend the pattern to Packaging — the title/thumbnail editor should show a YouTube-shaped preview pinned right.
5. **Filterable content table with bulk actions.** Studio's Content tab is the canonical creative-ops table: thumbnail · title · visibility · date · views · CTR · likes ratio. Memory ledger and (eventually) project list should keep this column grammar — thumbnail-or-icon first, dense middle, numeric tail.
6. **Chip rail for cheap horizontal filtering.** Consumer YouTube's "All / Music / Live / Gaming…" chips and Studio's date-range chips. Already used on `/memory` for memory-type filtering; extend to `/analytics` for time-window filtering.
7. **Empty states with one illustration + one CTA.** Studio's empty content tab is a friendly Material illustration above a single primary action. Loovi's launchpad card on the dashboard is in the same spirit — keep it.
8. **Saved reports.** Studio's 2025 Advanced Analytics overhaul lets creators save a configured report for re-use. Plan a "save view" capability for `/analytics` Advanced Mode (§17.5).

### 17.3 Patterns Loovi inverts

These patterns work for YouTube but would actively harm a creative-ops harness.

1. **Ambient color as full-bleed background.** YouTube samples the player's dominant color into a halo behind the player. Loovi uses a **derivative**: optionally color the active project's accent (badge, sidebar selection, primary glow) using the dominant color of its current thumbnail/poster. We do **not** bleed it across the whole canvas — it would compete with status semantics. See §1.4.
2. **Recommendation rail as next click target.** YouTube's right rail is the growth engine. Loovi's "next click" is the **next stage in the loop**, not a recommendation. The `NextMoveBar` is structurally a single-action equivalent of YouTube's Up Next — but the action is determined by loop position, not a model's recommendation.
3. **Auto-play next.** YouTube auto-advances. Loovi never auto-advances stages. Every stage transition is a deliberate human approval (per §0 wedge 1, glass-box production).
4. **Infinite scroll feed.** Consumer YouTube's home is an infinite algorithmic feed. Loovi's dashboard is a finite, named list of experiments. Pagination by intent — "completed loops", "running", "queued" — never by infinite scroll.
5. **Hover preview thumbnails.** YouTube's hover-to-preview is delightful for browsing. For Loovi assets, hover triggers **lineage** (who edited what, when), not playback. Playback requires explicit click.

### 17.4 Patterns Loovi explicitly rejects

Worth naming so we don't accidentally drift toward them under "make it more familiar" feedback.

- ❌ **Red as the brand accent.** Reserved by YouTube; using it would make Loovi feel like a Studio reskin. Loovi keeps electric indigo (§1.1).
- ❌ **Subscribe-style follow buttons.** Loovi has no social graph.
- ❌ **Comment threads as primary content.** Comments appear only inside the Reaction Lab, anchored to timestamps — never as a standalone feed.
- ❌ **Like/dislike affordances on AI artifacts.** Approval is binary and tracked as lineage (APPROVED / REJECTED / REVIEW). A thumbs-up shadow ledger would create two competing truths.
- ❌ **Notification bell with a red dot.** Loovi notifies via the NextMoveBar context, not a corner badge. If something needs attention, it changes the next move, not the chrome.

### 17.5 Behavior data that shapes Loovi defaults

From 2025 retention research (Retention Rabbit, Stripo benchmarks, YouTube algorithm posts):

| Finding | Loovi consequence |
|---|---|
| Average video retains **~23.7%** of viewers; **55% drop in first 60s** | Brief and Scene Graph stages must surface a **first-30s focus** affordance — the hook is the highest-leverage edit. SceneCard already does this implicitly; make it explicit with a "hook beat" badge on the first scene. |
| Algorithm shifted to **Valued Watch Time / Viewer Satisfaction**, not raw watch time | Reaction Lab's recommended edits should be ranked by **predicted satisfaction lift**, not predicted-views lift. Already encoded as `predictedLift` on `RecommendedEdit` — keep the framing. |
| **Chapters lift watch time 10–30%** by reducing abandonment, not extending sessions | Packaging's `DescriptionEditor` auto-generates chapters from the scene graph — preserve this. Surface "abandonment risk per scene" in the workspace once we have a model for it. |
| **CTR + AVD must both be strong**; one without the other doesn't ship | A/B test plan must require **both metrics** in its decision rule. `ABTestPlanCard`'s decision rule is already plain-English; future versions should enforce a CTR-AND-AVD predicate as a UI constraint, not free text. |
| **First 48 hours** of performance predict long-term outcome | Insight should default its time window to **first 48h** when a video is fresh, then widen. Add a "first-48h" comparison toggle to `/analytics`. |
| **Title + Thumbnail A/B testing is now native to Studio** (2025) | Loovi's packaging variants must export cleanly into YouTube's native A/B testing format when that integration lands. Until then, `ABTestPlanCard` is the source of truth for the experiment. |

### 17.6 Studio 2025 features and how Loovi differentiates

YouTube announced (Sep 2025, Made On YouTube): **Ask Studio** (NL Q&A on analytics), **native title A/B**, **Inspiration tab** (channel-grounded video ideas), and a simplified **Advanced Analytics**. These overlap with Loovi's surface area, so positioning matters.

| Studio 2025 feature | Loovi differentiation |
|---|---|
| Ask Studio (NL Q&A) | Loovi answers from **typed artifacts with provenance**, not from a black-box NL surface. Every answer cites the brief, scene, asset, or learning entry it came from. |
| Native title A/B | Studio tests two titles. Loovi tests **packaging as a system**: title × thumbnail × description × chapter set, with one explicit decision rule. |
| Inspiration tab | Studio suggests ideas. Loovi grounds suggestions in **channel memory + diagnosis** — every suggestion cites the rule and source that produced it. |
| Simplified Advanced Analytics | Loovi's Advanced Mode (planned, §3.6) joins **performance × variant × learning ledger × model health** in one pivot. Studio cannot — it does not see prompts, models, or eval scores. |

### 17.7 Visual cribsheet

Quick reference for contributors deciding between alternatives.

- **Buttons:** rounded-md (4–6px), not pill (`rounded-full`). Pills are reserved for status chips (`StatusPill`).
- **Icons:** outline, single-weight, `1.5–1.75` stroke. Filled only for active state on toggles.
- **Numbers:** always `font-mono` + `tabular-nums`. No proportional digits anywhere a number changes.
- **Charts:** one accent color per series. Maximum two series per chart in chrome (retention + sentiment is the exception, not the template).
- **Cards:** `bg-surface` + `border-border` + `loovi-elevation`. No drop shadows; depth comes from the elevation utility, not from `shadow-*`.
- **Empty rows:** dashed border, single CTA, mono caption. Never an emoji. Never "Oops!".
- **Thumbnails inside Loovi chrome:** show at native aspect with a 1px border; never crop to circles or rounded squares (consumer-YouTube affordance).
- **Live data:** label with a 2px filled dot (`bg-success`) before the metric, not a pulsing red dot (consumer-YouTube affordance).
