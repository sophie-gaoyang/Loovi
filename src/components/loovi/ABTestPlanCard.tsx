/**
 * ABTestPlanCard — the experiment design + plain-English decision rule.
 * The decision rule is sacred — humans must understand exactly when each
 * variant wins. No statistical jargon hidden behind a tooltip.
 */
import { Scale } from "lucide-react";
import type { ABTestPlan } from "@/lib/mock/packaging";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </span>
      <span className="text-[13px] text-foreground">{value}</span>
    </div>
  );
}

export function ABTestPlanCard({ plan }: { plan: ABTestPlan }) {
  return (
    <article className="loovi-elevation overflow-hidden rounded-xl border border-border bg-surface">
      <header className="flex items-center justify-between border-b border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <Scale className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            A/B test plan
          </span>
        </div>
        <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
          {plan.durationHours}h · {plan.minImpressions.toLocaleString()} impressions min
        </span>
      </header>
      <div className="grid gap-4 px-5 py-4 sm:grid-cols-2">
        <Field label="Variant A" value={plan.variantA} />
        <Field label="Variant B" value={plan.variantB} />
        <Field label="Metric" value={plan.metric} />
        <Field label="Hypothesis" value={plan.hypothesis} />
      </div>
      <div className="border-t border-border bg-accent/5 px-5 py-4">
        <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
          Decision rule
        </span>
        <p className="text-[13px] leading-relaxed text-foreground">
          {plan.decisionRule}
        </p>
      </div>
    </article>
  );
}
