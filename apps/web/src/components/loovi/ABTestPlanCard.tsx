/**
 * ABTestPlanCard — the experiment design + plain-English decision rule.
 * The decision rule is sacred — humans must understand exactly when each
 * variant wins. No statistical jargon hidden behind a tooltip.
 */
import { Scale, Check } from "lucide-react";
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
        {/* §17.5 — A/B winners require BOTH CTR and AVD strength.
            Surface the joint predicate so the rule cannot be read as CTR-only. */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Joint predicate
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] tabular-nums text-success">
            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
            CTR
          </span>
          <span className="font-mono text-[10px] text-subtle-foreground">AND</span>
          <span className="inline-flex items-center gap-1 rounded-md border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] tabular-nums text-success">
            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
            AVD
          </span>
        </div>
      </div>
    </article>
  );
}
