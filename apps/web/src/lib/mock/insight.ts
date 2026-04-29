/**
 * Phase 5 — Reaction Lab mocks.
 *
 * Models the post-publish learning loop:
 *   - timestamped retention/reaction trace (per second)
 *   - viewer comments anchored to a specific second
 *   - AI-led interview transcript grounded in those timestamps
 *   - recommended edits — each one applies back to a scene
 *
 * See docs/design-strategy.md §3.7 (Reaction lab).
 */
import type { Status } from "@/components/loovi/StatusPill";

/** A single sample in the reaction trace. `t` is seconds from start. */
export interface ReactionSample {
  t: number;
  /** Audience retention 0..1 (proportion still watching) */
  retention: number;
  /** Sentiment -1..1 (negative .. positive) */
  sentiment: number;
}

export interface ReactionMarker {
  t: number;
  kind: "drop" | "spike" | "confusion" | "delight";
  label: string;
}

export interface AnchoredComment {
  id: string;
  t: number;
  author: string;
  body: string;
  sentiment: "positive" | "neutral" | "negative" | "confused";
  upvotes: number;
}

export interface InterviewTurn {
  id: string;
  speaker: "ai" | "viewer";
  /** When grounded in the video, the second the speaker is referencing. */
  anchorT?: number;
  text: string;
}

export interface RecommendedEdit {
  id: string;
  /** The scene this edit applies back to (matches DemoScene.id from workspace mocks). */
  sceneId: string;
  sceneIndex: number;
  sceneTitle: string;
  /** Where in the timeline the evidence sits (sec). */
  anchorT: number;
  /** What the edit changes — short verb phrase. */
  action: string;
  /** Plain-English rationale grounded in viewer evidence. */
  rationale: string;
  /** Quoted viewer evidence (1–2 short comments / interview lines). */
  evidence: string[];
  /** Predicted lift on the primary metric. 0..1 */
  predictedLift: number;
  status: Status;
}

export interface ReactionSession {
  videoTitle: string;
  durationSec: number;
  sampleCount: number;
  samples: ReactionSample[];
  markers: ReactionMarker[];
  comments: AnchoredComment[];
  transcript: InterviewTurn[];
  edits: RecommendedEdit[];
}

/**
 * Generate a smooth-but-eventful retention curve for the demo.
 * Deterministic — no Math.random() — so SSR and client agree.
 */
function buildSamples(durationSec: number): ReactionSample[] {
  const out: ReactionSample[] = [];
  for (let t = 0; t <= durationSec; t++) {
    const decay = 1 - (t / durationSec) * 0.45;
    const dip = t > 12 && t < 18 ? -0.08 * Math.sin(((t - 12) / 6) * Math.PI) : 0;
    const spike = t > 24 && t < 30 ? 0.05 * Math.sin(((t - 24) / 6) * Math.PI) : 0;
    const retention = Math.max(0.4, Math.min(1, decay + dip + spike));
    // Deterministic pseudo-noise from t so SSR === CSR.
    const noise = Math.sin(t * 12.9898) * 0.5;
    const jitter = noise - Math.floor(noise); // 0..1, deterministic
    const sentiment =
      t > 13 && t < 19
        ? -0.35 + jitter * 0.1
        : t > 25 && t < 32
          ? 0.55 + jitter * 0.1
          : 0.15 + jitter * 0.15;
    out.push({ t, retention, sentiment });
  }
  return out;
}

const DURATION = 60;

