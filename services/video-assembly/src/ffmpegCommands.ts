export interface StillSceneRenderInput {
  sceneIndex: number;
  imagePath: string;
  audioPath: string;
  srtPath?: string;
  outputPath: string;
  durationSeconds: number;
  width?: number;
  height?: number;
  fps?: number;
}

export function buildStillSceneCommand(input: StillSceneRenderInput) {
  const width = input.width ?? 720;
  const height = input.height ?? 1280;
  const fps = input.fps ?? 15;
  const scale = `scale=${width}:${height}:force_original_aspect_ratio=decrease`;
  const pad = `pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2`;
  const subtitles = input.srtPath ? `,subtitles=${input.srtPath}` : "";

  return [
    "ffmpeg",
    "-hide_banner",
    "-y",
    "-loop",
    "1",
    "-t",
    String(input.durationSeconds),
    "-i",
    input.imagePath,
    "-i",
    input.audioPath,
    "-vf",
    `${scale}${subtitles},${pad}`,
    "-c:v",
    "libx264",
    "-preset",
    "ultrafast",
    "-crf",
    "28",
    "-tune",
    "stillimage",
    "-pix_fmt",
    "yuv420p",
    "-r",
    String(fps),
    "-c:a",
    "aac",
    "-shortest",
    input.outputPath,
  ];
}

export function buildConcatManifest(segmentPaths: string[]) {
  return segmentPaths.map((path) => `file '${path.replace(/'/g, "'\\''")}'`).join("\n");
}

