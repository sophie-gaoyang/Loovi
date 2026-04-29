/**
 * SceneTimeline — proportional timeline strip beneath the scene graph.
 * Each segment width is proportional to its duration.
 */
import { cn } from "@/lib/utils";
import type { DemoScene } from "@/lib/mock/workspace";

interface SceneTimelineProps {
  scenes: DemoScene[];
  activeId?: string;
  onSelect?: (sceneId: string) => void;
  className?: string;
}

const SEGMENT_TONE: Record<string, string> = {
  APPROVED: "bg-success/70 hover:bg-success",
  REVIEW: "bg-accent/70 hover:bg-accent",
  RUNNING: "bg-primary/70 hover:bg-primary loovi-pulse",
  GENERATED: "bg-scene-track hover:bg-scene-track/80",
  FAILED: "bg-destructive/70 hover:bg-destructive",
};

export function SceneTimeline({
  scenes,
  activeId,
  onSelect,
  className,
}: SceneTimelineProps) {
  const total = scenes.reduce((sum, s) => sum + s.durationSec, 0);
  return (
    <div
      role="group"
      aria-label="Scene timeline"
      className={cn("flex flex-col gap-1.5", className)}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Timeline
        </span>
        <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
          {Math.floor(total / 60)
            .toString()
            .padStart(1, "0")}
          :{(total % 60).toString().padStart(2, "0")} · {scenes.length} scenes
        </span>
      </div>
      <div className="flex h-7 w-full overflow-hidden rounded-md border border-border bg-background/40">
        {scenes.map((scene) => {
          const widthPct = (scene.durationSec / total) * 100;
          const isActive = scene.id === activeId;
          return (
            <button
              type="button"
              key={scene.id}
              onClick={() => onSelect?.(scene.id)}
              title={`Scene ${scene.index} · ${scene.title} · ${scene.durationSec}s`}
              style={{ width: `${widthPct}%` }}
              className={cn(
                "group/seg relative flex items-center justify-center border-r border-background/40 transition-colors last:border-r-0",
                SEGMENT_TONE[scene.status] ?? "bg-scene-track",
                isActive && "ring-1 ring-inset ring-foreground/60"
              )}
            >
              <span className="font-mono text-[9px] font-medium text-background opacity-0 transition-opacity group-hover/seg:opacity-100">
                {scene.index}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
