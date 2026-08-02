/**
 * Intake mocks — channel patterns, sample diagnoses, brief preview seeds.
 */
export interface ChannelSnapshot {
  handle: string;
  name: string;
  subscribers: string;
  niche: string;
  baselineRetention: string;
  topPattern: string;
  weakestStage: string;
  recentDropoff: string;
}

export const DEMO_CHANNEL: ChannelSnapshot = {
  handle: "@samplechannel",
  name: "Sample channel",
  subscribers: "84.2K",
  niche: "Adult science explainers",
  baselineRetention: "41.1%",
  topPattern: "Mystery-first opens beat 'today we'll talk about' 2.3×",
  weakestStage: "Loses 22% of viewers between 0:08 and 0:18",
  recentDropoff: "Last 3 videos averaged 38% at 30s — trending down",
};

export interface DiagnosisInsight {
  id: string;
  kind: "pattern" | "opportunity" | "risk";
  title: string;
  evidence: string;
}

export const DEMO_DIAGNOSIS: DiagnosisInsight[] = [
  {
    id: "p1",
    kind: "pattern",
    title: "Demonstrations beat verbal setups",
    evidence:
      "4 of your top 5 retention performers open with a visible demo before any narration.",
  },
  {
    id: "o1",
    kind: "opportunity",
    title: "Visually iconic nature mysteries are under-served on your channel",
    evidence:
      "Search interest +180% YoY for glowing-ocean / bioluminescence topics; you've covered 0 in the last 6 months.",
  },
  {
    id: "r1",
    kind: "risk",
    title: "Avoid 'satisfying' framing",
    evidence:
      "Your audience downvotes hype-coded titles 3× more than the channel average.",
  },
];
