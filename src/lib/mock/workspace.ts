/**
 * Phase 2 workspace mocks — typed loosely here; Phase 6+ will rebind to
 * packages/schemas (Brief, SceneGraph, AssetManifest, RenderManifest).
 */
import type { Status } from "@/components/loovi/StatusPill";
import type { LineageNode } from "@/components/loovi/LineageBreadcrumb";
import type { HarnessMetadata } from "@/components/loovi/HarnessMetadataPanel";

export interface BriefField {
  key: "promise" | "hook" | "audience" | "format" | "tone" | "primaryMetric";
  label: string;
  value: string;
  /** Was this last edited by the AI or a human? Drives the lineage hue. */
  source: "ai" | "human";
}

export interface DemoBrief {
  fields: BriefField[];
  status: Status;
  harness: HarnessMetadata;
}

export interface DemoScene {
  id: string;
  index: number;
  title: string;
  durationSec: number;
  prompt: string;
  narration: string;
  status: Status;
  /** Asset thumbnail (gradient stand-in for Phase 2) */
  thumbHueA: number;
  thumbHueB: number;
  humanEdited: boolean;
}

export interface DemoAsset {
  id: string;
  sceneId: string;
  kind: "image" | "video" | "audio" | "subtitle";
  status: Status;
  costUsd: number;
  latencyMs: number;
  promptVersion: string;
}

export interface DemoWorkspace {
  brief: DemoBrief;
  scenes: DemoScene[];
  assets: DemoAsset[];
}

const briefHarness: HarnessMetadata = {
  promptVersion: "brief.v3.2",
  provider: "anthropic",
  model: "claude-sonnet-4.5",
  evalStatus: "APPROVED",
  costUsd: 0.034,
  latencyMs: 4820,
  humanEditCount: 2,
  lineage: [
    { kind: "intake", label: "session_4f1" },
    { kind: "diagnosis", label: "diag_v3" },
    { kind: "brief", label: "v3.2" },
  ],
};

export const DEMO_BRIEF: DemoBrief = {
  status: "APPROVED",
  harness: briefHarness,
  fields: [
    {
      key: "promise",
      label: "Promise",
      source: "ai",
      value:
        "Show why a counter-intuitive everyday physics fact is true, in 90 seconds, without dumbing it down.",
    },
    {
      key: "hook",
      label: "Hook (first 3s)",
      source: "human",
      value:
        "A coin and a feather hit the ground at exactly the same time. Watch.",
    },
    {
      key: "audience",
      label: "Audience",
      source: "ai",
      value:
        "Curious adults who watched at least 2 science explainers this month and dropped off before 30s on the last one.",
    },
    {
      key: "format",
      label: "Format",
      source: "ai",
      value: "Mystery-first short · 60–90s · single voiceover · b-roll heavy",
    },
    {
      key: "tone",
      label: "Tone",
      source: "human",
      value: "Calm, exact, slightly playful. No hype words.",
    },
    {
      key: "primaryMetric",
      label: "Primary metric",
      source: "ai",
      value: "30-second retention ≥ 50% (baseline 41.1%)",
    },
  ],
};

