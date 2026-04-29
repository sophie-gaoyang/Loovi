/**
 * AnchoredCommentPin — a viewer comment tied to a specific second.
 * Click to seek the scrubber; the timestamp is the pin.
 */
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { fmtTime, COHORT_LABEL, type AnchoredComment } from "@/lib/mock/insight";

const SENTIMENT_TONE: Record<AnchoredComment["sentiment"], string> = {
  positive: "text-success border-success/30 bg-success/5",
  neutral: "text-muted-foreground border-border bg-surface",
  negative: "text-destructive border-destructive/30 bg-destructive/5",
  confused: "text-warning border-warning/30 bg-warning/5",
};

const INTENT_TONE: Record<NonNullable<AnchoredComment["intent"]>, string> = {
  confusion: "text-warning border-warning/30 bg-warning/10",
  praise:    "text-success border-success/30 bg-success/10",
  question:  "text-primary border-primary/30 bg-primary/10",
  correction:"text-destructive border-destructive/30 bg-destructive/10",
  drop:      "text-destructive border-destructive/30 bg-destructive/10",
};

interface AnchoredCommentPinProps {
  comment: AnchoredComment;
  active?: boolean;
  onSeek: (t: number) => void;
}

export function AnchoredCommentPin({
  comment,
  active,
  onSeek,
}: AnchoredCommentPinProps) {
  return (
    <button
      type="button"
      onClick={() => onSeek(comment.t)}
      className={cn(
        "group relative flex w-full flex-col gap-1.5 rounded-md border bg-surface px-3 py-2.5 text-left transition-all",
        "hover:bg-surface-hover hover:border-border-strong",
        active && "border-primary/60 bg-primary/5 shadow-[0_0_0_1px_hsl(var(--primary)/0.3)]",
        !active && "border-border",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSeek(comment.t);
            }}
            className={cn(
              "rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums",
              SENTIMENT_TONE[comment.sentiment],
            )}
          >
            {fmtTime(comment.t)}
          </button>
          <span className="font-mono text-[11px] text-subtle-foreground">
            {comment.author}
          </span>
        </div>
        <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-subtle-foreground tabular-nums">
          <ArrowUp className="h-3 w-3" strokeWidth={1.5} />
          {comment.upvotes.toLocaleString()}
        </span>
      </div>
      <p className="text-[13px] leading-snug text-foreground">{comment.body}</p>
      {(comment.intent || comment.cohort) && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {comment.intent && (
            <span
              className={cn(
                "inline-flex items-center rounded-md border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
                INTENT_TONE[comment.intent],
              )}
            >
              {comment.intent}
            </span>
          )}
          {comment.cohort && (
            <span className="inline-flex items-center rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
              {COHORT_LABEL[comment.cohort]}
            </span>
          )}
        </div>
      )}
    </button>
  );
}