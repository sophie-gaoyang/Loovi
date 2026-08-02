/**
 * SceneInspector — the right panel while you're working on scenes.
 *
 * Shows only the scene you selected, with its approval decision attached to it
 * rather than floating elsewhere on the screen. Prompt version, model, and cost
 * stay collapsed under "AI details": creators rarely need them, and the people
 * who do can open them in one click.
 */
import { Check, ChevronRight, History, PencilLine, RefreshCw } from "lucide-react";
import type { DemoScene } from "@/lib/mock/workspace";
import type { HarnessMetadata } from "./HarnessMetadataPanel";
import { LineageBreadcrumb } from "./LineageBreadcrumb";
import { SceneThumb } from "./SceneThumb";
import { StatusPill } from "./StatusPill";
import { cn } from "@/lib/utils";

interface SceneInspectorProps {
  scene: DemoScene;
  harness: HarnessMetadata;
  onApprove: (sceneId: string) => void;
  onRequestChanges: (sceneId: string) => void;
  onRegenerate: (sceneId: string) => void;
  onOpenLineage: () => void;
  className?: string;
}

export function SceneInspector({
  scene,
  harness,
  onApprove,
  onRequestChanges,
  onRegenerate,
  onOpenLineage,
  className,
}: SceneInspectorProps) {
  const approved = scene.status === "APPROVED";

  return (
    <aside
      aria-label={`Scene ${scene.index} details`}
      className={cn(
        // Extra bottom padding keeps the last control clear of the floating
        // next-move bar.
        "loovi-elevation flex h-full flex-col gap-4 overflow-y-auto border-l border-border bg-surface p-5 pb-24",
        className,
      )}
    >
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            Scene {scene.index} of 6
          </span>
          <StatusPill status={scene.status} />
        </div>
        <h3 className="text-[15px] font-medium text-foreground">{scene.title}</h3>
      </header>

      <SceneThumb scene={scene} showSubtitle />

      <dl className="flex flex-col divide-y divide-border/60">
        <Field label="Length">{scene.durationSec} seconds</Field>
        <Field label="What we see">{scene.prompt}</Field>
        <Field label="What we hear">{scene.narration}</Field>
      </dl>

      {/* The decision lives on the scene you're looking at */}
      <div className="flex flex-col gap-2">
        {approved ? (
          <div className="inline-flex items-center gap-2 rounded-md border border-success/40 bg-success/10 px-3 py-2.5 text-[13px] text-foreground">
            <Check className="h-3.5 w-3.5 text-success" strokeWidth={2.5} />
            Approved
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onApprove(scene.id)}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border-strong bg-primary px-3 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            Approve scene {scene.index}
          </button>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onRequestChanges(scene.id)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-[12px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <PencilLine className="h-3 w-3" strokeWidth={1.75} />
            Needs changes
          </button>
          <button
            type="button"
            onClick={() => onRegenerate(scene.id)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-[12px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <RefreshCw className="h-3 w-3" strokeWidth={1.75} />
            Regenerate
          </button>
        </div>
      </div>

      {/* Advanced: hidden until asked for */}
      <details className="group/details rounded-md border border-border bg-background/40">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground transition-colors hover:text-foreground">
          <ChevronRight
            className="h-3 w-3 transition-transform group-open/details:rotate-90"
            strokeWidth={2}
          />
          AI details
        </summary>
        <div className="flex flex-col gap-3 border-t border-border px-3 py-3">
          <dl className="divide-y divide-border/60">
            <MetaRow label="Prompt" value={harness.promptVersion} />
            <MetaRow label="Model" value={harness.model} />
            <MetaRow label="Cost" value={`$${harness.costUsd.toFixed(3)}`} />
            <MetaRow label="Latency" value={`${harness.latencyMs.toLocaleString()} ms`} />
            <MetaRow label="Human edits" value={String(harness.humanEditCount)} />
          </dl>
          <LineageBreadcrumb nodes={harness.lineage} />
          <button
            type="button"
            onClick={onOpenLineage}
            className="inline-flex items-center justify-between rounded-md border border-border bg-surface px-3 py-2 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <span>Edit history</span>
            <History className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </details>
    </aside>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-2.5">
      <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </dt>
      <dd className="text-[13px] leading-relaxed text-foreground">{children}</dd>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5">
      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
        {label}
      </dt>
      <dd className="font-mono text-[11px] tabular-nums text-foreground">{value}</dd>
    </div>
  );
}
