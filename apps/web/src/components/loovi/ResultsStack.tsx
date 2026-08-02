/**
 * ResultsStack — annotated Results page order for Quick tour.
 * Matches live section headings so creators recognize the screen.
 */
import { cn } from "@/lib/utils";

const BEATS = [
  {
    label: "Score",
    text: "Did you clear the bar you set? (primary metric vs baseline)",
  },
  {
    label: "How this video performed",
    text: "Channel health — impressions, CTR, retention, watch time vs recent uploads",
  },
  {
    label: "What this loop delivered",
    text: "Packaging test, fixes you shipped, score vs your own baseline",
  },
  {
    label: "Read metrics in this order",
    text: "Primary first, then click → early hold → duration → affinity",
  },
  {
    label: "What to do next",
    text: "Ranked moves so the next video starts ahead — then save learnings",
  },
] as const;

export function ResultsStack({ className }: { className?: string }) {
  return (
    <figure aria-label="How to read Results" className={cn("flex flex-col gap-2", className)}>
      <ol className="flex flex-col gap-1.5">
        {BEATS.map((beat, i) => (
          <li
            key={beat.label}
            className={cn(
              "flex gap-3 rounded-lg border px-3 py-2.5",
              i === 0
                ? "border-primary/40 bg-primary/5"
                : "border-border bg-background/60",
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm font-mono text-[10px]",
                i === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-subtle-foreground ring-1 ring-border",
              )}
            >
              {i + 1}
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[13px] font-medium text-foreground">{beat.label}</span>
              <span className="text-[12px] leading-snug text-muted-foreground">{beat.text}</span>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="text-[12px] text-muted-foreground">
        Same order on the Results page — scan top to bottom, then take the top next move.
      </figcaption>
    </figure>
  );
}
