/**
 * NextPlaybook — ranked improvements after quantitative Results.
 * Each row is a destination, not a memory dump.
 */
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { NextPlay } from "@/lib/mock/analytics";
import { cn } from "@/lib/utils";

interface NextPlaybookProps {
  plays: NextPlay[];
  onPrimary?: (play: NextPlay) => void;
}

export function NextPlaybook({ plays, onPrimary }: NextPlaybookProps) {
  const sorted = plays.slice().sort((a, b) => a.priority - b.priority);

  return (
    <section className="flex flex-col gap-3" aria-labelledby="playbook-heading">
      <div className="flex flex-col gap-1">
        <h2
          id="playbook-heading"
          className="text-[15px] font-semibold tracking-tight text-foreground"
        >
          What to do next
        </h2>
        <p className="text-[13px] text-muted-foreground">
          Best next moves for this channel — ranked by likely payoff from this video’s gaps. Take
          #1 unless a cheaper fix is still open.
        </p>
      </div>

      <ol className="flex flex-col gap-2">
        {sorted.map((play, i) => {
          const isTop = i === 0;
          const body = (
            <>
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm font-mono text-[11px]",
                  isTop
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface text-subtle-foreground ring-1 ring-border",
                )}
              >
                {play.priority}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-[14px] font-medium text-foreground">{play.title}</span>
                <span className="text-[13px] text-muted-foreground">{play.why}</span>
                <span className="font-mono text-[10px] text-subtle-foreground">{play.proof}</span>
              </div>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em]",
                  isTop ? "text-primary" : "text-muted-foreground",
                )}
              >
                {play.cta}
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </>
          );

          if (isTop && onPrimary) {
            return (
              <li key={play.id}>
                <button
                  type="button"
                  onClick={() => onPrimary(play)}
                  className="loovi-elevation flex w-full items-start gap-3 rounded-xl border border-primary/40 bg-primary/5 px-4 py-4 text-left transition-colors hover:bg-primary/10"
                >
                  {body}
                </button>
              </li>
            );
          }

          return (
            <li key={play.id}>
              <Link
                to={play.to}
                search={play.search}
                className="flex w-full items-start gap-3 rounded-xl border border-border bg-surface/60 px-4 py-4 transition-colors hover:border-border-strong hover:bg-surface-hover"
              >
                {body}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
