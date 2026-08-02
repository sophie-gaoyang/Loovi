/**
 * SceneStrip — the spine of the Scenes screen.
 *
 * One horizontal film strip that carries order, duration, and status together,
 * the way storyboard tools do it. Segment width is proportional to length, so
 * pacing is visible without reading a single number. Selecting here drives the
 * inspector, so there is only ever one selection on the screen.
 */
import type { DemoScene } from "@/lib/mock/workspace";
import { cn } from "@/lib/utils";
import { SceneArt } from "./SceneArt";

interface SceneStripProps {
  scenes: DemoScene[];
  activeId: string;
  onSelect: (sceneId: string) => void;
  className?: string;
}

const STATUS_BAR: Record<string, string> = {
  APPROVED: "bg-success",
  REVIEW: "bg-accent",
  RUNNING: "bg-primary loovi-pulse",
  FAILED: "bg-destructive",
  GENERATED: "bg-scene-track",
};

function formatClock(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function SceneStrip({ scenes, activeId, onSelect, className }: SceneStripProps) {
  const total = scenes.reduce((sum, s) => sum + s.durationSec, 0);

  return (
    <section aria-label="Scene order and timing" className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Running order
        </span>
        <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
          {formatClock(total)} total
        </span>
      </div>

      <div className="flex items-stretch gap-1">
        {scenes.map((scene) => {
          const isActive = scene.id === activeId;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onSelect(scene.id)}
              aria-pressed={isActive}
              title={`Scene ${scene.index} · ${scene.title} · ${scene.durationSec}s`}
              style={{ flexGrow: scene.durationSec, flexBasis: 0 }}
              className={cn(
                "group/seg relative flex min-w-[44px] flex-col overflow-hidden rounded-md border transition-all",
                isActive
                  ? "border-primary ring-1 ring-primary/40"
                  : "border-border hover:border-border-strong",
              )}
            >
              <span aria-hidden className="relative flex h-12 items-end p-1.5">
                <SceneArt scene={scene} size="xs" />
                <span className="relative z-[1] rounded bg-background/70 px-1 font-mono text-[9px] leading-none text-foreground backdrop-blur">
                  {scene.index}
                </span>
              </span>
              <span
                aria-hidden
                className={cn("h-1 w-full", STATUS_BAR[scene.status] ?? "bg-scene-track")}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
