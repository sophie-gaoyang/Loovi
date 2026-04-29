# Lovable Frontend Brief

This brief is written for Lovable or any frontend generation tool. The output should be a polished, mock-data frontend for Loovi, placed inside `apps/web/`.

## Product Summary

Loovi is an AI video growth studio for creators and small teams. It turns channel intelligence, ideas, images, videos, scripts, and viewer reactions into repeatable video experiments.

The product is a closed-loop creative harness:

```text
Intake -> Strategy -> Brief -> Scene Graph -> Assets -> Render -> Package -> Reaction Lab -> Analytics -> Learning
```

The frontend should communicate that Loovi is a **structured production workspace**, not a loose AI chat app.

## Target User

- YouTube creators who need strategy, generation, packaging, and feedback in one place.
- Small media/marketing teams producing repeatable short-form and YouTube content.
- Educators or analysts repurposing long videos into clips and summaries.

## Main User Story

As a creator, I want to import my channel context and creative inputs, generate a video experiment, review/edit scenes and assets, package the video for YouTube, test audience reactions, and learn what to do next.

## Information Architecture

Create five top-level navigation items:

1. `Intake`
2. `Workspace`
3. `Packaging`
4. `Insight`
5. `Analytics`

Also include a persistent project header/sidebar with:

- Project name
- Experiment status
- Current stage
- Primary metric
- Last saved / run state
- Quick actions: Run next stage, Review, Export, Share

## Recommended Routes

Use these route names if using Next.js App Router:

```text
/intake
/workspace
/packaging
/insight
/analytics
```

The default route can redirect to `/workspace` or show a polished project overview.

## Screen Details

### 1. Intake

Purpose: collect inputs and define the experiment.

Sections:

- **Project Setup**
  - Project name
  - Creator/channel
  - Target audience
  - Content goal
  - Target language/market

- **Inputs**
  - Video idea text area
  - YouTube channel URL
  - Competitor channel URL
  - Existing video URL
  - Upload placeholders: images, PDF, long video, subtitles

- **Experiment Setup**
  - Goal
  - Hypothesis
  - Primary metric
  - Secondary metrics
  - Variant ideas

- **Generated Diagnosis Preview**
  - Content patterns
  - Opportunities
  - Risks
  - Recommended next briefs

UX: make it feel like creating a controlled creative experiment, not just filling a form.

### 2. Workspace

Purpose: main creative production surface.

Layout:

- Left: pipeline/stage sidebar
- Center: selected artifact editor
- Right: AI/harness metadata panel
- Bottom or center section: scene timeline

Core components:

- **Video Brief Card**
  - Promise
  - Hook
  - Audience
  - Format
  - Target duration
  - Approval status

- **Scene Graph Editor**
  - Scene cards in order
  - Scene purpose: hook/setup/development/payoff/CTA
  - Visual prompt
  - Narration
  - Duration
  - Language mode
  - Asset status
  - Approve/regenerate/edit actions

- **Asset Review**
  - Image/video/audio/subtitle placeholders
  - Model/provider metadata
  - Cost/latency mock values
  - Evaluation status

- **Timeline**
  - Scene blocks with durations
  - Audio/narration track
  - Subtitle track
  - Approval markers

- **Harness Panel**
  - Prompt version
  - Model
  - Eval gates
  - Artifact lineage
  - Human edit count

UX: show that users can pause, inspect, edit, approve, and rerun any stage.

### 3. Packaging

Purpose: prepare YouTube-facing assets.

Sections:

- **Title Variants**
  - 3-5 titles
  - CTR hypothesis
  - Risk notes

- **Description**
  - Editable description
  - Hashtags
  - Chapters
  - Pinned comment

- **Thumbnail Concepts**
  - Thumbnail cards or placeholder images
  - Visual brief
  - Mobile readability score
  - Promise alignment status

- **A/B Test Plan**
  - Changed variables
  - Controlled variables
  - Success metric
  - Decision rule

UX: focus on honest clickability and experiment design.

### 4. Insight

Purpose: viewer reaction research and interview synthesis.

Sections:

- **Reaction Session**
  - Video preview placeholder
  - Webcam capture status placeholder
  - Sampled frames strip
  - Start/stop test buttons as mock UI

- **Visual Reaction Analysis**
  - Overall engagement
  - Attention stability
  - Emotional peaks
  - Confusion moments
  - Confidence / caveats

- **AI-Led Interview**
  - Chat transcript
  - Timestamp-grounded questions
  - Viewer quotes

- **Recommended Edits**
  - Edit suggestions
  - Severity
  - Linked scene/timestamp
  - Apply-to-scene action placeholder

UX: make facial analysis cautious and evidence-based. Avoid implying emotion detection is perfect.

### 5. Analytics

Purpose: close the loop after testing/publishing.

Sections:

- **Experiment Overview**
  - Goal
  - Hypothesis
  - Variants
  - Status

