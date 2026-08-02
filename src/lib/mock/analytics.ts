/**
 * Phase 6 — Learning Update / Results mocks.
 *
 * Results is the quantitative scoreboard (Viewer test is qualitative diagnosis).
 * Surface order: Verdict → Impact proof → metrics in funnel order → next moves.
 * Power tools (impression tables, model health) stay available but demoted.
 *
 * See docs/design-strategy.md §3.8 (Learning update / channel memory).
 */
import type { Status } from "@/components/loovi/StatusPill";

export type MemoryType = "channel" | "audience" | "creative" | "operational";

export type VerdictKind = "won" | "mixed" | "missed";

export interface PerformanceMetric {
  id: string;
  label: string;
  baseline: string;
  predicted: string;
  actual: string;
  /** Positive = better than baseline. */
  deltaVsBaseline: number;
  /** + above predicted, − below. */
  deltaVsPredicted: number;
  unit: string;
  /**
   * Funnel read order (1 = check first after primary).
   * CTR → early retention → duration → affinity.
   */
  funnelOrder: number;
  /** What a weak reading should trigger. */
  ifWeak: string;
  /** Route hint for the ifWeak action. */
  fixTo: "/packaging" | "/workspace" | "/insight" | "/intake";
}

export interface VariantOutcome {
  id: string;
  label: string;
  ctr: number;
  retention30s: number;
  impressions: number;
  winner: boolean;
  decisionNote: string;
}

export interface LearningEntry {
  id: string;
  type: MemoryType;
  rule: string;
  source: string;
  confidence: number;
  decayDays: number | null;
  change: "new" | "updated" | "reinforced";
  status: Status;
}

export interface ModelHealthRow {
  stage: string;
  model: string;
  evalScore: number;
  latencyMs: number;
  costUsd: number;
  runs: number;
}

export interface ResultImpact {
  label: string;
  value: string;
  detail: string;
}

/** Channel/video performance snapshot — how the upload did, independent of Loovi framing. */
export interface VideoStat {
  label: string;
  value: string;
  vsChannel: string;
  tone: "up" | "flat" | "down";
}

export interface PerformanceFinding {
  kind: "strength" | "soft" | "context";
  text: string;
}

export interface VideoPerformance {
  title: string;
  windowLabel: string;
  rankAmongRecent: string;
  stats: VideoStat[];
  findings: PerformanceFinding[];
}

export interface NextPlay {
  id: string;
  priority: number;
  title: string;
  why: string;
  proof: string;
  cta: string;
  to: "/intake" | "/workspace" | "/packaging" | "/insight" | "/memory";
  search?: Record<string, string>;
}

/** Locked at Set up — Results judges this first. */
export const DEMO_PRIMARY_METRIC_ID = "retention30";

export const DEMO_VERDICT = {
  kind: "won" as VerdictKind,
  headline: "You cleared the bar you set",
  summary:
    "Mystery-first packaging and the glowing-footprint reveal held viewers past 30s — above your channel baseline, and ahead of the forecast you locked at Set up.",
  windowLabel: "First 48h",
  assumption: "vs this channel’s 28-day median on science shorts (n=8)",
};

export const DEMO_PERFORMANCE: PerformanceMetric[] = [
  {
    id: "ctr",
    label: "CTR (24h)",
    baseline: "5.2%",
    predicted: "6.8%",
    actual: "7.4%",
    deltaVsBaseline: 2.2,
    deltaVsPredicted: 0.6,
    unit: "pp",
    funnelOrder: 1,
    ifWeak: "Improve in Titles & thumbs",
    fixTo: "/packaging",
  },
  {
    id: "retention30",
    label: "30s retention",
    baseline: "41.1%",
    predicted: "47.0%",
    actual: "49.8%",
    deltaVsBaseline: 8.7,
    deltaVsPredicted: 2.8,
    unit: "pp",
    funnelOrder: 2,
    ifWeak: "Improve in Hook / Scenes",
    fixTo: "/workspace",
  },
  {
    id: "avd",
    label: "Avg view duration",
    baseline: "1:42",
    predicted: "2:05",
    actual: "2:11",
    deltaVsBaseline: 28,
    deltaVsPredicted: 6,
    unit: "%",
    funnelOrder: 3,
    ifWeak: "Improve in Viewer test",
    fixTo: "/insight",
  },
  {
    id: "likes",
    label: "Likes / 1k views",
    baseline: "38",
    predicted: "44",
    actual: "41",
    deltaVsBaseline: 7.9,
    deltaVsPredicted: -6.8,
    unit: "%",
    funnelOrder: 4,
    ifWeak: "Watch · Tone / CTA",
    fixTo: "/intake",
  },
];

