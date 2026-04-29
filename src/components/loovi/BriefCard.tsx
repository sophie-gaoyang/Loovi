/**
 * BriefCard — the brief artifact editor.
 * Each field shows its source (ai/human) with a lineage hue indicator.
 * See docs/design-strategy.md §3.2 + §15.
 */
import { useState } from "react";
import { PencilLine, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BriefField, DemoBrief } from "@/lib/mock/workspace";
import { StatusPill } from "./StatusPill";

interface BriefCardProps {
  brief: DemoBrief;
  className?: string;
  onOpenLineage?: (fieldKey: BriefField["key"]) => void;
}

export function BriefCard({ brief, className, onOpenLineage }: BriefCardProps) {
  const [activeKey, setActiveKey] = useState<BriefField["key"] | null>(null);

  return (
    <article
      aria-label="Creative brief"
      className={cn(
        "loovi-elevation rounded-xl border border-border bg-surface",
        className
      )}
    >
      <header className="flex items-center justify-between border-b border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            Brief
          </span>
          <StatusPill status={brief.status} />
        </div>
        <span className="font-mono text-[10px] text-subtle-foreground">
          {brief.harness.promptVersion}
        </span>
      </header>

      <ul className="divide-y divide-border/60">
        {brief.fields.map((field) => {
          const isActive = activeKey === field.key;
          return (
            <li
              key={field.key}
              className={cn(
                "group/field flex flex-col gap-2 px-5 py-4 transition-colors",
                isActive ? "bg-surface-hover" : "hover:bg-surface-hover/50"
              )}
              onMouseEnter={() => setActiveKey(field.key)}
              onMouseLeave={() => setActiveKey((k) => (k === field.key ? null : k))}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    aria-label={
                      field.source === "ai" ? "AI generated" : "Human edited"
                    }
                    className={cn(
                      "inline-flex h-4 w-4 items-center justify-center rounded-full border",
                      field.source === "ai"
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : "border-lineage/60 bg-lineage/15 text-lineage"
                    )}
                  >
                    {field.source === "ai" ? (
                      <Sparkles className="h-2.5 w-2.5" strokeWidth={2} />
                    ) : (
                      <PencilLine className="h-2.5 w-2.5" strokeWidth={2} />
                    )}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                    {field.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLineage?.(field.key)}
                  className={cn(
                    "rounded px-1.5 py-0.5 font-mono text-[10px] text-subtle-foreground transition-opacity hover:bg-background hover:text-foreground",
                    isActive ? "opacity-100" : "opacity-0 group-hover/field:opacity-100"
                  )}
                >
                  history
                </button>
              </div>
              <p className="text-[14px] leading-relaxed text-foreground">
                {field.value}
              </p>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
