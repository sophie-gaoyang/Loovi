/**
 * Packaging mocks — title variants, description, thumbnail concepts, A/B plan.
 * Sample topic: bioluminescent oceans (elegant, viral, visually iconic).
 */
export interface TitleVariant {
  id: string;
  text: string;
  predictedCtr: number; // 0..1
  baselineCtr: number;
  reasoning: string;
  selected?: boolean;
}

export const DEMO_TITLES: TitleVariant[] = [
  {
    id: "t1",
    text: "Why some oceans glow blue at night",
    predictedCtr: 0.086,
    baselineCtr: 0.061,
    reasoning:
      "Mystery-first + concrete sensory words (glow, blue, night). Matches your top packaging pattern.",
    selected: true,
  },
  {
    id: "t2",
    text: "The beaches that light up when you walk",
    predictedCtr: 0.078,
    baselineCtr: 0.061,
    reasoning:
      "Strong action hook. Slightly more travel-vlog coded — may pull curiosity clicks that bounce.",
  },
  {
    id: "t3",
    text: "Inside the living light of the sea",
    predictedCtr: 0.069,
    baselineCtr: 0.061,
    reasoning: "Poetic; rewards subscribers. Weaker cold reach than the mystery-first open.",
  },
];

export interface Chapter {
  at: string;
  label: string;
}

export interface DemoDescription {
  body: string;
  chapters: Chapter[];
  links: { label: string; url: string }[];
}

export const DEMO_DESCRIPTION: DemoDescription = {
  body: "Some coastlines light up electric blue when the water moves. It isn't magic — and it isn't pollution. Tiny living plankton release light when they're disturbed. Walk the shore, and every footprint burns for a second.\n\nWritten and produced for this demo. Music by Kaspar.",
  chapters: [
    { at: "0:00", label: "The night shore" },
    { at: "0:08", label: "What people guess" },
    { at: "0:14", label: "The reveal" },
    { at: "0:26", label: "Living light" },
    { at: "0:40", label: "Where it happens" },
    { at: "0:50", label: "The close" },
  ],
  links: [
    { label: "Source: bioluminescent dinoflagellates", url: "noaa.gov" },
    { label: "Channel", url: "youtube.com/@samplechannel" },
  ],
};

export interface ThumbnailConcept {
  id: string;
  label: string;
  hueA: number;
  hueB: number;
  text: string;
  textPosition: "left" | "right" | "center";
  predictedCtrLift: number;
  reasoning: string;
}

export const DEMO_THUMBNAILS: ThumbnailConcept[] = [
  {
    id: "th1",
    label: "Glowing footprint shore",
    hueA: 195,
    hueB: 210,
    text: "WHY IT GLOWS",
    textPosition: "center",
    predictedCtrLift: 0.026,
    reasoning:
      "Iconic cyan shore + bold outline type. Reads at feed size; mystery without hype words.",
  },
  {
    id: "th2",
    label: "Wave crest close-up",
    hueA: 185,
    hueB: 220,
    text: "BLUE FIRE",
    textPosition: "left",
    predictedCtrLift: 0.019,
    reasoning: "Two words, huge subject. Crest glow pops on mobile; slightly more sensational.",
  },
  {
    id: "th3",
    label: "Aerial coastline",
    hueA: 210,
    hueB: 240,
    text: "FROM ABOVE",
    textPosition: "center",
    predictedCtrLift: 0.013,
    reasoning: "Strong for return viewers who already know the topic. Weaker cold CTR.",
  },
];

/**
 * A package is one title bound to one thumbnail. Creators publish a pair, so
 * the pair — not the title alone — is the unit they choose here.
 */
export interface PackageOption {
  id: string;
  label: string;
  titleId: string;
  thumbnailId: string;
  why: string;
  recommended?: boolean;
}

export const DEMO_PACKAGES: PackageOption[] = [
  {
    id: "pk1",
    label: "Mystery-first",
    titleId: "t1",
    thumbnailId: "th1",
    recommended: true,
    why: "Closest to what already works here — sensory mystery, no hype words.",
  },
  {
    id: "pk2",
    label: "Action hook",
    titleId: "t2",
    thumbnailId: "th2",
    why: "Higher ceiling on cold reach; risk of travel-curiosity bounce.",
  },
  {
    id: "pk3",
    label: "For returning viewers",
    titleId: "t3",
    thumbnailId: "th3",
    why: "Poetic aerial rewards subscribers; weakest on new audiences.",
  },
];

