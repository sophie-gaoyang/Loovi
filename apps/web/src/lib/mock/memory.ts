/**
 * Phase 7 — Channel memory ledger mocks.
 *
 * The /memory route shows the full historical record of what Loovi has
 * learned about this channel. /analytics shows just the most recent loop;
 * /memory shows everything, with filters, decay, and provenance.
 *
 * See docs/design-strategy.md §3.8 (Channel memory).
 */
import type { LearningEntry, MemoryType } from "./analytics";
import { DEMO_LEARNINGS } from "./analytics";

export interface HistoricalLearning extends LearningEntry {
  /** When this rule was first introduced. */
  introducedAt: string; // ISO date or "5 days ago" style
  /** How many loops have reinforced (or contradicted) this rule. */
  reinforcedCount: number;
  /** The project that produced the latest version of this rule. */
  sourceProject: string;
}

const PRIOR: HistoricalLearning[] = [
  {
    id: "h1",
    type: "channel",
    rule: "Sub-60s shorts publish best Tue/Thu 6–8pm local — 21% lift on first-hour CTR.",
    source: "9-loop rolling window · n=11 shorts",
    confidence: 0.84,
    decayDays: 180,
    change: "reinforced",
    status: "APPROVED",
    introducedAt: "47 days ago",
    reinforcedCount: 6,
    sourceProject: "Pendulum drop demo",
  },
  {
    id: "h2",
    type: "audience",
    rule: "Quiet Lab viewers skew toward DIY hobbyists; metaphors from electronics land harder than from biology.",
    source: "Reaction interviews × 4 · viewer profiling",
    confidence: 0.69,
    decayDays: 120,
    change: "reinforced",
    status: "APPROVED",
    introducedAt: "32 days ago",
    reinforcedCount: 3,
    sourceProject: "Capacitor short",
  },
  {
    id: "h3",
    type: "creative",
    rule: "Cold opens with a visible question (text on screen) outperform narrated cold opens by ~14% on 3s retention.",
    source: "A/B harness · 8-cell test",
    confidence: 0.78,
    decayDays: 90,
    change: "updated",
    status: "APPROVED",
    introducedAt: "21 days ago",
    reinforcedCount: 2,
    sourceProject: "Magnet trick",
  },
  {
    id: "h4",
    type: "creative",
    rule: "Avoid stacked b-roll (>3 cuts in 4s) — confusion comments triple.",
    source: "Reaction lab · 2 sessions",
    confidence: 0.58,
    decayDays: 45,
    change: "new",
    status: "REVIEW",
    introducedAt: "12 days ago",
    reinforcedCount: 1,
    sourceProject: "Density tower",
  },
  {
    id: "h5",
    type: "operational",
    rule: "veo-4 short renders fail 8% of runs on prompts with >2 named human subjects — split into single-subject scenes.",
    source: "Render manifest · 24 runs",
    confidence: 0.92,
    decayDays: null,
    change: "reinforced",
    status: "APPROVED",
    introducedAt: "60 days ago",
    reinforcedCount: 9,
    sourceProject: "Multiple",
  },
  {
    id: "h6",
    type: "channel",
    rule: "Thumbnails with a single human face + one object outperform object-only thumbnails by ~9% CTR.",
    source: "A/B harness · 6-cell test",
    confidence: 0.74,
    decayDays: 120,
    change: "reinforced",
    status: "APPROVED",
    introducedAt: "38 days ago",
    reinforcedCount: 4,
    sourceProject: "Coin spin",
  },
  {
    id: "h7",
    type: "audience",
    rule: "Comments asking 'why' outnumber 'how' 3:1 — viewers want explanations, not tutorials.",
    source: "Comment classifier · n=2,140",
    confidence: 0.81,
    decayDays: 180,
    change: "reinforced",
    status: "APPROVED",
    introducedAt: "55 days ago",
    reinforcedCount: 7,
    sourceProject: "Multiple",
  },
];

/** Combine current loop's new entries with the historical ledger. */
export const DEMO_MEMORY_LEDGER: HistoricalLearning[] = [
  ...DEMO_LEARNINGS.map<HistoricalLearning>((e) => ({
    ...e,
    introducedAt: "this loop",
    reinforcedCount: e.change === "reinforced" ? 2 : 1,
    sourceProject: "Mystery-first science short",
  })),
  ...PRIOR,
];

export const MEMORY_TYPE_FILTERS: { value: MemoryType | "all"; label: string }[] = [
  { value: "all", label: "All memory" },
  { value: "channel", label: "Channel" },
  { value: "audience", label: "Audience" },
  { value: "creative", label: "Creative" },
  { value: "operational", label: "Operational" },
];
