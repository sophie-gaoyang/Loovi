/**
 * SceneThumb — gradient stand-in for a generated video frame.
 * Stable per-scene hue pair; cinematic vignette overlay; subtitle bar on hover.
 */
import { cn } from "@/lib/utils";
import type { DemoScene } from "@/lib/mock/workspace";

interface SceneThumbProps {
  scene: DemoScene;
  className?: string;
  showSubtitle?: boolean;
}

export function SceneThumb({ scene, className, showSubtitle }: SceneThumbProps) {
  const bg = `linear-gradient(135deg, oklch(0.45 0.14 ${scene.thumbHueA}) 0%, oklch(0.22 0.06 ${scene.thumbHueB}) 100%)`;
  return (
    <div
      role="img"
      aria-label={`Scene ${scene.index} preview: ${scene.title}`}
      className={cn(
        "loovi-vignette relative aspect-video w-full overflow-hidden rounded-md border border-border",
        className
      )}
      style={{ background: bg }}
    >
      <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded bg-background/70 px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-foreground backdrop-blur">
        {String(scene.index).padStart(2, "0")} · {scene.durationSec}s
      </span>
      {showSubtitle && (
        <span className="absolute inset-x-1.5 bottom-1.5 line-clamp-1 rounded bg-background/70 px-1.5 py-1 text-center text-[10px] text-foreground backdrop-blur">
          {scene.narration}
        </span>
      )}
    </div>
  );
}
