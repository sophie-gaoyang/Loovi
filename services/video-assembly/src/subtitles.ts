export function cleanNarrationForSubtitles(text: string) {
  return (text || "").replace(/\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim() || " ";
}

export function formatSrtTimestamp(seconds: number) {
  const safe = Math.max(0, seconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const sec = (safe % 60).toFixed(3).replace(".", ",");
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${sec}`;
}

export function sceneToSrt(index: number, narration: string, startSeconds: number, endSeconds: number) {
  return `${index}\n${formatSrtTimestamp(startSeconds)} --> ${formatSrtTimestamp(endSeconds)}\n${cleanNarrationForSubtitles(narration)}\n`;
}

export function scenesToSrt(scenes: Array<{ narration: string; startSeconds: number; endSeconds: number }>) {
  return scenes
    .map((scene, index) => sceneToSrt(index + 1, scene.narration, scene.startSeconds, scene.endSeconds))
    .join("\n");
}

