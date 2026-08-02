import { Check, Sparkles } from "lucide-react";
import {
  GENERATION_ROUTES,
  formatUsd,
  type GenerationKind,
  type GenerationTierId,
} from "@/lib/model-routing";
import { cn } from "@/lib/utils";

interface GenerationStrategyPickerProps {
  kind: GenerationKind;
  value: GenerationTierId;
  onChange: (tier: GenerationTierId) => void;
  durationSec?: number;
  compact?: boolean;
  className?: string;
}

export function GenerationStrategyPicker({
  kind,
  value,
  onChange,
  durationSec,
  compact = false,
  className,
}: GenerationStrategyPickerProps) {
  return (
    <div
      role="radiogroup"
      aria-label={`${kind} generation strategy`}
      className={cn(
        compact ? "grid gap-1.5 sm:grid-cols-3" : "grid gap-2 md:grid-cols-3",
        className,
      )}
    >
      {GENERATION_ROUTES[kind].map((route) => {
        const active = route.tier === value;
        const cost =
          durationSec == null
            ? `${formatUsd(route.pricePerSecondUsd)}/sec`
            : `~${formatUsd(route.pricePerSecondUsd * durationSec)}`;
        return (
          <button
            key={route.tier}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(route.tier)}
            className={cn(
              "relative flex min-w-0 flex-col items-start rounded-lg border text-left transition-colors",
              compact ? "gap-1 px-3 py-2.5" : "gap-2 p-4",
              active
                ? "border-primary/60 bg-primary/10"
                : "border-border bg-background hover:border-border-strong hover:bg-surface-hover",
            )}
          >
            <span className="flex w-full items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[13px] font-medium text-foreground">
                {route.recommended && <Sparkles className="h-3 w-3 text-primary" strokeWidth={2} />}
                {route.label}
              </span>
              {active && <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.5} />}
            </span>
            <span className="text-[11px] text-muted-foreground">{route.promise}</span>
            {!compact && (
              <span className="text-[12px] leading-relaxed text-muted-foreground">
                {route.bestFor}
              </span>
            )}
            <span className="mt-auto flex w-full items-center justify-between gap-2 font-mono text-[10px] text-subtle-foreground">
              <span className="truncate">
                {"provider" in route ? `${route.provider} · ${route.model}` : route.model}
              </span>
              <span className="shrink-0 tabular-nums text-foreground">{cost}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
