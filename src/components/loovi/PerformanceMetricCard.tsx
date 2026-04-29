/**
 * PerformanceMetricCard — Phase 6.
 *
 * Shows baseline → predicted → actual for a single metric, with delta chips
 * for both comparisons. Emphasizes the predicted-vs-actual delta because it
 * is what calibrates the system's models.
 */
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PerformanceMetric } from "@/lib/mock/analytics";

interface Props {
  metric: PerformanceMetric;
}

function DeltaChip({ value, unit, muted = false }: { value: number; unit: string; muted?: boolean }) {
  const sign = value > 0 ? "pos" : value < 0 ? "neg" : "zero";
  const Icon = sign === "pos" ? ArrowUpRight : sign === "neg" ? ArrowDownRight : Minus;
  const tone =
    sign === "pos"
      ? "text-success border-success/30 bg-success/10"
      : sign === "neg"
        ? "text-destructive border-destructive/30 bg-destructive/10"
        : "text-muted-foreground border-border bg-surface";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 font-mono text-[10px] tabular-nums",
        tone,
        muted && "opacity-80",
      )}
    >
      <Icon className="h-3 w-3" strokeWidth={1.75} />
      {value > 0 ? "+" : ""}
      {value.toFixed(1)}
      {unit}
    </span>
  );
}

export function PerformanceMetricCard({ metric }: Props) {
  return (
    <div className="loovi-elevation flex flex-col gap-4 rounded-xl border border-border bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          {metric.label}
        </span>
        <DeltaChip value={metric.deltaVsBaseline} unit={metric.unit} />
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="font-mono text-3xl font-medium tracking-tight tabular-nums text-foreground">
            {metric.actual}
          </div>
          <div className="mt-1 font-mono text-[11px] text-subtle-foreground">
            actual
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono text-[11px] text-muted-foreground tabular-nums">
            predicted {metric.predicted}
          </div>
          <div className="mt-1 flex justify-end">
            <DeltaChip value={metric.deltaVsPredicted} unit={metric.unit} muted />
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-3 font-mono text-[11px] text-subtle-foreground tabular-nums">
        baseline {metric.baseline}
      </div>
    </div>
  );
}
