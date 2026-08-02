import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { ResultVerdict } from "@/components/loovi/ResultVerdict";
import { VideoPerformancePanel } from "@/components/loovi/VideoPerformancePanel";
import { ResultImpactStrip } from "@/components/loovi/ResultImpactStrip";
import { MetricPriorityList } from "@/components/loovi/MetricPriorityList";
import { NextPlaybook } from "@/components/loovi/NextPlaybook";
import { ABTestPlanCard } from "@/components/loovi/ABTestPlanCard";
import { VariantOutcomeTable } from "@/components/loovi/VariantOutcomeTable";
import { LearningLedger } from "@/components/loovi/LearningLedger";
import { ModelHealthTable } from "@/components/loovi/ModelHealthTable";
import {
  DEMO_IMPACT,
  DEMO_LEARNINGS,
  DEMO_MODEL_HEALTH,
  DEMO_NEXT_PLAYS,
  DEMO_PERFORMANCE,
  DEMO_PRIMARY_METRIC_ID,
  DEMO_VARIANTS,
  DEMO_VERDICT,
  DEMO_VIDEO_PERFORMANCE,
  metricsInReadOrder,
  primaryMetric,
  type NextPlay,
} from "@/lib/mock/analytics";
import { DEMO_AB_RESULT } from "@/lib/mock/packaging";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Loovi · Results" },
      {
        name: "description",
        content:
          "Quantitative results: video performance vs channel, Loovi value-add, funnel metrics, and ranked next moves.",
      },
      { property: "og:title", content: "Loovi · Results" },
    ],
  }),
  component: AnalyticsRoute,
});

function AnalyticsRoute() {
  const navigate = useNavigate();
  const primary = primaryMetric(DEMO_PERFORMANCE, DEMO_PRIMARY_METRIC_ID)!;
  const ordered = metricsInReadOrder(DEMO_PERFORMANCE, DEMO_PRIMARY_METRIC_ID);
  const topPlay = DEMO_NEXT_PLAYS.slice().sort((a, b) => a.priority - b.priority)[0];

  function goPlay(play: NextPlay) {
    if (play.search) {
      navigate({ to: play.to, search: play.search });
    } else {
      navigate({ to: play.to });
    }
  }

  return (
    <AppShell
      nextMove={{
        label: topPlay?.cta ?? "Start next project",
        hint: topPlay?.title ?? "Seeds the next set-up with what this loop proved",
        shortcut: "⌘↵",
        onClick: () => (topPlay ? goPlay(topPlay) : navigate({ to: "/intake" })),
      }}
    >
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 pb-28 pt-8 lg:px-10">
        <ResultVerdict
          kind={DEMO_VERDICT.kind}
          headline={DEMO_VERDICT.headline}
          summary={DEMO_VERDICT.summary}
          windowLabel={DEMO_VERDICT.windowLabel}
          assumption={DEMO_VERDICT.assumption}
          primary={primary}
        />

        <VideoPerformancePanel performance={DEMO_VIDEO_PERFORMANCE} />

        <ResultImpactStrip items={DEMO_IMPACT} footnote={DEMO_VERDICT.assumption} />

        <MetricPriorityList metrics={ordered} primaryId={DEMO_PRIMARY_METRIC_ID} />

        <NextPlaybook plays={DEMO_NEXT_PLAYS} onPrimary={goPlay} />

        <div className="flex flex-col gap-2">
          <Disclosure
            label="Packaging A/B outcome"
            hint="Your pick won · full story"
          >
            <div className="flex flex-col gap-3">
              <p className="text-[13px] text-muted-foreground">
                Planned on Titles &amp; thumbs — here’s how it resolved after publish.
              </p>
              <ABTestPlanCard plan={DEMO_AB_RESULT} />
              <details className="rounded-lg border border-border bg-background/40">
                <summary className="cursor-pointer list-none px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground hover:text-foreground">
                  Impression numbers
                </summary>
                <div className="border-t border-border px-3 py-3">
                  <VariantOutcomeTable
                    variants={DEMO_VARIANTS}
                    decisionRule="Win at +1pp CTR · both CTR and AVD hold · ≥25k impressions"
                  />
                </div>
              </details>
            </div>
          </Disclosure>

          <Disclosure
            label="Save learnings to memory"
            hint={`${DEMO_LEARNINGS.filter((l) => l.status === "REVIEW").length} need review`}
          >
            <LearningLedger entries={DEMO_LEARNINGS} />
          </Disclosure>

          <Disclosure label="How this loop ran" hint="Model health · power users">
            <ModelHealthTable rows={DEMO_MODEL_HEALTH} />
          </Disclosure>
        </div>

        <p className="text-[13px] text-muted-foreground">
          Viewer test finds <span className="text-foreground">where and why</span> people struggle.
          Results shows <span className="text-foreground">how the publish scored</span> — and what
          to compound on the next upload.
        </p>
      </section>
    </AppShell>
  );
}

function Disclosure({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group/row rounded-lg border border-border bg-surface/60">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-hover">
        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 text-subtle-foreground transition-transform group-open/row:rotate-90"
          strokeWidth={2}
        />
        <span className="flex-1 text-[13px] text-foreground">{label}</span>
        <span className="font-mono text-[10px] text-subtle-foreground">{hint}</span>
      </summary>
      <div className="border-t border-border px-4 py-4">{children}</div>
    </details>
  );
}
