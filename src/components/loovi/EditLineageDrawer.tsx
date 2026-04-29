/**
 * EditLineageDrawer — full chronological history of who/what changed a field
 * or artifact. AI runs and human edits both appear, color-coded by source.
 * See docs/design-strategy.md §15.
 */
import { Sparkles, PencilLine, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LineageEntry } from "@/lib/mock/workspace";

interface EditLineageDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  entries: LineageEntry[];
  filterField?: string;
}

export function EditLineageDrawer({
  open,
  onOpenChange,
  title,
  entries,
  filterField,
}: EditLineageDrawerProps) {
  if (!open) return null;
  const filtered = filterField
    ? entries.filter((e) => e.field === filterField)
    : entries;

  return (
    <div
      role="dialog"
      aria-label={`Edit lineage for ${title}`}
      className="fixed inset-0 z-50 flex justify-end bg-background/60 backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="loovi-elevation loovi-modal-shadow flex h-full w-full max-w-[440px] flex-col border-l border-border-strong bg-surface-elevated"
      >
        <header className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex flex-col leading-tight">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
              Edit lineage
            </span>
            <h2 className="text-[14px] font-medium text-foreground">{title}</h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close"
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </header>

        <ol className="relative flex-1 overflow-y-auto px-5 py-4">
          <span
            aria-hidden
            className="absolute left-[26px] top-4 bottom-4 w-px bg-border"
          />
          {filtered.map((entry) => (
            <li key={entry.id} className="relative flex gap-4 pb-5 last:pb-0">
              <span
                className={cn(
                  "z-10 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                  entry.actor === "ai"
                    ? "border-primary/60 bg-primary/15 text-primary"
                    : "border-lineage/60 bg-lineage/15 text-lineage"
                )}
              >
                {entry.actor === "ai" ? (
                  <Sparkles className="h-2.5 w-2.5" strokeWidth={2} />
                ) : (
                  <PencilLine className="h-2.5 w-2.5" strokeWidth={2} />
                )}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-medium text-foreground">
                    {entry.actorName}
                  </span>
                  <span className="font-mono text-[10px] text-subtle-foreground">
                    {entry.at}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
                  {entry.field}
                </span>
                <p className="text-[13px] text-muted-foreground">
                  {entry.summary}
                </p>
                {(entry.before || entry.after) && (
                  <div className="mt-2 flex flex-col gap-1.5 rounded-md border border-border bg-background/60 p-2.5">
                    {entry.before && (
                      <p className="text-[12px] text-destructive/90 line-through">
                        {entry.before}
                      </p>
                    )}
                    {entry.after && (
                      <p className="text-[12px] text-success">{entry.after}</p>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
