/**
 * ViewerProblemInspector — evidence + fix for the selected problem.
 *
 * Scrubber, quotes, interview hits, and the recommended edit live here so the
 * left list stays a triage queue, not a second dashboard.
 */
import { Check, ChevronRight, Minus, Quote } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ReactionScrubber } from "./ReactionScrubber";
import {
  fmtTime,
  type AnchoredComment,
  type InterviewTurn,
  type ReactionCluster,
  type ReactionSession,
  type RecommendedEdit,
  type TriageDecision,
} from "@/lib/mock/insight";
import { cn } from "@/lib/utils";

interface ViewerProblemInspectorProps {
  session: ReactionSession;
  problem: ReactionCluster;
  edit?: RecommendedEdit;
  comments: AnchoredComment[];
  transcript: InterviewTurn[];
  decision: TriageDecision;
  currentT: number;
  onSeek: (t: number) => void;
  onApprove: () => void;
  onSkip: () => void;
  onReopen: () => void;
  className?: string;
}

export function ViewerProblemInspector({
  session,
  problem,
  edit,
  comments,
  transcript,
  decision,
  currentT,
  onSeek,
  onApprove,
  onSkip,
  onReopen,
  className,
}: ViewerProblemInspectorProps) {
  const needsFix = problem.kind === "confusion" || problem.kind === "drop";

  return (
    <aside
      aria-label={`Evidence for ${problem.label}`}
      className={cn(
        "loovi-elevation flex h-full flex-col gap-5 overflow-y-auto border-l border-border bg-surface p-5 pb-28",
        className,
      )}
    >
      <header className="flex flex-col gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          {fmtTime(problem.t)} · scene evidence
        </span>
        <h3 className="text-[15px] font-medium leading-snug text-foreground">{problem.summary}</h3>
      </header>

      <ReactionScrubber
        samples={session.samples}
        markers={session.markers}
        durationSec={session.durationSec}
        currentT={currentT}
        onSeek={onSeek}
      />

      <EvidenceBlock label="Viewer quotes" empty="No comments in this window">
        {comments.slice(0, 3).map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSeek(c.t)}
            className="flex gap-2 rounded-md border border-border/60 bg-background/40 px-3 py-2 text-left transition-colors hover:border-border-strong"
          >
            <Quote className="mt-0.5 h-3 w-3 shrink-0 text-subtle-foreground" strokeWidth={1.5} />
            <span className="min-w-0">
              <span className="font-mono text-[10px] text-subtle-foreground">
                {c.author} · {fmtTime(c.t)}
              </span>
              <span className="mt-0.5 block text-[12px] leading-snug text-foreground">
                {c.body}
              </span>
            </span>
          </button>
        ))}
      </EvidenceBlock>

      {transcript.length > 0 && (
        <EvidenceBlock label="Interview">
          {transcript.slice(0, 2).map((turn) => (
            <p
              key={turn.id}
              className="rounded-md border border-border/60 bg-background/40 px-3 py-2 text-[12px] leading-snug text-muted-foreground"
            >
              <span className="font-mono text-[10px] uppercase text-subtle-foreground">
                {turn.speaker}
                {turn.anchorT != null ? ` · ${fmtTime(turn.anchorT)}` : ""}
              </span>
              <span className="mt-0.5 block text-foreground">{turn.text}</span>
            </p>
          ))}
        </EvidenceBlock>
      )}

      {edit ? (
        <section className="flex flex-col gap-3 rounded-lg border border-border bg-background/50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                Recommended fix · scene {edit.sceneIndex}
              </span>
              <h4 className="text-[14px] font-medium leading-snug text-foreground">
                {edit.action}
              </h4>
              <p className="text-[12px] text-muted-foreground">{edit.sceneTitle}</p>
            </div>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-success">
              Est. +{(edit.predictedLift * 100).toFixed(0)}pt
            </span>
          </div>
          <p className="text-[13px] leading-relaxed text-muted-foreground">{edit.rationale}</p>
          <p className="font-mono text-[10px] text-subtle-foreground">
            Estimate on 30s retention · from this cluster’s evidence
          </p>
          <Link
            to="/workspace"
            search={{ stage: "scene-graph" }}
            hash={edit.sceneId}
            className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            Open scene {edit.sceneIndex} →
          </Link>
        </section>
      ) : (
        <p className="rounded-lg border border-border bg-background/40 px-4 py-3 text-[13px] text-muted-foreground">
          {needsFix
            ? "No automatic fix yet — skip or draft a change in Scenes."
            : "A keep signal, not a fix. Skip unless you want to reinforce it."}
        </p>
      )}

      <div className="flex flex-col gap-2">
        {decision === "open" ? (
          <>
            {edit && (
              <button
                type="button"
                onClick={onApprove}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border-strong bg-primary px-3 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                Approve this fix
              </button>
            )}
            <button
              type="button"
              onClick={onSkip}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-[12px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
            >
              <Minus className="h-3 w-3" strokeWidth={1.75} />
              Skip
            </button>
          </>
        ) : (
          <div className="flex flex-col gap-2">
            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-md border px-3 py-2.5 text-[13px]",
                decision === "approved"
                  ? "border-success/40 bg-success/10 text-foreground"
                  : "border-border bg-background text-muted-foreground",
              )}
            >
              {decision === "approved" ? (
                <Check className="h-3.5 w-3.5 text-success" strokeWidth={2.5} />
              ) : (
                <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              {decision === "approved" ? "Fix approved" : "Skipped"}
            </div>
            <button
              type="button"
              onClick={onReopen}
              className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Change decision
            </button>
          </div>
        )}
      </div>

      <details className="group/details rounded-md border border-border bg-background/40">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground transition-colors hover:text-foreground">
          <ChevronRight
            className="h-3 w-3 transition-transform group-open/details:rotate-90"
            strokeWidth={2}
          />
          More evidence
        </summary>
        <div className="flex flex-col gap-2 border-t border-border px-3 py-3">
          <p className="font-mono text-[10px] text-subtle-foreground">
            Confidence {(problem.confidence * 100).toFixed(0)}% ·{" "}
            {problem.evidence.interviewMentions} interview mention
            {problem.evidence.interviewMentions === 1 ? "" : "s"}
          </p>
          {edit?.evidence.map((line) => (
            <p key={line} className="text-[12px] leading-snug text-muted-foreground">
              {line}
            </p>
          ))}
        </div>
      </details>
    </aside>
  );
}

function EvidenceBlock({
  label,
  empty,
  children,
}: {
  label: string;
  empty?: string;
  children: React.ReactNode;
}) {
  const items = Array.isArray(children) ? children : [children];
  const hasContent = items.some(Boolean);

  return (
    <section className="flex flex-col gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </span>
      {hasContent ? (
        <div className="flex flex-col gap-1.5">{children}</div>
      ) : empty ? (
        <p className="text-[12px] text-subtle-foreground">{empty}</p>
      ) : null}
    </section>
  );
}
