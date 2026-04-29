/**
 * VariantOutcomeTable — Phase 6.
 *
 * A/B variant comparison resolved by an explicit decision rule. The winning
 * row glows; the decision note tells you *why* in plain English.
 */
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VariantOutcome } from "@/lib/mock/analytics";

interface Props {
  variants: VariantOutcome[];
  decisionRule: string;
}

function fmtPct(v: number) {
  return `${(v * 100).toFixed(1)}%`;
}
function fmtImpressions(v: number) {
  return v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v.toString();
}

export function VariantOutcomeTable({ variants, decisionRule }: Props) {
  return (
    <div className="loovi-elevation overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            {/* §17.7 — live data marker: 2px filled success dot, never a pulsing red. */}
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-sm bg-success" />
            A/B outcome · live
          </span>
          <span className="text-[13px] text-muted-foreground">
            Resolved by decision rule
          </span>
        </div>
        <span className="rounded-md border border-accent/30 bg-accent/10 px-2 py-1 font-mono text-[10px] tracking-tight text-accent-foreground">
          {decisionRule}
        </span>
      </div>

      <div className="divide-y divide-border">
        {variants.map((v) => (
          <div
            key={v.id}
            className={cn(
              "grid grid-cols-12 items-center gap-3 px-5 py-4 text-[13px]",
              v.winner && "bg-primary/[0.04]",
            )}
          >
            <div className="col-span-12 flex items-center gap-2 sm:col-span-6">
              {v.winner ? (
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Trophy className="h-3 w-3" strokeWidth={2} />
                </span>
              ) : (
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border text-subtle-foreground font-mono text-[10px]">
                  —
                </span>
              )}
              <div className="min-w-0">
                <div className="truncate text-foreground">{v.label}</div>
                <div className="mt-0.5 text-[11px] text-subtle-foreground">{v.decisionNote}</div>
              </div>
            </div>

            <div className="col-span-4 sm:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">CTR</div>
              <div className="font-mono tabular-nums text-foreground">{fmtPct(v.ctr)}</div>
            </div>
            <div className="col-span-4 sm:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">30s ret</div>
              <div className="font-mono tabular-nums text-foreground">{fmtPct(v.retention30s)}</div>
            </div>
            <div className="col-span-4 sm:col-span-2 text-right">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">Impr.</div>
              <div className="font-mono tabular-nums text-muted-foreground">{fmtImpressions(v.impressions)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
