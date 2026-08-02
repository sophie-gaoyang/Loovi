/**
 * ViewerProblemList — ranked triage queue for Viewer test.
 *
 * Confusion and drop-offs first (hurts the video); replays and delight after.
 * One selection drives the inspector — there is never a second focus.
 */
import { AlertTriangle, Check, Minus, Repeat, Sparkles, TrendingDown } from "lucide-react";
import { fmtTime, type ReactionCluster, type TriageDecision } from "@/lib/mock/insight";
import { cn } from "@/lib/utils";

const KIND: Record<
  ReactionCluster["kind"],
  { label: string; icon: typeof AlertTriangle; tone: string }
> = {
  confusion: {
    label: "Confusion",
    icon: AlertTriangle,
    tone: "text-warning",
  },
  drop: {
    label: "Drop-off",
    icon: TrendingDown,
    tone: "text-destructive",
  },
  replay: {
    label: "Replay",
    icon: Repeat,
    tone: "text-primary",
  },
  delight: {
    label: "Delight",
    icon: Sparkles,
    tone: "text-success",
  },
};

interface ViewerProblemListProps {
  problems: ReactionCluster[];
  activeId: string;
  decisions: Record<string, TriageDecision>;
  onSelect: (id: string) => void;
  className?: string;
}

export function ViewerProblemList({
  problems,
  activeId,
  decisions,
  onSelect,
  className,
}: ViewerProblemListProps) {
  return (
    <div
      role="listbox"
      aria-label="Viewer problems"
      className={cn("flex flex-col gap-1.5", className)}
    >
      {problems.map((problem, index) => {
        const meta = KIND[problem.kind];
        const Icon = meta.icon;
        const selected = problem.id === activeId;
        const decision = decisions[problem.id] ?? "open";
        const delta = problem.evidence.retentionDeltaPp;
        const needsFix = problem.kind === "confusion" || problem.kind === "drop";

        return (
          <button
            key={problem.id}
            type="button"
            role="option"
            aria-selected={selected}
            onClick={() => onSelect(problem.id)}
            className={cn(
              "group flex w-full items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors",
              selected
                ? "border-primary/60 bg-primary/10"
                : "border-border bg-surface hover:border-border-strong hover:bg-surface-hover",
              decision !== "open" && !selected && "opacity-70",
            )}
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[11px] tabular-nums text-subtle-foreground">
              {decision === "approved" ? (
                <Check className="h-3.5 w-3.5 text-success" strokeWidth={2.5} />
              ) : decision === "skipped" ? (
                <Minus className="h-3.5 w-3.5 text-subtle-foreground" strokeWidth={2} />
              ) : (
                index + 1
              )}
            </span>

            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em]",
                    meta.tone,
                  )}
                >
                  <Icon className="h-3 w-3" strokeWidth={1.75} />
                  {meta.label}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                  {fmtTime(problem.t)}
                </span>
                {!needsFix && (
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-subtle-foreground">
                    optional
                  </span>
                )}
              </span>
              <span className="mt-1 block text-[13px] leading-snug text-foreground">
                {problem.summary}
              </span>
              <span className="mt-1.5 flex flex-wrap items-baseline gap-2 font-mono text-[10px] tabular-nums text-subtle-foreground">
                <span className={cn(delta < 0 ? "text-destructive" : "text-success")}>
                  {delta > 0 ? "+" : ""}
                  {delta}pt retention
                </span>
                <span>{problem.evidence.comments} comments</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