export const DEMO_REACTION_SESSION: ReactionSession = {
  videoTitle: "Why a coin and a feather fall at the same speed",
  durationSec: DURATION,
  sampleCount: 184,
  samples: buildSamples(DURATION),
  markers: [
    { t: 14, kind: "drop", label: "Retention dip · -8pt" },
    { t: 16, kind: "confusion", label: "Confusion cluster · 23 comments" },
    { t: 27, kind: "spike", label: "Replay spike · +5pt" },
    { t: 41, kind: "delight", label: "Apollo footage · positive sentiment" },
  ],
  comments: [
    {
      id: "c1",
      t: 14,
      author: "@mira_k",
      body: "Wait, isn't it because the feather is lighter though?",
      sentiment: "confused",
      upvotes: 184,
    },
    {
      id: "c2",
      t: 15,
      author: "@dustin",
      body: "lost me at 'air resistance' — can you say it slower",
      sentiment: "confused",
      upvotes: 92,
    },
    {
      id: "c3",
      t: 27,
      author: "@nora.p",
      body: "rewatched the reveal three times. so clean.",
      sentiment: "positive",
      upvotes: 312,
    },
    {
      id: "c4",
      t: 41,
      author: "@hellofred",
      body: "the apollo cut is everything",
      sentiment: "positive",
      upvotes: 421,
    },
    {
      id: "c5",
      t: 50,
      author: "@ravi.m",
      body: "ending felt abrupt. wanted one more beat.",
      sentiment: "negative",
      upvotes: 67,
    },
  ],
  transcript: [
    {
      id: "t1",
      speaker: "ai",
      anchorT: 14,
      text: "At 0:14 retention drops 8 points and several viewers ask the same question. Can I show you the moment?",
    },
    {
      id: "t2",
      speaker: "viewer",
      text: "Yeah — go ahead.",
    },
    {
      id: "t3",
      speaker: "ai",
      anchorT: 14,
      text: "Watching this beat: what made you stop or rewind here?",
    },
    {
      id: "t4",
      speaker: "viewer",
      anchorT: 15,
      text: "Honestly, I thought you skipped the reason. You said 'air resistance' and moved on. I wanted to see it, not hear the word.",
    },
    {
      id: "t5",
      speaker: "ai",
      anchorT: 27,
      text: "Thanks. At 0:27 there's a replay spike — viewers come back to the vacuum chamber moment. Does that line up with what worked for you?",
    },
    {
      id: "t6",
      speaker: "viewer",
      anchorT: 27,
      text: "Definitely. Seeing the feather fall straight down was the 'oh' moment. I'd lead with that.",
    },
    {
      id: "t7",
      speaker: "ai",
      anchorT: 50,
      text: "Last thing — the close at 0:50 got 'felt abrupt' from a few viewers. Want a slower beat, or a callback to the opener?",
    },
    {
      id: "t8",
      speaker: "viewer",
      anchorT: 50,
      text: "A callback. End on the coin and feather, no narration.",
    },
  ],
  edits: [
    {
      id: "e1",
      sceneId: "s3",
      sceneIndex: 3,
      sceneTitle: "What most people guess",
      anchorT: 14,
      action: "Replace voiceover with a 2s visual of air pushing the feather",
      rationale:
        "Viewers don't reject the explanation — they reject hearing it without seeing it. Showing air resistance directly should close the confusion gap before it forms.",
      evidence: [
        "@mira_k · 0:14 · \"Wait, isn't it because the feather is lighter though?\"",
        "Interview · 0:15 · \"You said 'air resistance' and moved on. I wanted to see it.\"",
      ],
      predictedLift: 0.06,
      status: "REVIEW",
    },
    {
      id: "e2",
      sceneId: "s4",
      sceneIndex: 4,
      sceneTitle: "The reveal",
      anchorT: 27,
      action: "Open scene with the vacuum chamber close-up; delay the title card",
      rationale:
        "The replay spike concentrates on the feather falling straight down. Leading with that beat reuses what already pulled viewers back.",
      evidence: [
        "@nora.p · 0:27 · \"rewatched the reveal three times. so clean.\"",
        "Interview · 0:27 · \"I'd lead with the feather falling straight down.\"",
      ],
      predictedLift: 0.04,
      status: "REVIEW",
    },
    {
      id: "e3",
      sceneId: "s6",
      sceneIndex: 6,
      sceneTitle: "The close",
      anchorT: 50,
      action: "Replace narrated outro with a silent 4s callback to the opening drop",
      rationale:
        "Two viewers describe the close as abrupt; the interviewee asked for a callback with no narration. A silent return to the opener resolves the loop without adding length.",
      evidence: [
        "@ravi.m · 0:50 · \"ending felt abrupt. wanted one more beat.\"",
        "Interview · 0:50 · \"End on the coin and feather, no narration.\"",
      ],
      predictedLift: 0.03,
      status: "GENERATED",
    },
  ],
};

/** Format seconds as m:ss. */
export function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}