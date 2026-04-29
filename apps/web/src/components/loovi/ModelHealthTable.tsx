/**
 * ModelHealthTable — Phase 6.
 *
 * Per-stage view of the model gateway: which model ran, how it scored,
 * latency, cost, and how many runs. Surfaces operational evidence so
 * the user can decide whether to swap a model in the next loop.
 */
import { cn } from "@/lib/utils";
import type { ModelHealthRow } from "@/lib/mock/analytics";

interface Props {
  rows: ModelHealthRow[];
}

function fmtMs(ms: number) {
  if (ms >= 1000) return `${(ms / 1000).toFixed(1)}s`;
  return `${ms}ms`;
}
function fmtUsd(v: number) {
  return `$${v.toFixed(2)}`;
}
function scoreTone(s: number) {
  if (s >= 0.9) return "text-success";
  if (s >= 0.8) return "text-foreground";
  if (s >= 0.7) return "text-warning";
  return "text-destructive";
}

export function ModelHealthTable({ rows }: Props) {
  const totalCost = rows.reduce((acc, r) => acc + r.costUsd * r.runs, 0);

  return (
    <div className="loovi-elevation overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            Model health · this project
          </span>
          <span className="text-[13px] text-muted-foreground">
            From <code className="font-mono text-[12px]">packages/eval-harness</code>
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          total {fmtUsd(totalCost)}
        </span>
      </div>

      <div className="hidden grid-cols-12 gap-3 border-b border-border px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground sm:grid">
        <div className="col-span-3">Stage</div>
        <div className="col-span-4">Model</div>
        <div className="col-span-1 text-right">Eval</div>
        <div className="col-span-2 text-right">Latency</div>
        <div className="col-span-1 text-right">Runs</div>
        <div className="col-span-1 text-right">Cost</div>
      </div>

      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div
            key={r.stage + r.model}
            className="grid grid-cols-12 items-center gap-3 px-5 py-3 text-[13px]"
          >
            <div className="col-span-12 sm:col-span-3 text-foreground">{r.stage}</div>
            <div className="col-span-12 sm:col-span-4 font-mono text-[12px] text-muted-foreground">
              {r.model}
            </div>
            <div className={cn("col-span-3 sm:col-span-1 sm:text-right font-mono tabular-nums", scoreTone(r.evalScore))}>
              {r.evalScore.toFixed(2)}
            </div>
            <div className="col-span-3 sm:col-span-2 sm:text-right font-mono tabular-nums text-muted-foreground">
              {fmtMs(r.latencyMs)}
            </div>
            <div className="col-span-3 sm:col-span-1 sm:text-right font-mono tabular-nums text-muted-foreground">
              {r.runs}
            </div>
            <div className="col-span-3 sm:col-span-1 sm:text-right font-mono tabular-nums text-foreground">
              {fmtUsd(r.costUsd * r.runs)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
