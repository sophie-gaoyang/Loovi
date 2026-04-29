/**
 * SceneCard — one scene in the scene graph.
 * Drag handle, thumb, title + duration, narration preview, prompt collapse,
 * status pill, and a "human-edited" lineage chip when applicable.
 */
import { GripVertical, MoreHorizontal, PencilLine, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DemoScene } from "@/lib/mock/workspace";
import { StatusPill } from "./StatusPill";
import { SceneThumb } from "./SceneThumb";

interface SceneCardProps {
  scene: DemoScene;
  active?: boolean;
  onSelect?: (sceneId: string) => void;
  className?: string;
}

export function SceneCard({ scene, active, onSelect, className }: SceneCardProps) {
  return (
    <article
      aria-current={active ? "true" : undefined}
      className={cn(
        "loovi-elevation group/scene relative flex flex-col gap-3 rounded-xl border bg-surface p-3 transition-all",
        active
          ? "border-primary/50 ring-1 ring-primary/30"
          : "border-border hover:border-border-strong hover:bg-surface-hover",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Drag scene ${scene.index}`}
          className="cursor-grab rounded p-1 text-subtle-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
        >
          <GripVertical className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => onSelect?.(scene.id)}
          className="flex flex-1 items-center justify-between text-left"
        >
          <span className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
              Scene {scene.index}
            </span>
            {scene.index === 1 && (
              // §17.5 — first 30s is the highest-leverage edit (55% drop in
              // first 60s). Mark scene 1 as the hook beat so it never gets
              // demoted by accident.
              <span
                title="Hook beat — first 30s drives 55% of drop-off"
                className="inline-flex items-center gap-1 rounded-md border border-warning/40 bg-warning/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-warning"
              >
                <Flame className="h-2.5 w-2.5" strokeWidth={2} />
                hook
              </span>
            )}
            <span className="text-[13px] font-medium text-foreground">
              {scene.title}
            </span>
          </span>
          <StatusPill status={scene.status} showLabel={false} />
        </button>
        <button
          type="button"
          aria-label="Scene actions"
          className="rounded p-1 text-subtle-foreground opacity-0 transition-all hover:bg-surface-hover hover:text-foreground group-hover/scene:opacity-100"
        >
          <MoreHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>

      <SceneThumb scene={scene} showSubtitle />

      <div className="flex flex-col gap-1.5">
        <p className="line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
          {scene.prompt}
        </p>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] text-subtle-foreground">
            {scene.durationSec}s
          </span>
          {scene.humanEdited && (
            <span className="inline-flex items-center gap-1 rounded-full border border-lineage/40 bg-lineage/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-lineage">
              <PencilLine className="h-2.5 w-2.5" strokeWidth={2} />
              edited
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
