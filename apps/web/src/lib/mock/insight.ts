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
  /** AI-classified intent — feeds the question generator. */
  intent?: "confusion" | "praise" | "question" | "correction" | "drop";
  /** Cohort the commenter belongs to. */
  cohort?: ViewerCohort;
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
  clusters: ReactionCluster[];
  questionQueue: InterviewQuestion[];
}

/** Viewer cohort slice — surfaces *who* is reacting, not just *what*. */
export type ViewerCohort =
  | "subscribers"
  | "non-subs"
  | "mobile"
  | "desktop"
  | "first-48h"
  | "later";

export const COHORT_LABEL: Record<ViewerCohort, string> = {
  subscribers: "Subscribers",
  "non-subs": "Non-subs",
  mobile: "Mobile",
  desktop: "Desktop",
  "first-48h": "First 48h",
  later: "Later",
};

/**
 * A diagnosable cluster of viewer behavior at a timestamp range. Aggregates
 * comments, retention deltas, replays, and drops into a single artifact the
 * AI interviewer can build a question around.
 */
export interface ReactionCluster {
  id: string;
  kind: "confusion" | "drop" | "replay" | "delight";
  /** Anchor time (sec). */
  t: number;
  /** Window around the anchor for context (sec). */
  windowSec: number;
  label: string;
  /** Plain-English finding. */
  summary: string;
  /** Evidence count by source. */
  evidence: {
    comments: number;
    retentionDeltaPp: number; // negative = drop, positive = replay/lift
    interviewMentions: number;
  };
  /** Cohort distribution that this cluster over-indexes for. */
  topCohorts: ViewerCohort[];
  /** Confidence the signal is real (0..1). */
  confidence: number;
  /** Whether the AI has already drafted a follow-up question for it. */
  hasQuestion: boolean;
}

/**
 * A pending or sent AI follow-up interview question. Each question cites the
 * cluster (and underlying evidence) that produced it, and waits for a human
 * approval before going to the viewer.
 */
