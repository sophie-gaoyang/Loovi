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
        "Reveal why some oceans glow electric blue at night — in under 90 seconds, without spoiling the beauty.",
    },
    {
      key: "hook",
      label: "Hook (first 3s)",
      source: "human",
      value: "A dark beach. One step — and the water burns blue. Watch.",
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
      label: "Shape",
      source: "ai",
      value: "Mystery-first · 60–90s · cinematic nature · single VO · b-roll heavy",
    },
    {
      key: "tone",
      label: "Look · voice",
      source: "human",
      value: "Quiet wonder. Exact, slightly playful. No hype words. (channel Look)",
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
    title: "The night shore",
    durationSec: 8,
    prompt:
      "Wide cinematic night beach. Ink-black water, soft star field, gentle moonlight. Empty shoreline. Quiet, elegant, shallow depth of field.",
    narration: "A dark shore. Still water. Nothing unusual — yet.",
    status: "APPROVED",
    thumbHueA: 220,
    thumbHueB: 250,
    humanEdited: false,
  },
  {
    id: "scene_2",
    index: 2,
    title: "The guess",
    durationSec: 6,
    prompt:
      "Warm handheld night cut: people on a pier guessing — reflection, pollution, camera trick. Soft practical lights, film grain.",
    narration: "Most people guess it's a reflection. Or pollution.",
    status: "APPROVED",
    thumbHueA: 40,
    thumbHueB: 70,
    humanEdited: true,
  },
  {
    id: "scene_3",
    index: 3,
    title: "The reveal",
    durationSec: 12,
    prompt:
      "Slow-motion bare foot stepping into shallow water — electric cyan bioluminescence blooms in every footprint and ripple. Macro sparkle, cinematic teal glow.",
    narration: "Then one step — and the water catches fire. Blue.",
    status: "REVIEW",
    thumbHueA: 190,
    thumbHueB: 210,
    humanEdited: false,
  },
  {
    id: "scene_4",
    index: 4,
    title: "Living light",
    durationSec: 14,
    prompt:
      "Macro cinematic: glowing dinoflagellate plankton drifting like stars in dark water. Soft cyan points of light, elegant abstract science.",
    narration:
      "Billions of tiny living plankton. Disturbed — they release light.",
    status: "GENERATED",
    thumbHueA: 185,
    thumbHueB: 205,
    humanEdited: false,
  },
  {
    id: "scene_5",
    index: 5,
    title: "Where it happens",
    durationSec: 10,
    prompt:
      "Aerial night coastline — a ribbon of bioluminescent blue along a dark shore. Satellite-scale elegance, cool teal palette.",
    narration: "From above, whole coastlines light up when the tide turns.",
    status: "RUNNING",
    thumbHueA: 200,
    thumbHueB: 240,
    humanEdited: false,
  },
  {
    id: "scene_6",
    index: 6,
    title: "The close",
    durationSec: 8,
    prompt:
      "Quiet end beat: a single glowing wave crest fading to black. Soft cyan residual light, elegant vignette, no text.",
    narration: "Not magic. Not pollution. Just life — answering the dark.",
    status: "GENERATED",
    thumbHueA: 210,
    thumbHueB: 230,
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
    summary: "Rewrote hook to lead with the glowing step",
    before: "We're going to talk about why the ocean sometimes glows.",
    after: "A dark beach. One step — and the water burns blue. Watch.",
  },
  {
    id: "le_3",
    at: "Today · 14:11",
    actor: "human",
    actorName: "you",
    field: "tone",
    summary: "Pushed back on hype words",
    before: "Mind-blowing, exciting, satisfying.",
    after: "Quiet wonder. Exact, slightly playful. No hype words.",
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
