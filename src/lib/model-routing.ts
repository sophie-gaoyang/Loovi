/**
 * User-facing generation strategy.
 *
 * Creators choose an outcome/cost tier. Loovi resolves that to a provider
 * model per asset, while power users can still inspect the exact route.
 */
export type GenerationKind = "video" | "audio";
export type GenerationTierId = "fast" | "balanced" | "best";

export interface GenerationRoute {
  tier: GenerationTierId;
  label: string;
  promise: string;
  model: string;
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
      pricePerSecondUsd: 0.025,
      speed: "~45s / clip",
      bestFor: "Testing pacing and disposable b-roll",
    },
    {
      tier: "balanced",
      label: "Balanced",
      promise: "Best value",
      model: "Kling 3.0",
      pricePerSecondUsd: 0.06,
      speed: "~2m / clip",
      recommended: true,
      bestFor: "Most scenes: good motion without hero-shot cost",
    },
    {
      tier: "best",
      label: "Best",
      promise: "Highest fidelity",
      model: "Runway Gen-4.5",
      pricePerSecondUsd: 0.18,
      speed: "~5m / clip",
      bestFor: "Hooks, faces, products, and hero shots",
    },
  ],
  audio: [
    {
      tier: "fast",
      label: "Fast",
      promise: "Preview voice",
      model: "OpenAI TTS mini",
      pricePerSecondUsd: 0.002,
      speed: "~5s / scene",
      bestFor: "Timing drafts before the script is locked",
    },
    {
      tier: "balanced",
      label: "Balanced",
      promise: "Natural delivery",
      model: "ElevenLabs Flash v2.5",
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
