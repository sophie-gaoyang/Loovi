/**
 * ABTestPlanSummary — compact pre-publish plan for Titles & thumbs.
 *
 * Full outcome story lives on Results (ABTestPlanCard). Here we only answer:
 * what you’ll test, why, and who faces whom — so the two pages don’t duplicate.
 */
import { Scale } from "lucide-react";
import type { ABTestPlan } from "@/lib/mock/packaging";
import { cn } from "@/lib/utils";

export function ABTestPlanSummary({
  plan,
  className,
}: {
  plan: ABTestPlan;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "loovi-elevation flex flex-col gap-4 rounded-xl border border-border bg-surface p-4",
        className,
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Scale className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
          <span className="text-[13px] font-medium text-foreground">After publish</span>
          <span className="inline-flex items-center rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
            Scheduled · {plan.durationHours}h
          </span>
        </div>
        <span className="font-mono text-[10px] text-subtle-foreground">
          Outcome shows on Results
        </span>
      </header>

      <p className="text-[13px] leading-relaxed text-muted-foreground">
        Your pick vs the runner-up title. {plan.why}
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        <Variant role={plan.variantARole} text={plan.variantA} primary />
        <Variant role={plan.variantBRole} text={plan.variantB} />
      </div>

      <p className="font-mono text-[10px] text-subtle-foreground">
        Rule · ≥1.0pt CTR lead · AVD must hold · {plan.minImpressions.toLocaleString()}+ impressions
      </p>
    </article>
  );
}

function Variant({
  role,
  text,
  primary,
}: {
  role: string;
  text: string;
  primary?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 rounded-lg border px-3 py-2.5",
        primary ? "border-border-strong bg-background" : "border-border bg-background/50",
      )}
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {role}
      </span>
      <p className="text-[13px] font-medium leading-snug text-foreground">{text}</p>
    </div>
  );
}
