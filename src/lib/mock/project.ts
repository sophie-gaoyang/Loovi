/**
 * Phase-1 demo project — minimal shape to drive the shell.
 * Full artifact mocks (brief, scenes, assets, package, etc.) land in Phase 2.
 *
 * Types intentionally local for now; Phase 2 will rebind to packages/schemas.
 */
import type { StageId } from "@/lib/loop/stages";

export type ProjectStageState =
  | "locked"
  | "ready"
  | "running"
  | "review"
  | "approved"
  | "failed";

export interface ProjectStageStatus {
  stage: StageId;
  state: ProjectStageState;
}

export interface DemoProject {
  id: string;
  name: string;
  channel: string;
  currentStage: StageId;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  primaryMetricDelta: string;
  lastSavedAt: string; // human-friendly relative
  stageStates: ProjectStageStatus[];
}

export const DEMO_PROJECT: DemoProject = {
  id: "proj_mystery_first_short",
  name: "Mystery-first science short",
  channel: "Quiet Lab",
  currentStage: "scene-graph",
  primaryMetricLabel: "30s retention",
  primaryMetricValue: "47.2%",
  primaryMetricDelta: "+6.1pt vs baseline",
  lastSavedAt: "2 min ago",
  stageStates: [
    { stage: "intake", state: "approved" },
    { stage: "diagnosis", state: "approved" },
    { stage: "brief", state: "approved" },
    { stage: "scene-graph", state: "review" },
    { stage: "media-generation", state: "running" },
    { stage: "assembly", state: "ready" },
    { stage: "packaging", state: "locked" },
    { stage: "reaction-lab", state: "locked" },
    { stage: "learning-update", state: "locked" },
  ],
};

/** Mid-flight + completed + failed-run demo set lands in Phase 2 (§5). */
export const DEMO_PROJECTS: DemoProject[] = [DEMO_PROJECT];

export function stageStateFor(
  project: DemoProject,
  stage: StageId
): ProjectStageState {
  return project.stageStates.find((s) => s.stage === stage)?.state ?? "locked";
}
