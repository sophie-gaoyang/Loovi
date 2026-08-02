/**
 * Shared marketing + product entry copy.
 * Landing, Home banner, and Help stay on the same message.
 *
 * Demo data uses a generic “Sample channel” — never invent a second brand name.
 */
export const BRAND_TAGLINE =
  "Make, package, test, learn — AI that grows your YouTube." as const;

/** Display name for the sample YouTube channel in demos. */
export const DEMO_CHANNEL = "Sample channel" as const;

export const DEMO_CTA = {
  /** Primary landing CTA — product action */
  label: "Try Loovi",
  shortLabel: "Try Loovi",
  risk: "No signup · sample project · ~2 minutes to first value",
} as const;

export const TOUR_CTA = {
  label: "Take the quick tour",
  shortLabel: "Quick tour",
  longLabel: "Take the 2–3 min tour",
  risk: "2–3 minutes · visuals of every job · no signup",
} as const;
