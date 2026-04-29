/**
 * LearningLedger — Phase 6.
 *
 * Renders the channel memory ledger as four typed columns:
 *   channel · audience · creative · operational
 *
 * Each entry shows: rule (the actionable text), source (provenance),
 * confidence (bar), decay window, change kind, and review status.
 *
 * Per design strategy §3.8, this is a serious epistemic record — not a
 * gamified counter. Provenance and decay are first-class.
 */
import { Sparkles, RefreshCw, CheckCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusPill } from "./StatusPill";
import {
  type LearningEntry,
  type MemoryType,
  MEMORY_LABEL,
  MEMORY_DESCRIPTION,
} from "@/lib/mock/analytics";

interface Props {
  entries: LearningEntry[];
}

const ORDER: MemoryType[] = ["channel", "audience", "creative", "operational"];

const CHANGE_META: Record<
  LearningEntry["change"],
  { label: string; icon: typeof Sparkles; tone: string }
> = {
  new:        { label: "NEW",        icon: Sparkles, tone: "text-primary border-primary/30 bg-primary/10" },
  updated:    { label: "UPDATED",    icon: RefreshCw, tone: "text-warning border-warning/30 bg-warning/10" },
  reinforced: { label: "REINFORCED", icon: CheckCheck, tone: "text-success border-success/30 bg-success/10" },
};

export function LearningLedger({ entries }: Props) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
      {ORDER.map((type) => {
        const items = entries.filter((e) => e.type === type);
        return (
          <section
            key={type}
            className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-4"
            aria-labelledby={`mem-${type}`}
          >
            <header className="flex items-baseline justify-between gap-2">
              <h3
                id={`mem-${type}`}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle-foreground"
              >
                {MEMORY_LABEL[type]} memory
              </h3>
              <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
                {items.length}
              </span>
            </header>
            <p className="text-[12px] text-muted-foreground">
              {MEMORY_DESCRIPTION[type]}
            </p>

            <div className="flex flex-col gap-3">
              {items.length === 0 ? (
                <div className="rounded-md border border-dashed border-border px-3 py-4 text-center text-[12px] text-subtle-foreground">
                  No new updates this loop.
                </div>
              ) : (
                items.map((e) => <LearningRow key={e.id} entry={e} />)
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function LearningRow({ entry }: { entry: LearningEntry }) {
  const change = CHANGE_META[entry.change];
  const ChangeIcon = change.icon;
  const confidencePct = Math.round(entry.confidence * 100);

  return (
    <article className="rounded-lg border border-border bg-background p-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em]",
            change.tone,
          )}
        >
          <ChangeIcon className="h-2.5 w-2.5" strokeWidth={2} />
          {change.label}
        </span>
        <StatusPill status={entry.status} />
      </div>

      <p className="mt-2 text-[13px] leading-snug text-foreground">{entry.rule}</p>

      <div className="mt-3 flex items-center gap-2">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-gradient-to-r from-primary to-primary-glow"
            style={{ width: `${confidencePct}%` }}
          />
        </div>
        <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
          {confidencePct}%
        </span>
      </div>

      <dl className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-subtle-foreground">
        <div className="flex items-center gap-1">
          <dt className="uppercase tracking-[0.12em]">src</dt>
          <dd className="text-muted-foreground normal-case tracking-normal">{entry.source}</dd>
        </div>
        <div className="flex items-center gap-1">
          <dt className="uppercase tracking-[0.12em]">decay</dt>
          <dd className="text-muted-foreground tabular-nums">
            {entry.decayDays === null ? "persistent" : `${entry.decayDays}d`}
          </dd>
        </div>
      </dl>
    </article>
  );
}