export const DEMO_SCENES: DemoScene[] = [
  {
    id: "scene_1",
    index: 1,
    title: "The setup",
    durationSec: 8,
    prompt:
      "Slow-mo overhead of a hand holding a copper coin and a small feather above a glass tube. Studio lighting, matte black backdrop.",
    narration: "A coin and a feather. Same hand. Same height.",
    status: "APPROVED",
    thumbHueA: 250,
    thumbHueB: 280,
    humanEdited: false,
  },
  {
    id: "scene_2",
    index: 2,
    title: "The expectation",
    durationSec: 6,
    prompt:
      "Fast cut to street footage: people watching, mouthing 'the coin will win.' Handheld, natural light.",
    narration: "Most people guess the coin lands first.",
    status: "APPROVED",
    thumbHueA: 30,
    thumbHueB: 55,
    humanEdited: true,
  },
  {
    id: "scene_3",
    index: 3,
    title: "The reveal",
    durationSec: 12,
    prompt:
      "Macro slow-motion: feather and coin falling in vacuum chamber, hitting base in perfect unison. Cyan rim light.",
    narration: "But pull all the air out — and they tie. Every time.",
    status: "REVIEW",
    thumbHueA: 200,
    thumbHueB: 265,
    humanEdited: false,
  },
  {
    id: "scene_4",
    index: 4,
    title: "The principle",
    durationSec: 14,
    prompt:
      "Animated diagram: gravity vector applied identically to two falling masses, side-by-side acceleration arrows.",
    narration:
      "Gravity pulls every mass with the same acceleration. Air is what makes the feather lose.",
    status: "GENERATED",
    thumbHueA: 155,
    thumbHueB: 200,
    humanEdited: false,
  },
  {
    id: "scene_5",
    index: 5,
    title: "The why",
    durationSec: 10,
    prompt:
      "Quiet shot of Brian Cox-style presenter at NASA vacuum chamber, archival.",
    narration: "Apollo 15 astronaut David Scott actually did this. On the moon.",
    status: "RUNNING",
    thumbHueA: 280,
    thumbHueB: 320,
    humanEdited: false,
  },
  {
    id: "scene_6",
    index: 6,
    title: "The close",
    durationSec: 8,
    prompt: "Cut back to coin + feather on black, settling. End card subtle.",
    narration: "Same gravity. Different air. That's it.",
    status: "GENERATED",
    thumbHueA: 250,
    thumbHueB: 250,
    humanEdited: false,
  },
];

export const DEMO_ASSETS: DemoAsset[] = DEMO_SCENES.flatMap((scene) => [
  {
    id: `${scene.id}_video`,
    sceneId: scene.id,
    kind: "video",
    status: scene.status,
    costUsd: 0.42,
    latencyMs: 38_400,
    promptVersion: "video.v1.4",
  },
  {
    id: `${scene.id}_audio`,
    sceneId: scene.id,
    kind: "audio",
    status: scene.status === "RUNNING" ? "GENERATED" : scene.status,
    costUsd: 0.018,
    latencyMs: 2_100,
    promptVersion: "tts.v2.1",
  },
]);

export const DEMO_WORKSPACE: DemoWorkspace = {
  brief: DEMO_BRIEF,
  scenes: DEMO_SCENES,
  assets: DEMO_ASSETS,
};

/** Edit lineage entries — see §15. */
export interface LineageEntry {
  id: string;
  at: string;
  actor: "ai" | "human";
  actorName: string;
  field: string;
  summary: string;
  before?: string;
  after?: string;
}

export const DEMO_LINEAGE: LineageEntry[] = [
  {
    id: "le_1",
    at: "Today · 14:02",
    actor: "ai",
    actorName: "brief.v3.2",
    field: "promise",
    summary: "Generated initial promise from diagnosis",
  },
  {
    id: "le_2",
    at: "Today · 14:08",
    actor: "human",
    actorName: "you",
    field: "hook",
    summary: "Rewrote hook to lead with the demonstration",
    before: "We're going to talk about why a feather and a coin fall together.",
    after: "A coin and a feather hit the ground at exactly the same time. Watch.",
  },
  {
    id: "le_3",
    at: "Today · 14:11",
    actor: "human",
    actorName: "you",
    field: "tone",
    summary: "Pushed back on hype words",
    before: "Mind-blowing, exciting, satisfying.",
    after: "Calm, exact, slightly playful. No hype words.",
  },
  {
    id: "le_4",
    at: "Today · 14:14",
    actor: "ai",
    actorName: "brief.v3.2",
    field: "primaryMetric",
    summary: "Set retention target from baseline +9pt",
  },
];

export const SCENE_HARNESS: HarnessMetadata = {
  promptVersion: "scene.v2.7",
  provider: "openai",
  model: "gpt-5.1-pro",
  evalStatus: "REVIEW",
  costUsd: 0.087,
  latencyMs: 7_240,
  humanEditCount: 1,
  lineage: [
    { kind: "brief", label: "v3.2" },
    { kind: "scenes", label: "v2.7" },
    { kind: "scene", label: "3 / reveal" },
  ] satisfies LineageNode[],
};
