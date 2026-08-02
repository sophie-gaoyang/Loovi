/**
 * TitleVariantCard — one title candidate with predicted vs baseline CTR bar.
 * See docs/design-strategy.md §3.5.
 */
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TitleVariant } from "@/lib/mock/packaging";

interface Props {
  variant: TitleVariant;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function TitleVariantCard({ variant, selected, onSelect }: Props) {
  const lift = variant.predictedCtr - variant.baselineCtr;
  const liftPt = (lift * 100).toFixed(1);
  // Bar scales: max ~12% for visual headroom
  const SCALE = 0.12;
  const predictedPct = Math.min((variant.predictedCtr / SCALE) * 100, 100);
  const baselinePct = Math.min((variant.baselineCtr / SCALE) * 100, 100);
  return (
    <article
      onClick={() => onSelect(variant.id)}
      className={cn(
        "loovi-elevation group flex cursor-pointer flex-col gap-3 rounded-xl border bg-surface p-4 transition-all",
        selected
          ? "border-primary/60 ring-1 ring-primary/30"
          : "border-border hover:border-border-strong hover:bg-surface-hover",
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <p className="flex-1 text-[14px] font-medium leading-snug text-foreground">
          {variant.text}
        </p>
        <button
          type="button"
          onClick={() => onSelect(variant.id)}
          aria-pressed={selected}
          className={cn(
            "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
            selected
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background text-transparent group-hover:text-subtle-foreground",
          )}
        >
          <Check className="h-3 w-3" strokeWidth={2.5} />
        </button>
      </header>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
          <span>Predicted CTR</span>
          <span className="tabular-nums text-foreground">
            {(variant.predictedCtr * 100).toFixed(1)}%
            <span className={cn("ml-1.5", lift >= 0 ? "text-success" : "text-destructive")}>
              {lift >= 0 ? "+" : ""}
              {liftPt}pt
            </span>
          </span>
        </div>
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-background">
          {/* baseline marker */}
          <span
            aria-hidden
            className="absolute top-0 h-full w-px bg-border-strong"
            style={{ left: `${baselinePct}%` }}
            title="Baseline"
          />
          <span
            aria-hidden
            className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-primary to-primary-glow"
            style={{ width: `${predictedPct}%` }}
          />
        </div>
        <div className="flex justify-between font-mono text-[9px] text-subtle-foreground">
          <span>0%</span>
          <span style={{ marginLeft: `calc(${baselinePct}% - 1.5rem)` }}>
            baseline {(variant.baselineCtr * 100).toFixed(1)}%
          </span>
          <span>{(SCALE * 100).toFixed(0)}%</span>
        </div>
      </div>

      <p className="flex gap-1.5 text-[12px] text-muted-foreground">
        <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-primary" strokeWidth={1.75} />
        {variant.reasoning}
      </p>
    </article>
  );
}
