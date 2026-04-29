/**
 * Packaging mocks — title variants, description, thumbnail concepts, A/B plan.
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
    text: "Why a coin and a feather fall at the same speed",
    predictedCtr: 0.082,
    baselineCtr: 0.061,
    reasoning:
      "Mystery-first phrasing matches your top performers. Concrete object words beat abstract.",
    selected: true,
  },
  {
    id: "t2",
    text: "The physics fact almost everyone gets wrong",
    predictedCtr: 0.071,
    baselineCtr: 0.061,
    reasoning:
      "Curiosity gap framing; risk: 'almost everyone' borders on hype your audience downvotes.",
  },
  {
    id: "t3",
    text: "Apollo 15's gravity demo, recreated in 60 seconds",
    predictedCtr: 0.068,
    baselineCtr: 0.061,
    reasoning:
      "Specific reference + duration. Best for return viewers; weaker on cold reach.",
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
  body:
    "A coin and a feather fall together when there's no air to slow the feather down. We tested it in a vacuum chamber, and Apollo 15 astronaut David Scott did it on the moon in 1971. Same gravity. Different air. That's it.\n\nWritten and produced by Quiet Lab. Music by Kaspar.",
  chapters: [
    { at: "0:00", label: "The setup" },
    { at: "0:08", label: "What most people guess" },
    { at: "0:14", label: "The reveal" },
    { at: "0:26", label: "Why it works" },
    { at: "0:40", label: "Apollo 15" },
    { at: "0:50", label: "The close" },
  ],
  links: [
    { label: "Source: Apollo 15 hammer-feather drop", url: "nasa.gov" },
    { label: "Channel patreon", url: "patreon.com/quietlab" },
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
    label: "Side-by-side fall",
    hueA: 200,
    hueB: 265,
    text: "SAME SPEED?",
    textPosition: "right",
    predictedCtrLift: 0.024,
    reasoning:
      "Two objects in motion blur, vertical separation. Question framing pulls clicks.",
  },
  {
    id: "th2",
    label: "Vacuum chamber close-up",
    hueA: 280,
    hueB: 320,
    text: "WATCH THE FEATHER",
    textPosition: "left",
    predictedCtrLift: 0.018,
    reasoning:
      "Direct instruction. Feather contrast against dark glass works at small sizes.",
  },
  {
    id: "th3",
    label: "Apollo archival",
    hueA: 30,
    hueB: 55,
    text: "ON THE MOON",
    textPosition: "center",
    predictedCtrLift: 0.012,
    reasoning:
      "Strongest for repeat viewers. Avoid as primary if competing with better-lit thumbs.",
  },
];

export interface ABTestPlan {
  hypothesis: string;
  variantA: string;
  variantB: string;
  metric: string;
  durationHours: number;
  minImpressions: number;
  decisionRule: string;
}

export const DEMO_AB_PLAN: ABTestPlan = {
  hypothesis:
    "Mystery-first title (variant A) will out-CTR the curiosity-gap title (variant B) by ≥ 1.0 percentage point on cold reach.",
  variantA: "Why a coin and a feather fall at the same speed",
  variantB: "The physics fact almost everyone gets wrong",
  metric: "Click-through rate (cold-reach impressions only)",
  durationHours: 48,
  minImpressions: 25_000,
  decisionRule:
    "If A beats B by ≥ 1.0pt and the lead is significant (p < 0.1), keep A. If neither hits the bar, keep the human-picked title.",
};
