/**
 * User-facing generation strategy + video model catalog.
 *
 * Creators choose an outcome/cost tier. Loovi resolves that to a provider
 * model per asset. Catalog entries are frontend-only for now — no live API.
 */
export type GenerationKind = "video" | "audio";
export type GenerationTierId = "fast" | "balanced" | "best";

export type ModelAvailability = "routable" | "preview";

export interface VideoModelInfo {
  id: string;
  name: string;
  provider: string;
  /** Short pitch for Settings / routing UI */
  pitch: string;
  /** Max clip length as marketed (frontend copy only) */
  maxClipSec: number;
  availability: ModelAvailability;
  /** When true, shown in the advanced pin list as a primary option */
  featured?: boolean;
}

/** Frontend catalog — no gateway wiring yet. */
export const VIDEO_MODELS: VideoModelInfo[] = [
  {
    id: "seedance-2.5",
    name: "Seedance 2.5",
    provider: "ByteDance",
    pitch: "Longer one-take clips · strong multimodal reference · native audio",
    maxClipSec: 30,
    availability: "preview",
    featured: true,
  },
  {
    id: "kling-3.0",
    name: "Kling 3.0",
    provider: "Kuaishou",
    pitch: "Motion control · faces & lip-sync · reliable social-length clips",
    maxClipSec: 15,
    availability: "preview",
    featured: true,
  },
  {
    id: "kling-3.0-omni",
    name: "Kling 3.0 Omni",
    provider: "Kuaishou",
    pitch: "Multimodal reference variant of Kling 3.0 for identity lock",
    maxClipSec: 15,
    availability: "preview",
    featured: true,
  },
  {
    id: "pika-2.5",
    name: "Pika 2.5",
    provider: "Pika",
    pitch: "Fast cheap drafts for pacing tests",
    maxClipSec: 10,
    availability: "preview",
  },
  {
    id: "runway-gen-4.5",
    name: "Runway Gen-4.5",
    provider: "Runway",
    pitch: "Highest fidelity for hooks and hero shots",
    maxClipSec: 10,
    availability: "preview",
  },
  {
    id: "veo-3.1",
    name: "Veo 3.1",
    provider: "Google",
    pitch: "Cinematic polish with native dialogue audio",
    maxClipSec: 8,
    availability: "preview",
  },
];

export function videoModelById(id: string): VideoModelInfo | undefined {
  return VIDEO_MODELS.find((m) => m.id === id);
}

export interface GenerationRoute {
  tier: GenerationTierId;
  label: string;
  promise: string;
  model: string;
  modelId: string;
  provider: string;
  pricePerSecondUsd: number;
  speed: string;
  recommended?: boolean;
  bestFor: string;
}

export const GENERATION_ROUTES: Record<GenerationKind, GenerationRoute[]> = {
  video: [
    {
      tier: "fast",
      label: "Fast",
      promise: "Cheap drafts",
      model: "Pika 2.5",
      modelId: "pika-2.5",
      provider: "Pika",
      pricePerSecondUsd: 0.025,
      speed: "~45s / clip",
      bestFor: "Testing pacing and disposable b-roll",
    },
    {
      tier: "balanced",
      label: "Balanced",
      promise: "Best value",
      model: "Seedance 2.5",
      modelId: "seedance-2.5",
      provider: "ByteDance",
      pricePerSecondUsd: 0.07,
      speed: "~2m / clip",
      recommended: true,
      bestFor: "Most scenes: longer takes, references, native audio",
    },
    {
      tier: "best",
      label: "Best",
      promise: "Highest control",
      model: "Kling 3.0",
      modelId: "kling-3.0",
      provider: "Kuaishou",
      pricePerSecondUsd: 0.14,
      speed: "~3m / clip",
      bestFor: "Hooks, faces, motion brush, and hero shots",
    },
  ],
  audio: [
    {
      tier: "fast",
      label: "Fast",
      promise: "Preview voice",
      model: "OpenAI TTS mini",
      modelId: "openai-tts-mini",
      provider: "OpenAI",
      pricePerSecondUsd: 0.002,
      speed: "~5s / scene",
      bestFor: "Timing drafts before the script is locked",
    },
    {
      tier: "balanced",
      label: "Balanced",
      promise: "Natural delivery",
      model: "ElevenLabs Flash v2.5",
      modelId: "elevenlabs-flash-v2.5",
      provider: "ElevenLabs",
      pricePerSecondUsd: 0.006,
      speed: "~10s / scene",
      recommended: true,
      bestFor: "Most narration with stable channel voice",
    },
    {
      tier: "best",
      label: "Best",
      promise: "Expressive performance",
      model: "ElevenLabs Multilingual v3",
      modelId: "elevenlabs-multilingual-v3",
      provider: "ElevenLabs",
      pricePerSecondUsd: 0.018,
      speed: "~25s / scene",
      bestFor: "Final voiceover and emotionally important lines",
    },
  ],
};

export function routeFor(kind: GenerationKind, tier: GenerationTierId): GenerationRoute {
  return GENERATION_ROUTES[kind].find((route) => route.tier === tier) ?? GENERATION_ROUTES[kind][1];
}

export function estimatedRouteCost(
  kind: GenerationKind,
  tier: GenerationTierId,
  durationSec: number,
): number {
  return routeFor(kind, tier).pricePerSecondUsd * durationSec;
}

export function formatUsd(value: number): string {
  return value < 0.01 ? `$${value.toFixed(3)}` : `$${value.toFixed(2)}`;
}
