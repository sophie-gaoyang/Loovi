export interface ScriptScene {
  sceneNumber?: number;
  description?: string;
  narration?: string;
}

export function formatScriptContextForChat(scenes: ScriptScene[] = []) {
  if (!scenes.length) return "";

  const body = scenes
    .map((scene, index) => {
      const sceneNumber = scene.sceneNumber ?? index + 1;
      const description = (scene.description ?? "").trim() || "(empty)";
      const narration = (scene.narration ?? "").trim() || "(empty)";
      return (
        `### Scene ${sceneNumber}\n` +
        `**Visual description (for image/video generation):**\n${description}\n\n` +
        `**Narration (for TTS):**\n${narration}\n`
      );
    })
    .join("\n");

  return (
    "--- CURRENT VIDEO SCRIPT (from the editor; reference by scene number) ---\n" +
    `${body}\n` +
    "--- END CURRENT VIDEO SCRIPT ---\n\n"
  );
}

export function normalizeScenes(scenes: ScriptScene[] = []) {
  return scenes.map((scene, index) => ({
    sceneNumber: scene.sceneNumber ?? index + 1,
    description: (scene.description ?? "").trim(),
    narration: (scene.narration ?? "").trim(),
  }));
}

