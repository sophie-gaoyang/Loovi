export type StageStatus = "pending" | "running" | "waiting_for_review" | "completed" | "failed" | "skipped";

export interface PipelineStage {
  id: string;
  dependsOn?: string[];
  requiredArtifacts?: string[];
  producedArtifacts?: string[];
  humanReview?: boolean;
}

export interface PipelineDefinition {
  id: string;
  stages: PipelineStage[];
}

export function getRunnableStages(definition: PipelineDefinition, completedStageIds: string[]) {
  const completed = new Set(completedStageIds);
  return definition.stages.filter((stage) => {
    if (completed.has(stage.id)) return false;
    return (stage.dependsOn || []).every((dependency) => completed.has(dependency));
  });
}

export const youtubeGrowthLoop: PipelineDefinition = {
  id: "youtube_growth_loop",
  stages: [
    { id: "intake", producedArtifacts: ["project", "experiment"] },
    { id: "content_intelligence", dependsOn: ["intake"], producedArtifacts: ["growth_diagnosis"] },
    { id: "creative_planning", dependsOn: ["content_intelligence"], producedArtifacts: ["video_brief", "scene_graph"], humanReview: true },
    { id: "media_generation", dependsOn: ["creative_planning"], requiredArtifacts: ["scene_graph"], producedArtifacts: ["asset_manifest"] },
    { id: "video_assembly", dependsOn: ["media_generation"], producedArtifacts: ["render_manifest"], humanReview: true },
    { id: "youtube_packaging", dependsOn: ["video_assembly"], producedArtifacts: ["youtube_package"] },
    { id: "reaction_lab", dependsOn: ["youtube_packaging"], producedArtifacts: ["viewer_research_report"] },
    { id: "learning_update", dependsOn: ["reaction_lab"], producedArtifacts: ["learning_update"] },
  ],
};

