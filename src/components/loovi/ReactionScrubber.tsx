/**
 * ReactionScrubber — dual-trace timeline (retention + sentiment) with
 * stage markers and a draggable playhead. Click anywhere on the track
 * to seek; drag the playhead, or use ←/→ to step a second.
 *
 * See docs/design-strategy.md §3.7.1.
 */
import { useCallback, useMemo, useRef } from "react";
import { cn } from "@/lib/utils";
import { fmtTime, type ReactionMarker, type ReactionSample } from "@/lib/mock/insight";

const MARKER_TONE: Record<ReactionMarker["kind"], string> = {
  drop: "text-destructive",
  spike: "text-primary",
  confusion: "text-warning",
  delight: "text-success",
};

interface ReactionScrubberProps {
  samples: ReactionSample[];
  markers: ReactionMarker[];
  durationSec: number;
  currentT: number;
  onSeek: (t: number) => void;
  className?: string;
}

export function ReactionScrubber({
  samples,
  markers,
  durationSec,
  currentT,
  onSeek,
  className,
}: ReactionScrubberProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const W = 1000;
  const H = 120;
  const PAD = 4;

  const { retentionPath, sentimentPath } = useMemo(() => {
    const xFor = (t: number) => (t / durationSec) * W;
    const yRet = (v: number) => H - PAD - v * (H - PAD * 2);
    // sentiment is -1..1 → center band
    const ySen = (v: number) => H / 2 - v * ((H - PAD * 2) / 2);

    const r = samples
      .map((s, i) => `${i === 0 ? "M" : "L"}${xFor(s.t).toFixed(1)} ${yRet(s.retention).toFixed(1)}`)
      .join(" ");
    const sPath = samples
      .map((s, i) => `${i === 0 ? "M" : "L"}${xFor(s.t).toFixed(1)} ${ySen(s.sentiment).toFixed(1)}`)
      .join(" ");
    return { retentionPath: r, sentimentPath: sPath };
  }, [samples, durationSec]);

  const seekFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      onSeek(Math.round(ratio * durationSec));
    },
    [durationSec, onSeek],
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      seekFromClientX(e.clientX);
    },
    [seekFromClientX],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.buttons !== 1) return;
      seekFromClientX(e.clientX);
    },
    [seekFromClientX],
  );

  const handleKey = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onSeek(Math.max(0, currentT - 1));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onSeek(Math.min(durationSec, currentT + 1));
      }
    },
    [currentT, durationSec, onSeek],
  );

  const playheadPct = (currentT / durationSec) * 100;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Reaction trace · {samples.length} samples
        </span>
        <span className="font-mono text-[12px] text-foreground tabular-nums">
          {fmtTime(currentT)} <span className="text-subtle-foreground">/ {fmtTime(durationSec)}</span>
        </span>
      </div>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Reaction timeline"
        aria-valuemin={0}
        aria-valuemax={durationSec}
        aria-valuenow={currentT}
        aria-valuetext={fmtTime(currentT)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKey}
        className={cn(
          "loovi-elevation relative h-[120px] w-full cursor-ew-resize select-none overflow-hidden rounded-lg border border-border bg-surface",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        )}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* sentiment center line */}
          <line
            x1={0}
            x2={W}
            y1={H / 2}
            y2={H / 2}
            stroke="currentColor"
            strokeOpacity={0.08}
            strokeDasharray="3 4"
            className="text-foreground"
          />
          {/* retention area fill */}
          <path
            d={`${retentionPath} L ${W} ${H} L 0 ${H} Z`}
            className="fill-primary"
            fillOpacity={0.08}
          />
          {/* retention stroke */}
          <path
            d={retentionPath}
            className="stroke-primary"
            strokeWidth={1.5}
            fill="none"
          />
          {/* sentiment trace — accent */}
          <path
            d={sentimentPath}
            className="stroke-accent"
            strokeWidth={1.25}
            fill="none"
            strokeOpacity={0.85}
          />
        </svg>

        {/* Markers */}
        {markers.map((m) => {
          const left = `${(m.t / durationSec) * 100}%`;
          return (
            <button
              key={`${m.kind}-${m.t}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSeek(m.t);
              }}
              title={`${m.label} · ${fmtTime(m.t)}`}
              className={cn(
                "absolute top-1.5 z-10 -translate-x-1/2 rounded-full bg-background/70 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] backdrop-blur-sm transition-transform hover:scale-105",
                "border border-border",
                MARKER_TONE[m.kind],
              )}
              style={{ left }}
            >
              {m.kind}
            </button>
          );
        })}

        {/* Playhead */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-20 w-px bg-foreground"
          style={{ left: `${playheadPct}%` }}
        >
          <div className="absolute -left-[5px] -top-[5px] h-[11px] w-[11px] rounded-full border-2 border-background bg-foreground" />
        </div>

        {/* Legend */}
        <div className="absolute bottom-1.5 left-2 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.1em] text-subtle-foreground">
          <span className="inline-flex items-center gap-1">
            <span className="h-[2px] w-3 bg-primary" /> Retention
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-[2px] w-3 bg-accent" /> Sentiment
          </span>
        </div>
      </div>
    </div>
  );
}