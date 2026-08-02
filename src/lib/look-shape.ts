/**
 * Look × Shape — how Loovi separates channel style from this-video structure.
 *
 * Look  = channel-level (visual, voice, do-nots). Lives in Channel memory.
 * Shape = project-level (opening angle, length, tone). Lives on the brief.
 *
 * Never call either "theme" in the UI — that word made Mystery-first feel like
 * a skin instead of a creative decision.
 */
export type ShapeId = "mystery" | "demo" | "story" | "explainer";

export interface VideoShape {
  id: ShapeId;
  label: string;
  /** One-line outcome the creator cares about */
  hint: string;
  /** Default length band written into the brief Format field */
  lengthBand: string;
  /** Why Loovi might recommend this for the demo channel (evidence) */
  why: string;
}

/** Ordered: recommended first for the demo channel. */
export const VIDEO_SHAPES: VideoShape[] = [
  {
    id: "mystery",
    label: "Mystery-first",
    hint: "Question or puzzle in the first 0–3s",
    lengthBand: "60–90s",
    why: "Your top opens beat ‘today we’ll talk about’ by 2.3×",
  },
  {
    id: "demo",
    label: "Demonstration",
    hint: "Visible thing happening before narration",
    lengthBand: "60–90s",
    why: "4 of your top 5 retention winners open with a demo",
  },
  {
    id: "story",
    label: "Story",
    hint: "Character, tension, then resolution",
    lengthBand: "90–120s",
    why: "Works when the science needs a human stakes frame",
  },
  {
    id: "explainer",
    label: "Explainer",
    hint: "Topic intro → payoff",
    lengthBand: "60–90s",
    why: "Safe default — weaker early retention on this channel",
  },
];

export const RECOMMENDED_SHAPE_ID: ShapeId = "mystery";

export function shapeById(id: ShapeId): VideoShape {
  return VIDEO_SHAPES.find((s) => s.id === id) ?? VIDEO_SHAPES[0];
}

export function formatFromShape(shape: VideoShape): string {
  return `${shape.label} · ${shape.lengthBand}`;
}

export interface ChannelLook {
  id: string;
  channelName: string;
  /** Short summary shown on Set up / Brief */
  summary: string;
  visual: string;
  voice: string;
  doNots: string[];
  /** Where this look was learned */
  source: string;
  confirmed: boolean;
}

export const DEMO_CHANNEL_LOOK: ChannelLook = {
  id: "look_sample_channel",
  channelName: "Sample channel",
  summary: "Calm studio · cyan rim light · no hype words",
  visual:
    "Studio lighting, matte black or soft gray backdrops, cyan rim accents, macro + overhead science demos.",
  voice: "Calm, exact, slightly playful. Single voiceover. No hype adjectives.",
  doNots: [
    "No ‘satisfying’ / ‘mind-blowing’ framing",
    "No stacked b-roll (>3 cuts in 4s)",
    "No jargon without an immediate visual referent",
  ],
  source: "Diagnosis · this channel · reinforced across 6 loops",
  confirmed: true,
};
