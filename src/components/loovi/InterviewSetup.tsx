/**
 * InterviewSetup — second job on Viewer test.
 *
 * After realtime capture is analyzed, Loovi drafts follow-up questions from
 * confusion / drop clusters. Humans approve before anything reaches viewers.
 */
import { InterviewComposer } from "@/components/loovi/InterviewComposer";
import type { InterviewQuestion, ReactionCluster } from "@/lib/mock/insight";

interface InterviewSetupProps {
  questions: InterviewQuestion[];
  clusters: ReactionCluster[];
  captureDone: boolean;
  onSeek?: (t: number) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onSend: (id: string) => void;
  onBackToCapture: () => void;
}

export function InterviewSetup({
  questions,
  clusters,
  captureDone,
  onSeek,
  onApprove,
  onReject,
  onSend,
  onBackToCapture,
}: InterviewSetupProps) {
  const drafts = questions.filter((q) => q.status === "draft").length;
  const approved = questions.filter((q) => q.status === "approved").length;
  const sent = questions.filter((q) => q.status === "sent" || q.status === "answered").length;

  if (!captureDone) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <header className="flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            Step 2 · Interview
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Interview needs a capture first
          </h1>
          <p className="text-[14px] text-muted-foreground">
            Follow-ups only work when they’re tied to real drops and confusion. Finish a session —
            or load the sample session — then come back here.
          </p>
        </header>
        <button
          type="button"
          onClick={onBackToCapture}
          className="self-start rounded-md border border-border bg-background px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
        >
          Go to Capture
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Step 2 · Interview
        </span>
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
          Go deeper on the moments that hurt
        </h1>
        <p className="text-[14px] text-muted-foreground">
          Loovi drafted follow-ups from this session’s drop and confusion clusters — each one cites
          a timestamp. Approve what you want sent; skip the rest. Answers make the Fixes step sharper.
        </p>
        <p className="text-[13px] text-muted-foreground">
          <span className="text-foreground">
            {drafts} draft{drafts === 1 ? "" : "s"}
          </span>
          {approved > 0 && <> · {approved} approved</>}
          {sent > 0 && <> · {sent} sent</>}
        </p>
      </header>

      <InterviewComposer
        questions={questions}
        clusters={clusters}
        onSeek={onSeek}
        onApprove={onApprove}
        onReject={onReject}
        onSend={onSend}
      />
    </div>
  );
}