export interface InterviewQuestion {
  id: string;
  /** The cluster this question was generated from. */
  clusterId: string;
  anchorT: number;
  /** What the AI is testing. */
  hypothesis: string;
  /** The proposed question text — sent verbatim if approved. */
  question: string;
  /** Cohort segment to invite (e.g. only viewers from the confusion cluster). */
  targetCohort: ViewerCohort;
  status: "draft" | "approved" | "sent" | "answered" | "rejected";
  /** Number of viewers invited / responded once sent. */
  invited?: number;
  responded?: number;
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
  videoTitle: "Why some oceans glow blue at night",
  durationSec: DURATION,
  sampleCount: 184,
  samples: buildSamples(DURATION),
  markers: [
    { t: 14, kind: "drop", label: "Retention dip · -8pt" },
    { t: 16, kind: "confusion", label: "Confusion cluster · 23 comments" },
    { t: 27, kind: "spike", label: "Replay spike · +5pt" },
    { t: 41, kind: "delight", label: "Aerial coastline · positive sentiment" },
  ],
  comments: [
    {
      id: "c1",
      t: 14,
      author: "@mira_k",
      body: "Wait, isn't that just the moon reflecting?",
      sentiment: "confused",
      upvotes: 184,
      intent: "confusion",
      cohort: "non-subs",
    },
    {
      id: "c2",
      t: 15,
      author: "@dustin",
      body: "lost me at 'plankton' — show them, don't just say it",
      sentiment: "confused",
      upvotes: 92,
      intent: "confusion",
      cohort: "mobile",
    },
    {
      id: "c3",
      t: 27,
      author: "@nora.p",
      body: "rewatched the reveal three times. so clean.",
      sentiment: "positive",
      upvotes: 312,
      intent: "praise",
      cohort: "subscribers",
    },
    {
      id: "c4",
      t: 41,
      author: "@hellofred",
      body: "the aerial shot is everything",
      sentiment: "positive",
      upvotes: 421,
      intent: "praise",
      cohort: "subscribers",
    },
    {
      id: "c5",
      t: 50,
      author: "@ravi.m",
      body: "ending felt abrupt. wanted one more beat.",
      sentiment: "negative",
      upvotes: 67,
      intent: "correction",
      cohort: "first-48h",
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
      text: "Honestly, I thought you skipped the reason. You said 'plankton' and moved on. I wanted to see them glow, not hear the word.",
    },
    {
      id: "t5",
      speaker: "ai",
      anchorT: 27,
      text: "Thanks. At 0:27 there's a replay spike — viewers come back to the glowing footprint. Does that line up with what worked for you?",
    },
    {
      id: "t6",
      speaker: "viewer",
      anchorT: 27,
      text: "Definitely. Seeing the footprint light up was the 'oh' moment. I'd lead with that.",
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
      text: "A callback. End on the fading blue wave, no narration.",
    },
  ],
  edits: [
    {
      id: "e1",
      sceneId: "s3",
      sceneIndex: 3,
      sceneTitle: "The guess",
      anchorT: 14,
      action: "Replace voiceover with a 2s macro of glowing plankton",
      rationale:
        "Viewers don't reject the explanation — they reject hearing it without seeing it. Showing the plankton glow directly should close the confusion gap before it forms.",
      evidence: [
        '@mira_k · 0:14 · "Wait, isn\'t that just the moon reflecting?"',
        "Interview · 0:15 · \"You said 'plankton' and moved on. I wanted to see them glow.\"",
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
      action: "Open scene with the glowing footprint; delay the title card",
      rationale:
        "The replay spike concentrates on the glowing footprint. Leading with that beat reuses what already pulled viewers back.",
      evidence: [
        '@nora.p · 0:27 · "rewatched the reveal three times. so clean."',
        'Interview · 0:27 · "I\'d lead with the footprint lighting up."',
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
      action: "Replace narrated outro with a silent 4s callback to the opening shore",
      rationale:
        "Two viewers describe the close as abrupt; the interviewee asked for a callback with no narration. A silent return to the opener resolves the loop without adding length.",
      evidence: [
        '@ravi.m · 0:50 · "ending felt abrupt. wanted one more beat."',
        'Interview · 0:50 · "End on the fading blue wave, no narration."',
      ],
      predictedLift: 0.03,
      status: "GENERATED",
    },
  ],
  clusters: [
    {
      id: "cl1",
      kind: "confusion",
      t: 14,
      windowSec: 4,
      label: "Confusion · 0:14",
      summary:
        'Non-sub mobile viewers ask the same question after the term "plankton" lands without a visual.',
      evidence: { comments: 23, retentionDeltaPp: -8, interviewMentions: 2 },
      topCohorts: ["non-subs", "mobile"],
      confidence: 0.84,
      hasQuestion: true,
    },
    {
      id: "cl2",
      kind: "replay",
      t: 27,
      windowSec: 5,
      label: "Replay spike · 0:27",
      summary: "Subscribers rewatch the glowing-footprint reveal 3.1× the channel baseline.",
      evidence: { comments: 11, retentionDeltaPp: 5, interviewMentions: 1 },
      topCohorts: ["subscribers", "desktop"],
      confidence: 0.78,
      hasQuestion: false,
    },
    {
      id: "cl3",
      kind: "drop",
      t: 50,
      windowSec: 6,
      label: "Drop-off · 0:50",
      summary:
        "First-48h viewers exit ~6s before the close; comments describe the outro as abrupt.",
      evidence: { comments: 7, retentionDeltaPp: -4, interviewMentions: 1 },
      topCohorts: ["first-48h"],
      confidence: 0.69,
      hasQuestion: true,
    },
  ],
  questionQueue: [
    {
      id: "q1",
      clusterId: "cl1",
      anchorT: 14,
      hypothesis:
        'Confusion is caused by hearing the term "plankton" without seeing the living light.',
      question:
        "At 0:14, what made you stop or rewind? Did you want to see the plankton glow rather than hear the term?",
      targetCohort: "non-subs",
      status: "draft",
    },
    {
      id: "q2",
      clusterId: "cl3",
      anchorT: 50,
      hypothesis:
        "The narrated outro reads as abrupt; viewers want a callback to the opener with no narration.",
      question:
        "The close at 0:50 — would a silent return to the opening shore feel better than the narrated outro? If yes, would you also want a beat of silence first?",
      targetCohort: "first-48h",
      status: "approved",
      invited: 80,
    },
    {
      id: "q3",
      clusterId: "cl2",
      anchorT: 27,
      hypothesis:
        "Subscribers replay the glowing footprint because the reveal is the payoff; leading with it should lift retention before the dip.",
      question:
        "You came back to the glowing footprint at 0:27. If the video opened on that beat instead, would the rest still feel necessary?",
      targetCohort: "subscribers",
      status: "sent",
      invited: 120,
      responded: 34,
    },
  ],
};

/** Format seconds as m:ss. */
export function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export type TriageDecision = "open" | "approved" | "skipped";

/** Link an edit to a cluster by shared timeline window. */
export function editForCluster(
  session: ReactionSession,
  cluster: ReactionCluster,
): RecommendedEdit | undefined {
  return session.edits.find((e) => Math.abs(e.anchorT - cluster.t) <= cluster.windowSec);
}

/**
 * Rank clusters for triage: confusion/drop first (hurts the video), then
 * replay opportunities, then delight. Within a band, bigger retention swings
 * and more evidence rise.
 */
export function rankClusters(clusters: ReactionCluster[]): ReactionCluster[] {
  const band = (kind: ReactionCluster["kind"]) => {
    if (kind === "confusion" || kind === "drop") return 0;
    if (kind === "replay") return 1;
    return 2;
  };
  const severity = (c: ReactionCluster) =>
    Math.abs(c.evidence.retentionDeltaPp) * c.confidence + c.evidence.comments * 0.15;

  return [...clusters].sort((a, b) => {
    const bandDiff = band(a.kind) - band(b.kind);
    if (bandDiff !== 0) return bandDiff;
    return severity(b) - severity(a);
  });
}

export function commentsNear(
  session: ReactionSession,
  cluster: ReactionCluster,
): AnchoredComment[] {
  return session.comments.filter((c) => Math.abs(c.t - cluster.t) <= cluster.windowSec);
}

export function transcriptNear(
  session: ReactionSession,
  cluster: ReactionCluster,
): InterviewTurn[] {
  return session.transcript.filter(
    (t) => t.anchorT != null && Math.abs(t.anchorT - cluster.t) <= cluster.windowSec + 2,
  );
}

/** Predicted retention lift if every approved edit ships. */
export function approvedLiftPt(
  session: ReactionSession,
  decisions: Record<string, TriageDecision>,
): number {
  let sum = 0;
  for (const cluster of session.clusters) {
    if (decisions[cluster.id] !== "approved") continue;
    const edit = editForCluster(session, cluster);
    if (edit) sum += edit.predictedLift * 100;
  }
  return sum;
}
