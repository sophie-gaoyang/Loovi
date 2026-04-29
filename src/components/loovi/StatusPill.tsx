/**
 * StatusPill — color + glyph, color-blind safe.
 * See docs/design-strategy.md §1.6.
 */
import { cn } from "@/lib/utils";

export type Status =
  | "GENERATED"
  | "EDITING"
  | "REVIEW"
  | "APPROVED"
  | "REJECTED"
  | "SUPERSEDED"
  | "RUNNING"
  | "FAILED";

const CONFIG: Record<
  Status,
  { glyph: string; label: string; classes: string; pulse?: boolean }
> = {
  GENERATED: {
    glyph: "○",
    label: "Generated",
    classes: "bg-muted/60 text-muted-foreground border-border",
  },
  EDITING: {
    glyph: "✎",
    label: "Editing",
    classes:
      "bg-primary/10 text-primary border-primary/30",
  },
  REVIEW: {
    glyph: "◐",
    label: "Review",
    classes: "bg-accent/15 text-accent border-accent/40",
  },
  APPROVED: {
    glyph: "✓",
    label: "Approved",
    classes: "bg-success/15 text-success border-success/40",
  },
  REJECTED: {
    glyph: "✗",
    label: "Rejected",
    classes:
      "bg-destructive/15 text-destructive border-destructive/40",
  },
  SUPERSEDED: {
    glyph: "⤴",
    label: "Superseded",
    classes:
      "bg-transparent text-subtle-foreground border-border",
  },
  RUNNING: {
    glyph: "●",
    label: "Running",
    classes: "bg-primary/15 text-primary border-primary/40",
    pulse: true,
  },
  FAILED: {
    glyph: "⚠",
    label: "Failed",
    classes:
      "bg-destructive/20 text-destructive border-destructive/50",
  },
};

interface StatusPillProps {
  status: Status;
  className?: string;
  showLabel?: boolean;
}

export function StatusPill({
  status,
  className,
  showLabel = true,
}: StatusPillProps) {
  const cfg = CONFIG[status];
  return (
    <span
      role="status"
      aria-label={`Status: ${cfg.label}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-mono text-[10px] uppercase leading-none tracking-[0.08em]",
        "px-1.5 py-1",
        cfg.classes,
        className
      )}
    >
      <span aria-hidden="true" className={cn("text-[11px]", cfg.pulse && "loovi-pulse")}>
        {cfg.glyph}
      </span>
      {showLabel && <span>{status}</span>}
    </span>
  );
}
