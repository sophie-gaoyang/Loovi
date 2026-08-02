/**
 * LookProfileCard — the channel Look users confirm on Set up and edit in Memory.
 * Not a "theme": visual + voice + do-nots that carry across videos.
 */
import { Check, PencilLine } from "lucide-react";
import type { ChannelLook } from "@/lib/look-shape";
import { cn } from "@/lib/utils";

interface LookProfileCardProps {
  look: ChannelLook;
  /** Compact for Set up; full for Channel memory */
  variant?: "confirm" | "full";
  confirmed?: boolean;
  onConfirm?: () => void;
  onAdjust?: () => void;
  className?: string;
}

export function LookProfileCard({
  look,
  variant = "confirm",
  confirmed = look.confirmed,
  onConfirm,
  onAdjust,
  className,
}: LookProfileCardProps) {
  if (variant === "confirm") {
    return (
      <div
        className={cn(
          "loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5",
          className,
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Suggested channel look
            </span>
            <span className="text-[15px] font-medium text-foreground">{look.channelName} look</span>
            <span className="text-[13px] text-muted-foreground">{look.summary}</span>
          </div>
          {confirmed ? (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-success/40 bg-success/10 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-success">
              <Check className="h-3 w-3" strokeWidth={2.5} />
              Confirmed
            </span>
          ) : null}
        </div>
        <p className="font-mono text-[10px] text-subtle-foreground">{look.source}</p>
        <div className="flex flex-wrap gap-2">
          {!confirmed && onConfirm ? (
            <button
              type="button"
              onClick={onConfirm}
              className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-primary px-3 py-2 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              Use this Look
            </button>
          ) : null}
          {onAdjust ? (
            <button
              type="button"
              onClick={onAdjust}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-[12px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
            >
              <PencilLine className="h-3.5 w-3.5" strokeWidth={1.75} />
              Adjust Look
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <article
      aria-label={`${look.channelName} look`}
      className={cn(
        "loovi-elevation flex flex-col gap-5 rounded-xl border border-border bg-surface p-5",
        className,
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            Channel look
          </span>
          <h2 className="text-[17px] font-medium text-foreground">{look.channelName} look</h2>
          <p className="text-[13px] text-muted-foreground">{look.summary}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-success/40 bg-success/10 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-success">
          <Check className="h-3 w-3" strokeWidth={2.5} />
          Active
        </span>
      </header>

      <dl className="grid gap-4 sm:grid-cols-2">
        <Field label="Visual">{look.visual}</Field>
        <Field label="Voice">{look.voice}</Field>
      </dl>

      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Do-nots
        </span>
        <ul className="flex flex-col gap-1.5">
          {look.doNots.map((rule) => (
            <li
              key={rule}
              className="rounded-md border border-border bg-background/50 px-3 py-2 text-[13px] text-foreground"
            >
              {rule}
            </li>
          ))}
        </ul>
      </div>

      <p className="font-mono text-[10px] text-subtle-foreground">{look.source}</p>
    </article>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </dt>
      <dd className="text-[13px] leading-relaxed text-foreground">{children}</dd>
    </div>
  );
}
