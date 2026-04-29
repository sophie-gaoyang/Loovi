/**
 * NextMoveBar — floating bottom-right pill (R1 fix from v1.0).
 * Context-aware primary CTA + ⌘↵ shortcut hint.
 * See docs/design-strategy.md §2.2.
 */
import { CornerDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NextMove {
  label: string;
  hint?: string;
  shortcut?: string;
  onClick?: () => void;
}

interface NextMoveBarProps {
  move: NextMove;
  className?: string;
}

export function NextMoveBar({ move, className }: NextMoveBarProps) {
  return (
    <div
      role="region"
      aria-label="Next move"
      className={cn(
        "pointer-events-none fixed bottom-5 right-5 z-40 flex justify-end",
        className
      )}
    >
      <button
        type="button"
        onClick={move.onClick}
        className={cn(
          // §17.7 — single solid CTA per screen, rounded-md (not pill).
          // Mirrors YouTube's red Subscribe convention with our indigo primary.
          "loovi-elevation pointer-events-auto group flex items-center gap-3 rounded-md border border-primary/60 bg-primary px-4 py-2.5 transition-all",
          "hover:bg-primary-glow hover:border-primary",
          "shadow-[0_8px_28px_oklch(0.72_0.18_265/0.35)]"
        )}
      >
        <span className="flex flex-col items-start leading-tight">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary-foreground/70">
            Next move
          </span>
          <span className="text-[13px] font-medium text-primary-foreground">
            {move.label}
          </span>
        </span>
        {move.hint && (
          <span className="hidden max-w-[160px] truncate font-mono text-[10px] text-primary-foreground/75 sm:block">
            {move.hint}
          </span>
        )}
        <span
          className="inline-flex items-center gap-1 rounded-md border border-primary-foreground/25 bg-primary-foreground/10 px-1.5 py-1 font-mono text-[10px] text-primary-foreground"
          aria-label={`Shortcut: ${move.shortcut ?? "Cmd Enter"}`}
        >
          <CornerDownRight className="h-3 w-3" strokeWidth={1.5} />
          {move.shortcut ?? "⌘↵"}
        </span>
      </button>
    </div>
  );
}
