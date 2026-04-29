/**
 * Phase 6 — Learning Update mocks.
 *
 * Models the close-the-loop stage:
 *   - PerformanceMetric: how the published video actually did vs. its predictions
 *   - VariantOutcome: A/B title × thumbnail outcomes resolved by the decision rule
 *   - LearningEntry: typed memory updates (channel | audience | creative | operational)
 *   - ModelHealthRow: latency / cost / eval score per model in the loop
 *
 * See docs/design-strategy.md §3.8 (Learning update / channel memory).
 */
import type { Status } from "@/components/loovi/StatusPill";

export type MemoryType = "channel" | "audience" | "creative" | "operational";

export interface PerformanceMetric {
  label: string;
  baseline: string;
  predicted: string;
  actual: string;
  /** Positive = better than baseline. */
  deltaVsBaseline: number;
  /** + above predicted, − below. */
  deltaVsPredicted: number;
  unit: string;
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

export const DEMO_PERFORMANCE: PerformanceMetric[] = [
  { label: "30s retention",      baseline: "41.1%", predicted: "47.0%", actual: "49.8%", deltaVsBaseline: 8.7,  deltaVsPredicted: 2.8,  unit: "pp" },
  { label: "CTR (24h)",          baseline: "5.2%",  predicted: "6.8%",  actual: "7.4%",  deltaVsBaseline: 2.2,  deltaVsPredicted: 0.6,  unit: "pp" },
  { label: "Avg view duration",  baseline: "1:42",  predicted: "2:05",  actual: "2:11",  deltaVsBaseline: 28,   deltaVsPredicted: 6,    unit: "%" },
  { label: "Likes / 1k views",   baseline: "38",    predicted: "44",    actual: "41",    deltaVsBaseline: 7.9,  deltaVsPredicted: -6.8, unit: "%" },
];

export const DEMO_VARIANTS: VariantOutcome[] = [
  {
    id: "v_a",
    label: "A · \"Why a coin and a feather fall the same\"",
    ctr: 0.074,
    retention30s: 0.498,
    impressions: 184_220,
    winner: true,
    decisionNote: "Beat baseline CTR by ≥1pp at 95% confidence after 12h.",
  },
  {
    id: "v_b",
    label: "B · \"This 1971 NASA test broke physics class\"",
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
    rule: "Quiet Lab viewers reject jargon without an immediate visual referent (e.g. \"air resistance\").",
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
  { stage: "Diagnosis",          model: "gpt-5 · diagnose-v4",       evalScore: 0.91, latencyMs: 4_120,  costUsd: 0.18, runs: 1 },
  { stage: "Brief",              model: "gpt-5 · brief-v6",          evalScore: 0.88, latencyMs: 2_980,  costUsd: 0.09, runs: 2 },
  { stage: "Scene graph",        model: "claude-4.5 · scene-v3",     evalScore: 0.84, latencyMs: 6_410,  costUsd: 0.22, runs: 3 },
  { stage: "Media · image",      model: "imagen-4 · still",          evalScore: 0.79, latencyMs: 11_200, costUsd: 0.46, runs: 24 },
  { stage: "Media · video",      model: "veo-4 · short",             evalScore: 0.81, latencyMs: 38_700, costUsd: 1.92, runs: 6 },
  { stage: "Packaging",          model: "gpt-5 · package-v7",        evalScore: 0.93, latencyMs: 3_410,  costUsd: 0.12, runs: 4 },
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