- **Performance Cards**
  - CTR
  - 30-second retention
  - Average view duration
  - Engagement rate
  - Viewer confusion score

- **Variant Comparison**
  - Hook A vs Hook B
  - Thumbnail A vs Thumbnail B
  - Voice/music variants

- **Learning Updates**
  - New channel memory
  - Audience memory
  - Creative memory
  - Operational memory
  - Confidence score
  - Supporting artifacts

- **Model/Prompt Health**
  - Prompt versions
  - Model runs
  - Cost
  - Latency
  - Failed gates

UX: show that Loovi improves future videos based on evidence.

## Component Suggestions

Create reusable components such as:

- `AppShell`
- `ProjectHeader`
- `StageSidebar`
- `ArtifactCard`
- `StatusPill`
- `MetricCard`
- `SceneCard`
- `SceneTimeline`
- `AssetCard`
- `HarnessMetadataPanel`
- `ApprovalGate`
- `VariantComparison`
- `ViewerResearchReport`
- `ThumbnailConceptCard`
- `PromptRunBadge`
- `ModelRunBadge`
- `LearningUpdateCard`

## Mock Data Shape

Use realistic mock data based on Loovi artifacts:

```ts
const project = {
  id: "project_loovi_demo",
  name: "Mystery-first science short",
  stage: "Scene Graph Review",
  status: "review",
  primaryMetric: "30s retention",
};

const experiment = {
  goal: "Increase 30-second retention for educational shorts",
  hypothesis: "A mystery-first hook will outperform a direct explanation hook",
  successMetrics: ["30s retention", "CTR", "viewer confusion score"],
};

const scenes = [
  {
    id: "s01",
    purpose: "hook",
    visualPrompt: "A dim lab table with a glowing object under glass",
    narration: "[curious] This tiny object changed how scientists think about memory.",
    durationSeconds: 4,
    status: "review",
  },
];
```

## Visual System

Suggested palette:

- Background: near-black, charcoal, or warm off-white
- Primary: electric blue, violet, or soft cyan
- Accent: warm coral or amber for human review gates
- Success: green
- Warning: amber
- Error: red

Suggested typography:

- Clean SaaS type scale
- Strong page titles
- Compact metadata
- Readable editor text areas

Suggested UI feel:

- Card-based but not cluttered
- Strong spacing
- Subtle borders
- High-quality empty states
- Timeline and production metaphor

## Implementation Rules For Lovable

- Generate code only under `apps/web/` unless explicitly needed for `packages/ui/`.
- Use mock data. Do not call real APIs.
- Do not add secrets.
- Do not change `services/` or `packages/` harness code.
- Keep components small and named by product concept.
- Use accessible buttons, inputs, tabs, and labels.
- Add loading, empty, review, approved, and failed states where useful.
- Prefer a polished static demo over incomplete real integrations.

## Exact Prompt To Paste Into Lovable

```text
Build the frontend for Loovi, an AI video growth studio.

Use the existing repo structure and put all frontend code inside apps/web.

Product concept:
Loovi is a closed-loop AI video growth studio for YouTube creators. It turns channel data, ideas, images, existing videos, and viewer reactions into measurable video experiments. The workflow is: Intake -> Strategy -> Brief -> Scene Graph -> Media Generation -> Video Assembly -> YouTube Packaging -> Reaction Lab -> Analytics -> Learning Update.

Important:
- This is not a generic chatbot UI.
- This is a premium creative-ops SaaS workspace.
- Use mock data only.
- Do not implement backend calls, auth, database, real uploads, or real model calls.
- Do not modify packages, services, prompts, skills, apps/api, or apps/worker.

Frontend stack:
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style components
- lucide-react icons
- subtle Framer Motion transitions if helpful

Create five main routes:
1. /intake
2. /workspace
3. /packaging
4. /insight
5. /analytics

Design style:
Linear + Runway + Notion + YouTube Studio.
Premium, editorial, structured, cinematic, calm, high trust.
Avoid neon generic AI visuals. Avoid chatbot-first layout.

Core UI:
- Persistent app shell with project header and left navigation.
- Intake page for idea/channel/video/image/PDF inputs and experiment setup.
- Workspace page with video brief card, scene graph editor, asset review, timeline, and harness metadata panel.
- Packaging page with title variants, description, thumbnail concepts, chapters, pinned comment, and A/B plan.
- Insight page with reaction lab, sampled frames, visual reaction analysis, interview transcript, and recommended edits.
- Analytics page with experiment overview, performance cards, variant comparison, learning updates, and model/prompt health.

Use realistic mocked Loovi artifacts:
- Experiment
- Growth diagnosis
- Video brief
- Scene graph
- Asset manifest
- YouTube package
- Viewer research report
- Learning update
- Model/prompt/eval metadata

Make the app feel usable and demo-ready.
```

