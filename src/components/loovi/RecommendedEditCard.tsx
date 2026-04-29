/**
 * RecommendedEditCard — a single AI-recommended edit grounded in viewer
 * evidence. The "Apply to scene" action is the closing of the loop:
 * each edit knows the scene it edits, so one click queues a regeneration
 * back in /workspace?stage=scene-graph#sN.
 *
 * See docs/design-strategy.md §3.7.4.
 */
import { ArrowRight, Quote, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { StatusPill } from "./StatusPill";
import { cn } from "@/lib/utils";
import { fmtTime, type RecommendedEdit } from "@/lib/mock/insight";

interface RecommendedEditCardProps {
  edit: RecommendedEdit;
  onApply?: (edit: RecommendedEdit) => void;
}

export function RecommendedEditCard({ edit, onApply }: RecommendedEditCardProps) {
  const liftPct = (edit.predictedLift * 100).toFixed(1);
  return (
    <article className="loovi-elevation flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong">
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Scene {edit.sceneIndex} · {fmtTime(edit.anchorT)}
            </span>
            <StatusPill status={edit.status} showLabel={false} />
          </div>
          <h3 className="text-[15px] font-medium text-foreground">{edit.action}</h3>
          <p className="text-[12px] text-muted-foreground">
            Applies to <span className="text-foreground">{edit.sceneTitle}</span>
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-0.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
            Predicted lift
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[14px] tabular-nums text-success">
            <Sparkles className="h-3 w-3" strokeWidth={1.5} />
            +{liftPct}pt
          </span>
        </div>
      </header>

      <p className="text-[13px] leading-relaxed text-foreground">{edit.rationale}</p>

      <div className="flex flex-col gap-2 rounded-md border border-border/60 bg-background/40 p-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Viewer evidence
        </span>
        <ul className="flex flex-col gap-1.5">
          {edit.evidence.map((q, i) => (
            <li
              key={i}
              className="flex gap-2 text-[12px] leading-snug text-muted-foreground"
            >
              <Quote className="mt-0.5 h-3 w-3 shrink-0 text-subtle-foreground" strokeWidth={1.5} />
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </div>

      <footer className="flex items-center justify-between gap-2">
        <Link
          to="/workspace"
          search={{ stage: "scene-graph" } as never}
          hash={edit.sceneId}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors",
            "hover:bg-surface hover:text-foreground",
          )}
        >
          Open scene
          <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
        </Link>
        <button
          type="button"
          onClick={() => onApply?.(edit)}
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 font-mono text-[11px] text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Apply to scene
          <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
        </button>
      </footer>
    </article>
  );
}