export const DEMO_IMPACT: ResultImpact[] = [
  {
    label: "Score vs your goal",
    value: "+8.7pp",
    detail: "30s retention vs channel baseline · First 48h",
  },
  {
    label: "Packaging test",
    value: "A beat B",
    detail: "+1.3pp CTR under your rule · ≥25k impressions each",
  },
  {
    label: "Fixes you shipped",
    value: "2 scenes",
    detail: "Visual-before-jargon + cleaner reveal before publish",
  },
];

/** General video/channel performance — Studio-style health, not Loovi lift. */
export const DEMO_VIDEO_PERFORMANCE: VideoPerformance = {
  title: "Why some oceans glow blue at night",
  windowLabel: "First 48h",
  rankAmongRecent: "#2 of last 8 science shorts on this channel",
  stats: [
    {
      label: "Views",
      value: "48.2k",
      vsChannel: "+34% vs median short",
      tone: "up",
    },
    {
      label: "Impressions",
      value: "363k",
      vsChannel: "Browse 61% · Suggest 28%",
      tone: "flat",
    },
    {
      label: "CTR (est.)",
      value: "7.4%",
      vsChannel: "+2.2pt vs channel",
      tone: "up",
    },
    {
      label: "30s retention",
      value: "49.8%",
      vsChannel: "+8.7pt vs baseline",
      tone: "up",
    },
    {
      label: "Watch time",
      value: "1,760h",
      vsChannel: "+22% vs median",
      tone: "up",
    },
    {
      label: "Subs gained",
      value: "+186",
      vsChannel: "3.9 per 1k views",
      tone: "up",
    },
  ],
  findings: [
    {
      kind: "strength",
      text: "Browse traffic clicked and stayed — CTR and 30s retention both sit above this channel’s science-short median.",
    },
    {
      kind: "strength",
      text: "Returning viewers at 31% (channel avg 24%) — subscribers are coming back to the glowing-footprint beat.",
    },
    {
      kind: "soft",
      text: "Suggested is still only 28% of impressions. Packaging won the A/B; YouTube hasn’t pushed hard beyond Browse yet — room to grow on the next upload.",
    },
    {
      kind: "context",
      text: "Among the last 8 science shorts, only the eclipse cold-open beat this on views; this one leads on early retention.",
    },
  ],
};

export const DEMO_NEXT_PLAYS: NextPlay[] = [
  {
    id: "np1",
    priority: 1,
    title: "Reuse mystery-first + visual-before-jargon on the next short",
    why: "You cleared the retention bar, and viewers named the jargon gap in interview — compound that on the next idea.",
    proof: "+8.7pp vs baseline · 0:14 cluster · 23 comments",
    cta: "Start next project",
    to: "/intake",
  },
  {
    id: "np2",
    priority: 2,
    title: "Tighten the close — try a silent callback",
    why: "First-48h viewers still leave ~6s early; a narrated outro still reads abrupt.",
    proof: "−4pt near 0:50 · Viewer test residual",
    cta: "Open Scenes",
    to: "/workspace",
    search: { stage: "scene-graph" },
  },
  {
    id: "np3",
    priority: 3,
    title: "Save Package A’s pattern into channel Look",
    why: "Mystery-led titles beat list-led by ~1.2pp CTR here — lock it so the next set-up starts ahead.",
    proof: "A/B · 363k impressions · your decision rule",
    cta: "Update memory",
    to: "/memory",
  },
];

export const DEMO_VARIANTS: VariantOutcome[] = [
  {
    id: "v_a",
    label: "A · \"Why some oceans glow blue at night\"",
    ctr: 0.074,
    retention30s: 0.498,
    impressions: 184_220,
    winner: true,
    decisionNote: "Beat baseline CTR by ≥1pp at 95% confidence after 12h.",
  },
  {
    id: "v_b",
    label: "B · \"The beaches that light up when you walk\"",
    ctr: 0.061,
    retention30s: 0.472,
    impressions: 178_940,
    winner: false,
    decisionNote: "Higher curiosity, lower follow-through. Pulled at 14h.",
  },
];

