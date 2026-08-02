/**
 * ABTestPlanCard — the packaging A/B test as a story, not a form dump.
 *
 * Answers four questions in order: what, why, what you get, what happened
 * (or will happen). Math lives under "How we decide."
 */
import { Check, ChevronRight, Scale } from "lucide-react";
import type { ABTestOutcome, ABTestPlan, ABTestStatus } from "@/lib/mock/packaging";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<ABTestStatus, string> = {
  scheduled: "Scheduled",
  running: "Running",
  done: "Done",
};

const KIND_LABEL = {
  title: "Title test",
  thumbnail: "Thumbnail test",
  package: "Package test",
} as const;

const OUTCOME_LABEL: Record<ABTestOutcome, string> = {
  "winner-a": "Winner · your pick",
  "winner-b": "Winner · challenger",
  same: "Performed the same",
  inconclusive: "Inconclusive",
};

export function ABTestPlanCard({ plan, className }: { plan: ABTestPlan; className?: string }) {
  const progress =
    plan.impressionsSoFar != null
      ? Math.min(100, Math.round((plan.impressionsSoFar / plan.minImpressions) * 100))
      : null;

  return (
    <article
      className={cn(
        "loovi-elevation overflow-hidden rounded-xl border border-border bg-surface",
        className,
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <Scale className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
          <span className="text-[13px] font-medium text-foreground">{KIND_LABEL[plan.kind]}</span>
          <StatusBadge status={plan.status} outcome={plan.outcome} />
        </div>
        <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
          {plan.durationHours}h · {plan.minImpressions.toLocaleString()} impressions min
        </span>
      </header>

      <div className="flex flex-col gap-5 px-5 py-4">
        {/* What */}
        <section className="flex flex-col gap-1.5">
          <Eyebrow>What we’re testing</Eyebrow>
          <p className="text-[14px] leading-snug text-foreground">
            Your pick against the runner-up title after publish.
          </p>
          {plan.status === "scheduled" && (
            <p className="font-mono text-[11px] text-subtle-foreground">
              Starts when you approve packaging
            </p>
          )}
        </section>

        {/* Why */}
        <section className="flex flex-col gap-1.5">
          <Eyebrow>Why</Eyebrow>
          <p className="text-[13px] leading-relaxed text-muted-foreground">{plan.why}</p>
        </section>

        {/* Value / outcome */}
        {plan.status === "done" && plan.outcome ? (
          <section className="rounded-lg border border-success/30 bg-success/10 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-medium text-foreground">
                {OUTCOME_LABEL[plan.outcome]}
              </span>
            </div>
            {plan.outcomeNote && (
              <p className="mt-1.5 text-[13px] leading-relaxed text-foreground">
                {plan.outcomeNote}
              </p>
            )}
          </section>
        ) : (
          <section className="flex flex-col gap-2">
            <Eyebrow>What you’ll get</Eyebrow>
            <ul className="flex flex-col gap-1.5">
              <ValueLine>If your pick wins — it stays live</ValueLine>
              <ValueLine>If the challenger wins — Loovi swaps automatically</ValueLine>
              <ValueLine>Either way — the lesson writes into Channel memory</ValueLine>
            </ul>
          </section>
        )}

        {/* A vs B */}
        <section className="grid gap-2 sm:grid-cols-2">
          <VariantCard
            role={plan.variantARole}
            text={plan.variantA}
            emphasize={plan.outcome === "winner-a" || plan.status !== "done"}
            won={plan.outcome === "winner-a"}
          />
          <VariantCard
            role={plan.variantBRole}
            text={plan.variantB}
            emphasize={plan.outcome === "winner-b"}
            won={plan.outcome === "winner-b"}
          />
        </section>

        {plan.status === "running" && progress != null && (
          <section className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <Eyebrow>Progress</Eyebrow>
              <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
                {(plan.impressionsSoFar ?? 0).toLocaleString()} /{" "}
                {plan.minImpressions.toLocaleString()}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-background">
              <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
            </div>
          </section>
        )}

        {/* How we decide — demoted */}
        <details className="group/how rounded-md border border-border bg-background/40">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground transition-colors hover:text-foreground">
            <ChevronRight
              className="h-3 w-3 transition-transform group-open/how:rotate-90"
              strokeWidth={2}
            />
            How we decide
          </summary>
          <div className="flex flex-col gap-3 border-t border-border px-3 py-3">
            <p className="text-[13px] leading-relaxed text-foreground">{plan.decisionRule}</p>
            <dl className="grid gap-2 sm:grid-cols-2">
              <Meta label="Metric" value={plan.metric} />
              <Meta label="Window" value={`${plan.durationHours} hours after publish`} />
            </dl>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                Both must hold
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
                <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                CTR
              </span>
              <span className="font-mono text-[10px] text-subtle-foreground">AND</span>
              <span className="inline-flex items-center gap-1 rounded-md border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
                <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                AVD
              </span>
            </div>
          </div>
        </details>
      </div>
    </article>
  );
}

function StatusBadge({ status, outcome }: { status: ABTestStatus; outcome?: ABTestOutcome }) {
  if (status === "done" && outcome) {
    const win = outcome === "winner-a" || outcome === "winner-b";
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]",
          win
            ? "border-success/40 bg-success/10 text-success"
            : "border-border bg-background text-muted-foreground",
        )}
      >
        {OUTCOME_LABEL[outcome]}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]",
        status === "running"
          ? "border-primary/40 bg-primary/10 text-primary"
          : "border-border bg-background text-muted-foreground",
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

function VariantCard({
  role,
  text,
  emphasize,
  won,
}: {
  role: string;
  text: string;
  emphasize?: boolean;
  won?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5 rounded-lg border px-3.5 py-3",
        won
          ? "border-success/40 bg-success/10"
          : emphasize
            ? "border-border-strong bg-background"
            : "border-border bg-background/50",
      )}
    >
      <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {won && <Check className="h-3 w-3 text-success" strokeWidth={2.5} />}
        {role}
      </span>
      <p className="text-[13px] font-medium leading-snug text-foreground">{text}</p>
    </div>
  );
}

function ValueLine({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-[13px] text-foreground">
      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" strokeWidth={2.5} />
      <span>{children}</span>
    </li>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
      {children}
    </span>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
        {label}
      </dt>
      <dd className="text-[12px] leading-snug text-foreground">{value}</dd>
    </div>
  );
}
