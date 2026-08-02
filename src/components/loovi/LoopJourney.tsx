/**
 * LoopJourney — closed-loop map for Quick tour.
 * Five jobs + memory write-back — why Loovi isn’t a one-click generator.
 */
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NODES = [
  { label: "Set up", job: "Bet + Look + Shape" },
  { label: "Make video", job: "Brief → scenes → cut" },
  { label: "Titles & thumbs", job: "Package for the click" },
  { label: "Viewer test", job: "Find where people struggle" },
  { label: "Results", job: "Score + next move" },
  { label: "Memory", job: "Compound into next video" },
] as const;

export function LoopJourney({ className }: { className?: string }) {
  return (
    <figure aria-label="Loovi closed loop" className={cn("flex flex-col gap-3", className)}>
      <ol className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch">
        {NODES.map((node, i) => (
          <li key={node.label} className="flex min-w-0 flex-1 items-center gap-2">
            <div
              className={cn(
                "flex min-w-0 flex-1 flex-col gap-0.5 rounded-xl border px-3 py-2.5",
                i === 0 || i === NODES.length - 1
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-background/70",
              )}
            >
              <span className="text-[13px] font-medium text-foreground">{node.label}</span>
              <span className="text-[11px] leading-snug text-muted-foreground">{node.job}</span>
            </div>
            {i < NODES.length - 1 && (
              <ArrowRight
                className="hidden h-3.5 w-3.5 shrink-0 text-subtle-foreground sm:block"
                strokeWidth={1.75}
                aria-hidden
              />
            )}
          </li>
        ))}
      </ol>
      <figcaption className="text-[12px] text-muted-foreground">
        Each video is an experiment: set a bet, make the cut, package, learn from viewers, score it,
        remember — then start ahead on the next one.
      </figcaption>
    </figure>
  );
}
