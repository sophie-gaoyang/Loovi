/**
 * ResultVerdict — Score beat of Results (quantitative).
 * One primary metric, plain-English outcome, soft window context.
 */
import { cn } from "@/lib/utils";
import {
  VERDICT_LABEL,
  type PerformanceMetric,
  type VerdictKind,
} from "@/lib/mock/analytics";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

interface ResultVerdictProps {
  kind: VerdictKind;
  headline: string;
  summary: string;
  windowLabel: string;
  assumption: string;
  primary: PerformanceMetric;
}

export function ResultVerdict({
  kind,
  headline,
  summary,
  windowLabel,
  assumption,
  primary,
}: ResultVerdictProps) {
  const tone =
    kind === "won"
      ? "border-success/40 bg-success/10 text-success"
      : kind === "mixed"
        ? "border-warning/40 bg-warning/10 text-warning"
        : "border-destructive/40 bg-destructive/10 text-destructive";

  const DeltaIcon =
    primary.deltaVsBaseline > 0
      ? ArrowUpRight
      : primary.deltaVsBaseline < 0
        ? ArrowDownRight
        : Minus;

  return (
    <header className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Results
        </span>
        <span
          className={cn(
            "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]",
            tone,
          )}
        >
          {VERDICT_LABEL[kind]}
        </span>
        <span className="font-mono text-[10px] text-subtle-foreground">
          {windowLabel} · {assumption}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground">{headline}</h1>
        <p className="max-w-2xl text-[14px] text-muted-foreground">{summary}</p>
      </div>

      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            Primary · {primary.label}
          </span>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-4xl font-medium tracking-tight tabular-nums text-foreground">
              {primary.actual}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 font-mono text-[11px] tabular-nums",
                primary.deltaVsBaseline > 0
                  ? "border-success/30 bg-success/10 text-success"
                  : primary.deltaVsBaseline < 0
                    ? "border-destructive/30 bg-destructive/10 text-destructive"
                    : "border-border bg-surface text-muted-foreground",
              )}
            >
              <DeltaIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
              {primary.deltaVsBaseline > 0 ? "+" : ""}
              {primary.deltaVsBaseline.toFixed(1)}
              {primary.unit} vs baseline
            </span>
          </div>
        </div>
        <dl className="flex gap-6 font-mono text-[11px] tabular-nums text-subtle-foreground">
          <div className="flex flex-col gap-0.5">
            <dt>Baseline</dt>
            <dd className="text-foreground">{primary.baseline}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt>Predicted</dt>
            <dd className="text-foreground">{primary.predicted}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt>vs forecast</dt>
            <dd className="text-foreground">
              {primary.deltaVsPredicted > 0 ? "+" : ""}
              {primary.deltaVsPredicted.toFixed(1)}
              {primary.unit}
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
