/**
 * MetricPriorityList — read metrics in funnel order.
 * Primary first; others as supporting with “if weak → go here.”
 */
import { ArrowDownRight, ArrowUpRight, ChevronRight, Minus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { PerformanceMetric } from "@/lib/mock/analytics";

interface MetricPriorityListProps {
  metrics: PerformanceMetric[];
  primaryId: string;
}

export function MetricPriorityList({ metrics, primaryId }: MetricPriorityListProps) {
  return (
    <section className="flex flex-col gap-3" aria-labelledby="metrics-heading">
      <div className="flex flex-col gap-1">
        <h2
          id="metrics-heading"
          className="text-[15px] font-semibold tracking-tight text-foreground"
        >
          Read metrics in this order
        </h2>
        <p className="text-[13px] text-muted-foreground">
          Your primary first, then click → early hold → duration → affinity. Soft on a row? That’s
          your next lever — open it and improve.
        </p>
      </div>

      <ol className="loovi-elevation divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
        {metrics.map((m, i) => {
          const isPrimary = m.id === primaryId;
          const DeltaIcon =
            m.deltaVsBaseline > 0
              ? ArrowUpRight
              : m.deltaVsBaseline < 0
                ? ArrowDownRight
                : Minus;
          const deltaTone =
            m.deltaVsBaseline > 0
              ? "text-success"
              : m.deltaVsBaseline < 0
                ? "text-destructive"
                : "text-muted-foreground";

          return (
            <li
              key={m.id}
              className={cn(
                "flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-4",
                isPrimary && "bg-primary/5",
              )}
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm font-mono text-[10px]",
                    isPrimary
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface text-subtle-foreground ring-1 ring-border",
                  )}
                >
                  {i + 1}
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[14px] font-medium text-foreground">{m.label}</span>
                    {isPrimary && (
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-primary">
                        Primary
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-muted-foreground">
                    Baseline {m.baseline} · predicted {m.predicted}
                    <span className="text-subtle-foreground">
                      {" "}
                      · forecast {m.deltaVsPredicted > 0 ? "+" : ""}
                      {m.deltaVsPredicted.toFixed(1)}
                      {m.unit}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pl-8 sm:pl-0">
                <div className="text-right">
                  <div className="font-mono text-[18px] font-medium tabular-nums text-foreground">
                    {m.actual}
                  </div>
                  <div
                    className={cn(
                      "inline-flex items-center gap-0.5 font-mono text-[10px] tabular-nums",
                      deltaTone,
                    )}
                  >
                    <DeltaIcon className="h-3 w-3" strokeWidth={1.75} />
                    {m.deltaVsBaseline > 0 ? "+" : ""}
                    {m.deltaVsBaseline.toFixed(1)}
                    {m.unit}
                  </div>
                </div>
                <Link
                  to={m.fixTo}
                  {...(m.fixTo === "/workspace" ? { search: { stage: "scene-graph" } } : {})}
                  className="hidden max-w-[11rem] items-center gap-1 text-right text-[11px] text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
                >
                  <span className="leading-snug">{m.ifWeak}</span>
                  <ChevronRight className="h-3 w-3 shrink-0" strokeWidth={2} />
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