export const DEMO_LEARNINGS: LearningEntry[] = [
  {
    id: "l1",
    type: "audience",
    rule: "Viewers on this channel reject jargon without an immediate visual referent (e.g. \"plankton\").",
    source: "Reaction interview · 0:14 confusion cluster",
    confidence: 0.82,
    decayDays: 90,
    change: "new",
    status: "REVIEW",
  },
  {
    id: "l2",
    type: "creative",
    rule: "Vacuum-chamber-style \"clean reveal\" beats earn replay spikes; lead with them when possible.",
    source: "Replay spike · 0:27 + viewer interview",
    confidence: 0.76,
    decayDays: 60,
    change: "reinforced",
    status: "GENERATED",
  },
  {
    id: "l3",
    type: "channel",
    rule: "Mystery-led titles outperform list-led titles by ~1.2pp CTR for science shorts on this channel.",
    source: "A/B variant · n=363,160 impressions",
    confidence: 0.71,
    decayDays: 120,
    change: "updated",
    status: "APPROVED",
  },
  {
    id: "l4",
    type: "operational",
    rule: "Packaging eval predicted CTR within 0.6pp of actual — keep current packaging model in slot.",
    source: "PackagingEval v3 · post-publish reconciliation",
    confidence: 0.88,
    decayDays: 30,
    change: "reinforced",
    status: "APPROVED",
  },
  {
    id: "l5",
    type: "creative",
    rule: "Narrated outros under 5s read as abrupt; prefer silent visual callbacks to the opener.",
    source: "3 viewer comments + interview · 0:50",
    confidence: 0.64,
    decayDays: 60,
    change: "new",
    status: "REVIEW",
  },
];

export const DEMO_MODEL_HEALTH: ModelHealthRow[] = [
  { stage: "Diagnosis", model: "gpt-5 · diagnose-v4", evalScore: 0.91, latencyMs: 4_120, costUsd: 0.18, runs: 1 },
  { stage: "Brief", model: "gpt-5 · brief-v6", evalScore: 0.88, latencyMs: 2_980, costUsd: 0.09, runs: 2 },
  { stage: "Scene graph", model: "claude-4.5 · scene-v3", evalScore: 0.84, latencyMs: 6_410, costUsd: 0.22, runs: 3 },
  { stage: "Media · image", model: "imagen-4 · still", evalScore: 0.79, latencyMs: 11_200, costUsd: 0.46, runs: 24 },
  { stage: "Media · video", model: "seedance-2.5 · short", evalScore: 0.83, latencyMs: 36_200, costUsd: 1.74, runs: 6 },
  { stage: "Packaging", model: "gpt-5 · package-v7", evalScore: 0.93, latencyMs: 3_410, costUsd: 0.12, runs: 4 },
  { stage: "Reaction interview", model: "claude-4.5 · interview-v2", evalScore: 0.86, latencyMs: 5_220, costUsd: 0.31, runs: 1 },
];

export const MEMORY_LABEL: Record<MemoryType, string> = {
  channel: "Channel",
  audience: "Audience",
  creative: "Creative",
  operational: "Operational",
};

export const MEMORY_DESCRIPTION: Record<MemoryType, string> = {
  channel: "Rules about how this channel performs on YouTube.",
  audience: "Rules about who watches and what they need.",
  creative: "Rules about which creative moves work for this channel.",
  operational: "Rules about how the loop itself should run.",
};

export const VERDICT_LABEL: Record<VerdictKind, string> = {
  won: "Above target",
  mixed: "Mixed",
  missed: "Below target",
};

/** Funnel order for reading; primary metric floated to the top of the stack. */
export function metricsInReadOrder(
  metrics: PerformanceMetric[],
  primaryId: string,
): PerformanceMetric[] {
  const primary = metrics.find((m) => m.id === primaryId);
  const rest = metrics
    .filter((m) => m.id !== primaryId)
    .slice()
    .sort((a, b) => a.funnelOrder - b.funnelOrder);
  return primary ? [primary, ...rest] : rest;
}

export function primaryMetric(
  metrics: PerformanceMetric[],
  primaryId: string = DEMO_PRIMARY_METRIC_ID,
): PerformanceMetric | undefined {
  return metrics.find((m) => m.id === primaryId);
}
