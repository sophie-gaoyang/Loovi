import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";
import { PerformanceMetricCard } from "@/components/loovi/PerformanceMetricCard";
import { VariantOutcomeTable } from "@/components/loovi/VariantOutcomeTable";
import { LearningLedger } from "@/components/loovi/LearningLedger";
import { ModelHealthTable } from "@/components/loovi/ModelHealthTable";
import {
  DEMO_PERFORMANCE,
  DEMO_VARIANTS,
  DEMO_LEARNINGS,
  DEMO_MODEL_HEALTH,
} from "@/lib/mock/analytics";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Loovi · Analytics" },
      {
        name: "description",
        content:
          "Performance metrics, variant comparison, learning updates, and model health.",
      },
      { property: "og:title", content: "Loovi · Analytics" },
    ],
  }),
  component: AnalyticsRoute,
});

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle-foreground">
        {eyebrow}
      </span>
      <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
      <p className="max-w-2xl text-[13px] text-muted-foreground">{description}</p>
    </div>
  );
}

function AnalyticsRoute() {
  // §17.5 — first 48h predicts long-term outcome; default the time window to it.
  // §17.2 — chip rail mirrors Studio's date-range chips.
  const WINDOWS = ["First 48h", "7d", "28d", "90d", "Lifetime"] as const;
  const [activeWindow, setActiveWindow] = useState<(typeof WINDOWS)[number]>("First 48h");

  return (
    <AppShell
      nextMove={{
        label: "Apply learnings to next project",
        hint: "Seeds the next intake with approved learnings",
        shortcut: "⌘↵",
      }}
    >
      <StageScaffold
        stageId="learning-update"
        title="Close the loop"
        description="What this experiment proved, what it taught, and how the system updates itself before the next one starts."
        status="REVIEW"
      >
        <div className="flex flex-col gap-10">
          {/* Time-window chip rail — §17.2 / §17.5 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Window
            </span>
            {WINDOWS.map((w) => {
              const active = w === activeWindow;
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => setActiveWindow(w)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] tabular-nums transition-colors",
                    active
                      ? "border-primary/50 bg-primary/10 text-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground",
                  )}
                >
                  {w === "First 48h" && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-sm bg-success" />
                  )}
                  {w}
                </button>
              );
            })}
            <span className="ml-1 font-mono text-[10px] text-subtle-foreground">
              · first-48h is the leading indicator
            </span>
          </div>

          {/* Performance */}
          <section className="flex flex-col gap-4">
            <SectionHeader
              eyebrow="Performance · vs. predicted vs. baseline"
              title="What actually happened"
              description="Each card compares the channel baseline, the system's prediction at packaging time, and the actual measured outcome. The predicted-vs-actual delta is what calibrates future predictions."
            />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {DEMO_PERFORMANCE.map((m) => (
                <PerformanceMetricCard key={m.label} metric={m} />
              ))}
            </div>
          </section>

          {/* Variant comparison */}
          <section className="flex flex-col gap-4">
            <SectionHeader
              eyebrow="A/B variants"
              title="Which packaging won, and why"
              description="Resolved by the decision rule set at packaging time — not by raw CTR. The decision note explains the call in plain English."
            />
            <VariantOutcomeTable
              variants={DEMO_VARIANTS}
              decisionRule="Win at +1pp CTR · 95% conf · ≥10h"
            />
          </section>

          {/* Learning ledger */}
          <section className="flex flex-col gap-4">
            <SectionHeader
              eyebrow="Channel memory · update"
              title="What the system learned this loop"
              description="Typed memory updates with provenance, confidence, and decay. Approved entries flow into the next intake; rules in review wait for you."
            />
            <LearningLedger entries={DEMO_LEARNINGS} />
          </section>

          {/* Model health */}
          <section className="flex flex-col gap-4">
            <SectionHeader
              eyebrow="Model health"
              title="How the loop ran under the hood"
              description="Per-stage eval scores, latency, and cost. Use this to decide which model slot to swap before the next experiment."
            />
            <ModelHealthTable rows={DEMO_MODEL_HEALTH} />
          </section>
        </div>
      </StageScaffold>
    </AppShell>
  );
}
