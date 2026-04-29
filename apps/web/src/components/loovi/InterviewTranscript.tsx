/**
 * InterviewTranscript — AI-led viewer interview, grounded in timestamps.
 * Each turn anchored to a second seeks the scrubber when clicked.
 * The active turn (matching currentT) gets a subtle highlight.
 */
import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { fmtTime, type InterviewTurn } from "@/lib/mock/insight";

interface InterviewTranscriptProps {
  turns: InterviewTurn[];
  currentT: number;
  onSeek: (t: number) => void;
}

export function InterviewTranscript({
  turns,
  currentT,
  onSeek,
}: InterviewTranscriptProps) {
  return (
    <ol className="flex flex-col gap-3">
      {turns.map((turn) => {
        const isAi = turn.speaker === "ai";
        const active =
          turn.anchorT !== undefined &&
          Math.abs(turn.anchorT - currentT) <= 1;
        return (
          <li
            key={turn.id}
            className={cn(
              "flex gap-3 rounded-md border border-transparent px-2 py-1.5 transition-colors",
              active && "border-border bg-surface",
            )}
          >
            <div
              className={cn(
                "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                isAi
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-surface-elevated text-foreground",
              )}
            >
              {isAi ? (
                <Bot className="h-3 w-3" strokeWidth={1.75} />
              ) : (
                <User className="h-3 w-3" strokeWidth={1.75} />
              )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
                  {isAi ? "AI · interviewer" : "Viewer"}
                </span>
                {turn.anchorT !== undefined && (
                  <button
                    type="button"
                    onClick={() => onSeek(turn.anchorT!)}
                    className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-foreground transition-colors hover:bg-surface-hover"
                  >
                    {fmtTime(turn.anchorT)}
                  </button>
                )}
              </div>
              <p className="text-[13px] leading-relaxed text-foreground">
                {turn.text}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}