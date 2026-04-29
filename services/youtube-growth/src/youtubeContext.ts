export interface SceneLike {
  sceneNumber?: number;
  description?: string;
  narration?: string;
  imageBlob?: Blob | null;
}

export function collectYouTubeReferenceImages(
  anchorImages: Array<Blob | null | undefined> = [],
  scenes: SceneLike[] = [],
  opts: { maxSceneImages?: number } = {},
) {
  const maxScene = opts.maxSceneImages ?? 8;
  const labels: string[] = [];
  const blobs: Blob[] = [];

  for (let i = 0; i < 3; i += 1) {
    const blob = anchorImages[i];
    if (blob) {
      labels.push(`User anchor image ${i + 1}`);
      blobs.push(blob);
    }
  }

  let sceneCount = 0;
  for (let i = 0; i < scenes.length && sceneCount < maxScene; i += 1) {
    const blob = scenes[i]?.imageBlob;
    if (blob) {
      labels.push(`Generated still for scene ${scenes[i].sceneNumber ?? i + 1}`);
      blobs.push(blob);
      sceneCount += 1;
    }
  }

  return { labels, blobs };
}

export function buildYouTubeScriptText(scenes: SceneLike[] = [], movieIdea = "") {
  const idea = movieIdea.trim() || "(Not specified)";
  if (!scenes.length) return `Movie idea:\n${idea}\n\n(No scenes yet.)`;

  const blocks = scenes.map((scene, index) => {
    const sceneNumber = scene.sceneNumber ?? index + 1;
    return (
      `Scene ${sceneNumber}:\n` +
      `- Visual description: ${(scene.description || "").trim() || "(empty)"}\n` +
      `- Narration: ${(scene.narration || "").trim() || "(empty)"}\n`
    );
  });

  return `Movie idea:\n${idea}\n\nReel script (all scenes):\n${blocks.join("\n")}`;
}

export function buildPackagingBrief(scenes: SceneLike[] = [], movieIdea = "", styleHint = "") {
  const script = buildYouTubeScriptText(scenes, movieIdea);
  const extra = styleHint.trim() ? `\nAdditional direction: ${styleHint.trim()}\n` : "";
  return `${script}\n\n${extra}`.trim();
}

