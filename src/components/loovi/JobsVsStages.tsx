/**
 * JobsVsStages — explains 5 sidebar jobs vs 9 LoopRail stages.
 */
import { cn } from "@/lib/utils";

const JOBS = [
  { job: "Set up", stages: "Intake · Diagnosis" },
  { job: "Make video", stages: "Brief · Scenes · Assets · Final cut" },
  { job: "Titles & thumbs", stages: "Packaging" },
  { job: "Viewer test", stages: "Reaction lab" },
  { job: "Results", stages: "Learning update" },
] as const;

export function JobsVsStages({ className }: { className?: string }) {
  return (
    <figure
      aria-label="Five jobs versus nine stages"
      className={cn("flex flex-col gap-2", className)}
    >
      <p className="text-[13px] text-muted-foreground">
        <span className="font-medium text-foreground">Sidebar = 5 jobs</span> you work in.{" "}
        <span className="font-medium text-foreground">Top rail = 9 stages</span> for fine status
        inside those jobs.
      </p>
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-background/60">
        {JOBS.map((row) => (
          <li
            key={row.job}
            className="grid grid-cols-1 gap-0.5 px-3 py-2.5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-3"
          >
            <span className="text-[13px] font-medium text-foreground">{row.job}</span>
            <span className="font-mono text-[11px] text-muted-foreground">{row.stages}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
