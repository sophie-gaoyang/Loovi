/**
 * ViewerTestFlow — Capture → Interview → Fixes for Quick tour.
 * Shows gates and the sample-session shortcut.
 */
import { ArrowDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    n: 1,
    label: "Capture",
    text: "Watch reactions live — or load the sample session",
  },
  {
    n: 2,
    label: "Interview",
    text: "Approve follow-ups drafted from drops & confusion",
  },
  {
    n: 3,
    label: "Fixes",
    text: "Triage problems; approve scene edits worth shipping",
  },
] as const;

export function ViewerTestFlow({ className }: { className?: string }) {
  return (
    <figure aria-label="Viewer test flow" className={cn("flex flex-col gap-3", className)}>
      <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {STEPS.map((step, i) => (
          <li key={step.label} className="flex min-w-0 flex-1 flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 flex-col gap-1 rounded-xl border border-border bg-background/70 px-3 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-primary font-mono text-[10px] text-primary-foreground">
                  {step.n}
                </span>
                <span className="text-[13px] font-medium text-foreground">{step.label}</span>
              </div>
              <p className="text-[12px] leading-snug text-muted-foreground">{step.text}</p>
            </div>
            {i < STEPS.length - 1 && (
              <>
                <ArrowRight
                  className="mx-auto hidden h-3.5 w-3.5 shrink-0 text-subtle-foreground sm:block"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <ArrowDown
                  className="mx-auto h-3.5 w-3.5 shrink-0 text-subtle-foreground sm:hidden"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </>
            )}
          </li>
        ))}
      </ol>
      <p className="rounded-lg border border-border/80 bg-surface/50 px-3 py-2 text-[12px] text-muted-foreground">
        Interview and Fixes stay locked until capture is done. On the tour, use{" "}
        <span className="font-medium text-foreground">Load the sample session</span> to skip the
        wait.
      </p>
    </figure>
  );
}
