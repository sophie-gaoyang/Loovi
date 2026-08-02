/**
 * The 9 canonical loop stages — single source of truth for LoopRail,
 * StageSidebar, status pills, and route↔stage mapping.
 *
 * See docs/design-strategy.md §2.2.
 */
import {
  Inbox,
  Compass,
  FileText,
  GitBranch,
  Sparkles,
  Film,
  Package,
  Eye,
  Brain,
  type LucideIcon,
} from "lucide-react";

export type StageId =
  | "intake"
  | "diagnosis"
  | "brief"
  | "scene-graph"
  | "media-generation"
  | "assembly"
  | "packaging"
  | "reaction-lab"
  | "learning-update";

export type StageState = "locked" | "ready" | "running" | "review" | "approved" | "failed";

export interface LoopStage {
  id: StageId;
  index: number; // 1..9
  label: string;
  shortLabel: string;
  description: string;
  icon: LucideIcon;
  /** Top-level route this stage primarily lives on. */
  route: "/intake" | "/workspace" | "/packaging" | "/insight" | "/analytics";
  /**
   * Sub-step to open when several stages share one route. Without it, four
   * stages would all point at bare /workspace — every one of them would read as
   * the current page, and every one would land on the same sub-step.
   */
  routeSearch?: { stage: StageId };
}

export const LOOP_STAGES: LoopStage[] = [
  {
    id: "intake",
    index: 1,
    label: "Intake",
    shortLabel: "Intake",
    description: "Channel, asset, and idea collection",
    icon: Inbox,
    route: "/intake",
  },
  {
    id: "diagnosis",
    index: 2,
    label: "Diagnosis",
    shortLabel: "Diagnose",
    description: "Patterns, opportunities, risks",
    icon: Compass,
    route: "/intake",
  },
  {
    id: "brief",
    index: 3,
    label: "Brief",
    shortLabel: "Brief",
    description: "Promise, hook, audience, format",
    icon: FileText,
    route: "/workspace",
    routeSearch: { stage: "brief" },
  },
  {
    id: "scene-graph",
    index: 4,
    label: "Scene Graph",
    shortLabel: "Scenes",
    description: "Ordered scenes with prompts and narration",
    icon: GitBranch,
    route: "/workspace",
    routeSearch: { stage: "scene-graph" },
  },
  {
    id: "media-generation",
    index: 5,
    label: "Media Generation",
    shortLabel: "Media",
    description: "Image, video, audio, and subtitle assets",
    icon: Sparkles,
    route: "/workspace",
    routeSearch: { stage: "media-generation" },
  },
  {
    id: "assembly",
    index: 6,
    label: "Assembly",
    shortLabel: "Assembly",
    description: "Render manifest and timeline lock",
    icon: Film,
    route: "/workspace",
    routeSearch: { stage: "assembly" },
  },
  {
    id: "packaging",
    index: 7,
    label: "Packaging",
    shortLabel: "Package",
    description: "Title, description, thumbnail, chapters",
    icon: Package,
    route: "/packaging",
  },
  {
    id: "reaction-lab",
    index: 8,
    label: "Reaction Lab",
    shortLabel: "Insight",
    description: "Viewer research and interview synthesis",
    icon: Eye,
    route: "/insight",
  },
  {
    id: "learning-update",
    index: 9,
    label: "Learning Update",
    shortLabel: "Learn",
    description: "Channel, audience, creative, operational memory",
    icon: Brain,
    route: "/analytics",
  },
];

export const STAGE_BY_ID: Record<StageId, LoopStage> = Object.fromEntries(
  LOOP_STAGES.map((s) => [s.id, s]),
) as Record<StageId, LoopStage>;

export function stageForRoute(pathname: string): LoopStage | undefined {
  // Longest-prefix match against known stage routes
  const candidates = LOOP_STAGES.filter((s) => pathname.startsWith(s.route));
  if (candidates.length === 0) return undefined;
  // If we're on /workspace, default to the scene-graph stage as the canonical
  // workspace stage; the actual current stage on the project will override
  // this where project context is available.
  return candidates[candidates.length - 1];
}
