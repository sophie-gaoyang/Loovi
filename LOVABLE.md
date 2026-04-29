# Lovable Frontend Guide

Use this file as the main instruction brief when importing Loovi into Lovable.

## Goal

Build the frontend for **Loovi**, an AI video growth studio that helps creators run a closed-loop workflow:

```text
channel/asset intake -> strategy diagnosis -> video brief -> scene graph -> media generation -> YouTube packaging -> viewer reaction insight -> learning update
```

Loovi is not a generic AI chatbot. It is a **creative-ops workspace** for planning, generating, packaging, testing, and improving YouTube videos through structured artifacts and experiment loops.

## Where To Put Frontend Code

Put all frontend application code inside:

```text
apps/web/
```

Do not rewrite or move:

- `packages/`
- `services/`
- `prompts/`
- `skills/`
- `apps/api/`
- `apps/worker/`

You may create or update files under `apps/web/` and, if needed, add reusable UI-only components under `packages/ui/`.

## Preferred Stack

Use:

- Next.js with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style components
- lucide-react icons
- Framer Motion only for subtle transitions
- Mock data only for now

Do not implement real backend/model calls yet. Use realistic mocked artifacts that match Loovi's product objects.

## Core Screens

Create five primary areas:

1. **Intake**
   - Add a video idea, YouTube channel URL, competitor URL, video URL, uploaded image/PDF/video placeholders, language goals, target audience.
   - Show an "Experiment Setup" panel with goal, hypothesis, and success metrics.

2. **Workspace**
   - Main creative workspace.
   - Show project brief, scene graph editor, scene cards, media generation status, timeline, asset review, and human approval gates.
   - Each scene should expose purpose, visual prompt, narration, duration, status, and generated assets.

3. **Packaging**
   - YouTube title variants, description, thumbnail concepts, chapters, hashtags, pinned comment, A/B variant plan.
   - Emphasize alignment between promise, thumbnail, title, and video content.

4. **Insight**
   - Viewer reaction lab.
   - Show reaction capture status, visual reaction analysis, AI-led interview transcript, timestamped confusion moments, emotional peaks, recommended edits.

5. **Analytics**
   - Experiment dashboard.
   - Compare variants, channel baseline, predicted vs actual performance, learning updates, prompt/model run health.

## Visual Direction

Target feel:

```text
Linear + Runway + Notion + YouTube Studio
```

Design qualities:

- premium creative-ops SaaS
- editorial and cinematic
- calm, structured, high trust
- not neon/generic AI
- not chatbot-first
- artifact-first: briefs, scenes, manifests, reports, approvals

Suggested style:

- dark or soft-neutral workspace with strong contrast
- clean cards and panels
- subtle grid/timeline details
- clear status pills
- polished empty states
- smooth hover and route transitions

## UX Principles

- Make the loop visible: every project should feel like it is moving through stages.
- Make artifacts editable: users should see and control briefs, scenes, prompts, assets, packages, and reports.
- Make AI inspectable: show prompt/model/eval status in small metadata areas.
- Make human review obvious: draft, review, approved, rejected, superseded.
- Make performance learning central: viewer reactions and analytics should feed the next project.

## Do Not Build Yet

Do not build:

- real authentication
- real file uploads
- real video rendering
- real model/API calls
- database integration
- payment/billing
- LangChain/RAG/vector DB integration

Use mock data and component boundaries so these can be wired later in Cursor.

## Detailed Product Brief

Read:

```text
docs/lovable-frontend-brief.md
```

Use it as the source of truth for screen details, component architecture, and the exact generation prompt.