export const CHANNEL_BASELINE_CTR = 0.061;

export function titleById(id: string): TitleVariant {
  return DEMO_TITLES.find((t) => t.id === id) ?? DEMO_TITLES[0];
}

export function thumbnailById(id: string): ThumbnailConcept {
  return DEMO_THUMBNAILS.find((t) => t.id === id) ?? DEMO_THUMBNAILS[0];
}

/** Title prediction plus the thumbnail's lift — arithmetic a creator can follow. */
export function predictedCtrFor(titleId: string, thumbnailId: string): number {
  return titleById(titleId).predictedCtr + thumbnailById(thumbnailId).predictedCtrLift;
}

export function packageFor(titleId: string, thumbnailId: string): PackageOption | undefined {
  return DEMO_PACKAGES.find((p) => p.titleId === titleId && p.thumbnailId === thumbnailId);
}

export type ABTestStatus = "scheduled" | "running" | "done";
export type ABTestOutcome = "winner-a" | "winner-b" | "same" | "inconclusive";
export type ABTestKind = "title" | "thumbnail" | "package";

export interface ABTestPlan {
  kind: ABTestKind;
  status: ABTestStatus;
  /** Plain-English reason grounded in channel evidence */
  why: string;
  variantA: string;
  variantB: string;
  variantARole: string;
  variantBRole: string;
  metric: string;
  durationHours: number;
  minImpressions: number;
  /** Present while running */
  impressionsSoFar?: number;
  decisionRule: string;
  hypothesis: string;
  /** Present when status is done */
  outcome?: ABTestOutcome;
  outcomeNote?: string;
}

export const DEMO_AB_PLAN: ABTestPlan = {
  kind: "title",
  status: "scheduled",
  why: "This channel’s mystery-first opens beat curiosity framing — this checks whether that still holds on cold reach.",
  variantA: "Why some oceans glow blue at night",
  variantB: "The beaches that light up when you walk",
  variantARole: "Your pick",
  variantBRole: "Challenger",
  metric: "Click-through rate on cold-reach impressions, guarded by average view duration",
  durationHours: 48,
  minImpressions: 25_000,
  decisionRule:
    "If your pick beats the challenger by ≥ 1.0pt with a clear lead, keep it. If the challenger wins, swap automatically. If neither clears the bar, keep the one you picked.",
  hypothesis:
    "Mystery-first phrasing will out-CTR action-hook framing by ≥ 1.0 percentage point on cold reach.",
};

/** The test writes itself from what you picked: your title against the runner-up. */
export function abPlanFor(
  titleId: string,
  overrides: Partial<
    Pick<ABTestPlan, "status" | "impressionsSoFar" | "outcome" | "outcomeNote">
  > = {},
): ABTestPlan {
  const chosen = titleById(titleId);
  const runnerUp = DEMO_TITLES.filter((t) => t.id !== chosen.id).sort(
    (a, b) => b.predictedCtr - a.predictedCtr,
  )[0];
  return {
    ...DEMO_AB_PLAN,
    ...overrides,
    variantA: chosen.text,
    variantB: runnerUp.text,
    hypothesis: `“${chosen.text}” beats “${runnerUp.text}” by ≥ 1.0 percentage point on cold reach.`,
  };
}

/** Demo result for the Results page — same story, resolved. */
export const DEMO_AB_RESULT: ABTestPlan = abPlanFor("t1", {
  status: "done",
  impressionsSoFar: 363_160,
  outcome: "winner-a",
  outcomeNote:
    "Your pick won on cold-reach CTR (+1.3pt) without hurting average view duration. Applied to all viewers; learning written to Channel memory.",
});

const OUTCOME_HINT: Record<ABTestOutcome, string> = {
  "winner-a": "Winner · your pick",
  "winner-b": "Winner · challenger",
  same: "Performed the same",
  inconclusive: "Inconclusive",
};

/** Closed-row hint for the packaging accordion. */
export function abTestHint(plan: ABTestPlan): string {
  if (plan.status === "done" && plan.outcome) return OUTCOME_HINT[plan.outcome];
  if (plan.status === "running") return `Running · ${plan.durationHours}h`;
  return `Scheduled · ${plan.durationHours}h`;
}
