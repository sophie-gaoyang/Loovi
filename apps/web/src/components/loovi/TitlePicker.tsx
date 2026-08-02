/**
 * TitlePicker — compact title list for refining a package.
 *
 * One number and the title text. Charts and essays stay out: the preview on
 * the right is how you judge, and "Why this one" carries the reasoning.
 */
import { Check } from "lucide-react";
import type { TitleVariant } from "@/lib/mock/packaging";
import { cn } from "@/lib/utils";

interface TitlePickerProps {
  titles: TitleVariant[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function TitlePicker({ titles, selectedId, onSelect, className }: TitlePickerProps) {
  return (
    <div role="radiogroup" aria-label="Titles" className={cn("flex flex-col gap-1.5", className)}>
      {titles.map((title) => {
        const selected = title.id === selectedId;
        const lift = title.predictedCtr - title.baselineCtr;
        return (
          <button
            key={title.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(title.id)}
            className={cn(
              "group flex items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors",
              selected
                ? "border-primary/60 bg-primary/10"
                : "border-border bg-background hover:border-border-strong hover:bg-surface-hover",
            )}
          >
            <span
              className={cn(
                "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-transparent group-hover:text-subtle-foreground",
              )}
            >
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-medium leading-snug text-foreground">
                {title.text}
              </span>
              <span className="mt-1 flex items-baseline gap-1.5 font-mono text-[11px] tabular-nums">
                <span className="text-foreground">{(title.predictedCtr * 100).toFixed(1)}%</span>
                <span className={lift >= 0 ? "text-success" : "text-destructive"}>
                  {lift >= 0 ? "+" : ""}
                  {(lift * 100).toFixed(1)}pt
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
