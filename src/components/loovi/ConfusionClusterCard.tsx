/**
 * ConfusionClusterCard — a diagnosable viewer-behavior cluster.
 *
 * Bridges raw capture (comments, retention drops, replays) with the
 * AI interview composer. Each cluster carries:
 *   - kind + anchor + window
 *   - aggregated evidence counts
 *   - cohort over-index
 *   - confidence
 *   - whether a follow-up question is already queued
 *
 * Hover triggers lineage (per §17.3); click seeks the scrubber.
 * Per docs/design-strategy.md §3.7 + §17.5.
 */
import {
  AlertTriangle,
  Repeat,
  TrendingDown,
  Sparkles,
  MessageSquarePlus,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  COHORT_LABEL,
  fmtTime,
  type ReactionCluster,
} from "@/lib/mock/insight";

const KIND_META: Record<
  ReactionCluster["kind"],
  { label: string; icon: typeof AlertTriangle; tone: string; ring: string }
> = {
  confusion: {
    label: "CONFUSION",
    icon: AlertTriangle,
    tone: "text-warning border-warning/40 bg-warning/10",
    ring: "border-warning/40",
  },
  drop: {
    label: "DROP-OFF",
    icon: TrendingDown,
    tone: "text-destructive border-destructive/40 bg-destructive/10",
    ring: "border-destructive/40",
  },
  replay: {
    label: "REPLAY",
    icon: Repeat,
    tone: "text-primary border-primary/40 bg-primary/10",
    ring: "border-primary/40",
  },
  delight: {
    label: "DELIGHT",
    icon: Sparkles,
    tone: "text-success border-success/40 bg-success/10",
    ring: "border-success/40",
  },
};

interface Props {
  cluster: ReactionCluster;
  active?: boolean;
  onSeek?: (t: number) => void;
  onDraftQuestion?: (clusterId: string) => void;
}

export function ConfusionClusterCard({
  cluster,
  active,
  onSeek,
  onDraftQuestion,
}: Props) {
  const meta = KIND_META[cluster.kind];
  const Icon = meta.icon;
  const delta = cluster.evidence.retentionDeltaPp;
  const deltaSign = delta > 0 ? "+" : "";

  return (
    <article
      aria-current={active ? "true" : undefined}
      className={cn(
        "loovi-elevation group/cluster relative flex flex-col gap-3 rounded-xl border bg-surface p-4 text-left transition-all",
        active ? "border-primary/50 ring-1 ring-primary/30" : "border-border hover:border-border-strong",
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => onSeek?.(cluster.t)}
          className="flex min-w-0 items-center gap-2 text-left"
        >
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]",
              meta.tone,
            )}
          >
            <Icon className="h-3 w-3" strokeWidth={1.75} />
            {meta.label}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {fmtTime(cluster.t)}
            <span className="text-subtle-foreground"> · ±{cluster.windowSec}s</span>
          </span>
        </button>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          conf {(cluster.confidence * 100).toFixed(0)}%
        </span>
      </header>

      <p className="text-[13px] leading-snug text-foreground">{cluster.summary}</p>

      {/* Evidence row */}
      <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
        <Stat label="Comments" value={cluster.evidence.comments.toString()} />
        <Stat
          label="Retention Δ"
          value={`${deltaSign}${delta}pp`}
          tone={delta < 0 ? "text-destructive" : "text-success"}
        />
        <Stat
          label="Interview"
          value={`${cluster.evidence.interviewMentions} mention${cluster.evidence.interviewMentions === 1 ? "" : "s"}`}
        />
      </div>

      {/* Cohorts */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Over-indexes
        </span>
        {cluster.topCohorts.map((c) => (
          <span
            key={c}
            className="rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
          >
            {COHORT_LABEL[c]}
          </span>
        ))}
      </div>

      {/* Action */}
      <div className="flex items-center justify-between border-t border-border pt-3">
        {cluster.hasQuestion ? (
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-success">
            <Check className="h-3 w-3" strokeWidth={2} />
            Follow-up queued
          </span>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
            No follow-up yet
          </span>
        )}
        <button
          type="button"
          onClick={() => onDraftQuestion?.(cluster.id)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
            "border-border text-muted-foreground hover:border-primary/50 hover:bg-primary/10 hover:text-foreground",
          )}
        >
          <MessageSquarePlus className="h-3 w-3" strokeWidth={1.75} />
          {cluster.hasQuestion ? "Draft another" : "Draft question"}
        </button>
      </div>
    </article>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </span>
      <span className={cn("font-mono text-[12px] tabular-nums text-foreground", tone)}>
        {value}
      </span>
    </div>
  );
}