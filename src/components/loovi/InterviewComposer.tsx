/**
 * InterviewComposer — the AI follow-up interview question queue.
 *
 * Each row is a question the AI has drafted from a specific cluster. The
 * provenance ("asking because of confusion at 0:14") is first-class — a
 * question without a cited cluster cannot exist. Humans approve, edit, or
 * reject before the question is sent to viewers in the target cohort.
 *
 * Per docs/design-strategy.md §3.7 (Reaction lab) + §15 (edit lineage).
 * Status vocab matches §1.6.
 */
import {
  Check,
  X,
  Send,
  Pencil,
  CornerDownRight,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  COHORT_LABEL,
  fmtTime,
  type InterviewQuestion,
  type ReactionCluster,
} from "@/lib/mock/insight";

const STATUS_META: Record<
  InterviewQuestion["status"],
  { label: string; tone: string }
> = {
  draft:    { label: "DRAFT",    tone: "text-warning border-warning/30 bg-warning/10" },
  approved: { label: "APPROVED", tone: "text-success border-success/30 bg-success/10" },
  sent:     { label: "SENT",     tone: "text-primary border-primary/30 bg-primary/10" },
  answered: { label: "ANSWERED", tone: "text-foreground border-border-strong bg-surface-elevated" },
  rejected: { label: "REJECTED", tone: "text-destructive border-destructive/30 bg-destructive/10" },
};

interface Props {
  questions: InterviewQuestion[];
  clusters: ReactionCluster[];
  onSeek?: (t: number) => void;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  onEdit?: (id: string) => void;
  onSend?: (id: string) => void;
}

export function InterviewComposer({
  questions,
  clusters,
  onSeek,
  onApprove,
  onReject,
  onEdit,
  onSend,
}: Props) {
  const clusterById = new Map(clusters.map((c) => [c.id, c]));

  return (
    <div className="loovi-elevation flex flex-col overflow-hidden rounded-xl border border-border bg-surface">
      <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            AI interview · question queue
          </span>
          <span className="text-[13px] text-muted-foreground">
            Each question cites the cluster that produced it. Approve before viewers see it — that’s how
        the interview stays useful, not noisy.
          </span>
        </div>
        <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
          {questions.filter((q) => q.status === "draft").length} draft ·{" "}
          {questions.filter((q) => q.status === "approved").length} approved ·{" "}
          {questions.filter((q) => q.status === "sent").length} sent
        </span>
      </header>

      <ol className="divide-y divide-border">
        {questions.map((q) => {
          const cluster = clusterById.get(q.clusterId);
          const status = STATUS_META[q.status];
          const responseRate =
            q.invited && q.responded
              ? Math.round((q.responded / q.invited) * 100)
              : null;

          return (
            <li key={q.id} className="flex flex-col gap-3 px-5 py-4">
              {/* Status + provenance */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]",
                    status.tone,
                  )}
                >
                  {status.label}
                </span>
                <button
                  type="button"
                  onClick={() => onSeek?.(q.anchorT)}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                  title="Seek scrubber"
                >
                  {fmtTime(q.anchorT)}
                </button>
                {cluster && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle-foreground">
                    <CornerDownRight className="h-3 w-3" strokeWidth={1.5} />
                    from <span className="text-muted-foreground">{cluster.label}</span>
                  </span>
                )}
                <span className="ml-auto inline-flex items-center gap-1 rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  <Users className="h-3 w-3" strokeWidth={1.5} />
                  {COHORT_LABEL[q.targetCohort]}
                </span>
              </div>

              {/* Hypothesis */}
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                  Hypothesis
                </span>
                <p className="text-[13px] leading-snug text-muted-foreground">
                  {q.hypothesis}
                </p>
              </div>

              {/* Question — sent verbatim */}
              <div className="flex flex-col gap-1 rounded-md border border-border bg-background/60 p-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                  Question · sent verbatim
                </span>
                <p className="text-[13px] leading-relaxed text-foreground">
                  {q.question}
                </p>
              </div>

              {/* Footer: response stats + actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="font-mono text-[10px] tabular-nums text-subtle-foreground">
                  {q.invited != null ? (
                    <>
                      {q.invited.toLocaleString()} invited
                      {q.responded != null && (
                        <>
                          {" · "}
                          {q.responded.toLocaleString()} responded
                          {responseRate != null && ` · ${responseRate}% rate`}
                        </>
                      )}
                    </>
                  ) : (
                    "Not yet sent"
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {q.status === "draft" && (
                    <>
                      <ActionBtn label="Edit" icon={Pencil} onClick={() => onEdit?.(q.id)} />
                      <ActionBtn
                        label="Reject"
                        icon={X}
                        tone="destructive"
                        onClick={() => onReject?.(q.id)}
                      />
                      <ActionBtn
                        label="Approve"
                        icon={Check}
                        tone="success"
                        onClick={() => onApprove?.(q.id)}
                      />
                    </>
                  )}
                  {q.status === "approved" && (
                    <ActionBtn
                      label="Send to viewers"
                      icon={Send}
                      tone="primary"
                      onClick={() => onSend?.(q.id)}
                    />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function ActionBtn({
  label,
  icon: Icon,
  onClick,
  tone = "neutral",
}: {
  label: string;
  icon: typeof Check;
  onClick?: () => void;
  tone?: "neutral" | "success" | "destructive" | "primary";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
        tone === "success" &&
          "border-success/40 bg-success/10 text-success hover:bg-success/20",
        tone === "destructive" &&
          "border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive/20",
        tone === "primary" &&
          "border-primary/60 bg-primary text-primary-foreground hover:bg-primary-glow",
        tone === "neutral" &&
          "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground",
      )}
    >
      <Icon className="h-3 w-3" strokeWidth={1.75} />
      {label}
    </button>
  );
}