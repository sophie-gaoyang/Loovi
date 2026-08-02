/**
 * VideoPerformancePanel — general channel/video health on Results.
 *
 * Separate from Loovi “value add”: this answers “how did the upload do?”
 * with reach, watch time, subs, and plain-English findings vs the channel.
 * Studio-shaped metric chips keep the scan pattern creators know from YT Analytics.
 */
import { StudioMetricChips } from "@/components/loovi/StudioMetricChips";
import { RetentionSpark } from "@/components/loovi/RetentionSpark";
import { cn } from "@/lib/utils";
import type { VideoPerformance } from "@/lib/mock/analytics";

interface VideoPerformancePanelProps {
  performance: VideoPerformance;
}

const FINDING_TONE: Record<
  VideoPerformance["findings"][number]["kind"],
  { label: string; className: string }
> = {
  strength: {
    label: "Working",
    className: "text-success border-success/30 bg-success/10",
  },
  soft: {
    label: "Opportunity",
    className: "text-warning border-warning/30 bg-warning/10",
  },
  context: {
    label: "Context",
    className: "text-muted-foreground border-border bg-background",
  },
};

export function VideoPerformancePanel({ performance }: VideoPerformancePanelProps) {
  const chips = performance.stats.map((stat) => ({
    label: stat.label,
    value: stat.value,
    delta: stat.vsChannel,
    tone: stat.tone,
  }));

  return (
    <section className="flex flex-col gap-4" aria-labelledby="perf-heading">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="perf-heading"
            className="text-[15px] font-semibold tracking-tight text-foreground"
          >
            How this video performed
          </h2>
          <span className="font-mono text-[10px] text-subtle-foreground">
            {performance.windowLabel} · {performance.rankAmongRecent}
          </span>
        </div>
        <p className="text-[13px] text-muted-foreground">
          How{" "}
          <span className="text-foreground">{performance.title}</span> is doing on this channel —
          impressions, CTR-adjacent reach, watch, and audience vs your usual science shorts. Use
          this to judge the upload; the loop payoff is next.
        </p>
      </div>

      <StudioMetricChips
        metrics={chips}
        caption="Same scan pattern as YouTube Analytics · Loovi colors"
      />

      <RetentionSpark
        drop={{ at: 0.24, label: "Drop · jargon at 0:14" }}
        caption="Audience retention — as in YouTube Studio"
      />

      <ul className="flex flex-col gap-2">
        {performance.findings.map((finding) => {
          const meta = FINDING_TONE[finding.kind];
          return (
            <li
              key={finding.text}
              className="flex gap-3 rounded-lg border border-border/80 bg-surface/40 px-3 py-2.5"
            >
              <span
                className={cn(
                  "mt-0.5 h-fit shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
                  meta.className,
                )}
              >
                {meta.label}
              </span>
              <p className="text-[13px] leading-snug text-muted-foreground">{finding.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
