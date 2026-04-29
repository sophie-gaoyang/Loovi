/**
 * SlashMenu — keyboard-first command palette for inserting/regenerating
 * artifact pieces. Phase 2 implements the visual + keyboard scaffolding;
 * actions are wired to console.info for now and become real in Phase 6.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SlashCommand {
  id: string;
  label: string;
  hint: string;
  shortcut?: string;
  onSelect: () => void;
}

interface SlashMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands: SlashCommand[];
  title?: string;
}

export function SlashMenu({
  open,
  onOpenChange,
  commands,
  title = "Insert or regenerate",
}: SlashMenuProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [query, commands]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIdx(0);
    } else {
      // Focus on next tick so the input exists
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIdx]?.onSelect();
      onOpenChange(false);
    } else if (e.key === "Escape") {
      onOpenChange(false);
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-start justify-center bg-background/60 px-4 pt-[18vh] backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="loovi-elevation loovi-modal-shadow w-full max-w-[520px] overflow-hidden rounded-xl border border-border-strong bg-surface-elevated"
      >
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Sparkles className="h-4 w-4 text-primary" strokeWidth={1.75} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKey}
            placeholder={title}
            className="flex-1 bg-transparent text-[14px] text-foreground placeholder:text-subtle-foreground focus:outline-none"
          />
          <span className="font-mono text-[10px] text-subtle-foreground">esc</span>
        </div>
        <ul className="max-h-[320px] overflow-y-auto py-1">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-[13px] text-muted-foreground">
              No commands match "{query}"
            </li>
          ) : (
            filtered.map((cmd, i) => (
              <li key={cmd.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => {
                    cmd.onSelect();
                    onOpenChange(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                    i === activeIdx ? "bg-surface-hover" : "hover:bg-surface-hover/60"
                  )}
                >
                  <span className="flex flex-1 flex-col leading-tight">
                    <span className="text-[13px] text-foreground">{cmd.label}</span>
                    <span className="font-mono text-[10px] text-subtle-foreground">
                      {cmd.hint}
                    </span>
                  </span>
                  {cmd.shortcut && (
                    <span className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {cmd.shortcut}
                    </span>
                  )}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
