/**
 * RetentionSpark — Studio-adjacent audience retention micro-chart.
 * One drop marker; Loovi teal; transform/opacity only for motion elsewhere.
 */
import { cn } from "@/lib/utils";

export interface RetentionDrop {
  /** 0–1 along the timeline */
  at: number;
  label: string;
}

interface RetentionSparkProps {
  className?: string;
  /** Relative retention 0–1 samples left→right */
  series?: number[];
  drop?: RetentionDrop;
  durationLabel?: string;
  caption?: string;
}

const DEFAULT_SERIES = [
  1, 0.94, 0.88, 0.82, 0.71, 0.68, 0.66, 0.64, 0.62, 0.6, 0.58, 0.55, 0.53, 0.51, 0.49,
];

export function RetentionSpark({
  className,
  series = DEFAULT_SERIES,
  drop = { at: 0.22, label: "Drop · jargon beat" },
  durationLabel = "0:00 → 0:58",
  caption = "Audience retention — as in YouTube Studio",
}: RetentionSparkProps) {
  const w = 320;
  const h = 88;
  const padY = 8;
  const pts = series.map((v, i) => {
    const x = (i / Math.max(1, series.length - 1)) * w;
    const y = padY + (1 - v) * (h - padY * 2);
    return { x, y, v };
  });
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;
  const dropX = drop.at * w;
  const dropIdx = Math.round(drop.at * (series.length - 1));
  const dropY = pts[dropIdx]?.y ?? h / 2;

  return (
    <figure
      aria-label="Audience retention"
      className={cn("flex flex-col gap-2 rounded-xl border border-border bg-surface/60 p-4", className)}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="text-[13px] font-medium text-foreground">
          Retention while they watch
        </figcaption>
        <span className="font-mono text-[10px] text-subtle-foreground">{durationLabel}</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full" role="img" aria-hidden>
        <path d={area} className="fill-primary/10" />
        <path d={line} fill="none" className="stroke-primary" strokeWidth="2" strokeLinecap="round" />
        <line
          x1={dropX}
          y1={padY}
          x2={dropX}
          y2={h - padY}
          className="stroke-warning/70"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx={dropX} cy={dropY} r="3.5" className="fill-warning" />
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md border border-warning/30 bg-warning/10 px-2 py-0.5 font-mono text-[10px] text-warning">
          {drop.label}
        </span>
        <span className="font-mono text-[10px] text-subtle-foreground">{caption}</span>
      </div>
    </figure>
  );
}
