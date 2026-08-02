/**
 * StudioMetricChips — YouTube Studio–familiar metric scan pattern.
 * Loovi materials (teal accent, Daylight surfaces) — not YT red.
 */
import { cn } from "@/lib/utils";

export interface StudioMetric {
  label: string;
  value: string;
  delta: string;
  tone?: "up" | "flat" | "down";
}

export function StudioMetricChips({
  metrics,
  className,
  caption,
}: {
  metrics: StudioMetric[];
  className?: string;
  /** Optional Studio adjacency caption — use once per surface max */
  caption?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {metrics.map((m) => (
          <li
            key={m.label}
            className="flex flex-col gap-0.5 border-l-2 border-primary/45 bg-surface/70 py-2.5 pl-3 pr-2"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
              {m.label}
            </span>
            <span className="text-[20px] font-semibold tabular-nums tracking-tight text-foreground">
              {m.value}
            </span>
            <span
              className={cn(
                "text-[11px]",
                m.tone === "up" && "text-success",
                m.tone === "down" && "text-destructive",
                (!m.tone || m.tone === "flat") && "text-muted-foreground",
              )}
            >
              {m.delta}
            </span>
          </li>
        ))}
      </ul>
      {caption ? (
        <p className="font-mono text-[10px] text-subtle-foreground">{caption}</p>
      ) : null}
    </div>
  );
}
