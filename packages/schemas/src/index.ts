export type ArtifactStatus = "draft" | "review" | "approved" | "rejected" | "superseded";

export interface Experiment {
  id: string;
  goal: string;
  hypothesis: string;
  targetAudience: string;
  successMetrics: string[];
  createdAt: string;
}

export interface ChannelVideo {
  videoId?: string;
  title: string;
  description?: string;
  transcript?: string;
  durationSeconds?: number;
  releaseDate?: string;
  viewCount?: number;
  likeCount?: number;
  commentCount?: number;
  videoUrl?: string;
  thumbnailUrl?: string;
}

export interface GrowthDiagnosis {
  id: string;
  channelId?: string;
  observations: string[];
  opportunities: string[];
  risks: string[];
  recommendedExperiments: string[];
  status: ArtifactStatus;
}

export interface VideoBrief {
  id: string;
  experimentId: string;
  promise: string;
  hook: string;
  format: "idea_to_video" | "images_to_scenes" | "existing_video_remix" | "long_video_recap";
  targetLengthSeconds: number;
  status: ArtifactStatus;
}

export interface Scene {
  id: string;
  purpose: "hook" | "setup" | "development" | "payoff" | "cta";
  visualPrompt: string;
  narration: string;
  durationSeconds: number;
  status: ArtifactStatus;
}

export interface SceneGraph {
  id: string;
  briefId: string;
  scenes: Scene[];
  status: ArtifactStatus;
}

export interface AssetManifestItem {
  id: string;
  sceneId?: string;
  type: "image" | "video" | "audio" | "subtitle" | "thumbnail" | "manifest";
  uri: string;
  provider?: string;
  model?: string;
  promptRunId?: string;
  status: ArtifactStatus;
}

export interface AssetManifest {
  id: string;
  projectId: string;
  assets: AssetManifestItem[];
  status: ArtifactStatus;
}

export interface YouTubePackage {
  id: string;
  projectId: string;
  titleVariants: string[];
  description: string;
  thumbnailBriefs: string[];
  hashtags: string[];
  pinnedComment?: string;
  status: ArtifactStatus;
}

export interface ViewerResearchReport {
  id: string;
  projectId: string;
  overallSentiment: "loved_it" | "liked_it" | "mixed" | "disliked_it" | "unclear";
  hookReaction?: string;
  confusionMoments: Array<{ timestamp?: string; reason: string }>;
  emotionalPeaks: Array<{ timestamp?: string; signal: string }>;
  viewerQuotes: string[];
  recommendedEdits: string[];
  recommendationLikelihood?: number;
}

export interface LearningUpdate {
  id: string;
  projectId: string;
  memoryType: "channel" | "audience" | "creative" | "operational";
  rule: string;
  confidence: number;
  supportingArtifactIds: string[];
  expiresAt?: string;
}

export interface ModelRun {
  id: string;
  task: string;
  provider: string;
  model: string;
  promptVersion: string;
  inputArtifactIds: string[];
  outputArtifactId?: string;
  costUsd?: number;
  latencyMs?: number;
  createdAt: string;
}

