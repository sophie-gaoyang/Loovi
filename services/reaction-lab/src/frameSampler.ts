export interface TimestampedFrame<TFrame = unknown> {
  timestampSeconds: number;
  frame: TFrame;
}

export function subsampleFrames<TFrame>(frames: TimestampedFrame<TFrame>[] = [], maxCount = 20) {
  if (maxCount < 1) throw new Error("maxCount must be at least 1");
  if (frames.length <= maxCount) return frames;

  const result: TimestampedFrame<TFrame>[] = [];
  const step = (frames.length - 1) / (maxCount - 1);
  for (let i = 0; i < maxCount; i += 1) {
    result.push(frames[Math.min(Math.round(i * step), frames.length - 1)]);
  }
  return result;
}

export function shouldCaptureFrame(nowMs: number, lastCaptureMs: number, sampleEveryMs = 1000) {
  return nowMs - lastCaptureMs >= sampleEveryMs;
}

