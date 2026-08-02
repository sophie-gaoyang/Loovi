/**
 * ThumbnailStrip — three thumbs in a row, image-first.
 *
 * Size proof lives in the pinned YouTube preview (home feed / phone), not
 * duplicated inside every option. Selection here is visual and fast.
 */
import { Check } from "lucide-react";
import type { ThumbnailConcept } from "@/lib/mock/packaging";
import { ThumbnailArt } from "./ThumbnailArt";
import { cn } from "@/lib/utils";

interface ThumbnailStripProps {
  thumbnails: ThumbnailConcept[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function ThumbnailStrip({
  thumbnails,
  selectedId,
  onSelect,
  className,
}: ThumbnailStripProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Thumbnails"
      className={cn("grid grid-cols-3 gap-2", className)}
    >
      {thumbnails.map((concept) => {
        const selected = concept.id === selectedId;
        return (
          <button
            key={concept.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${concept.label} — +${(concept.predictedCtrLift * 100).toFixed(1)}pt CTR`}
            title={concept.label}
            onClick={() => onSelect(concept.id)}
            className={cn(
              "group relative flex min-w-0 flex-col overflow-hidden rounded-lg border text-left transition-all",
              selected
                ? "border-primary/60 ring-1 ring-primary/30"
                : "border-border hover:border-border-strong",
            )}
          >
            <ThumbnailArt concept={concept} size="xs" />
            <span
              className={cn(
                "absolute right-1.5 top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/80 bg-background/80 text-transparent backdrop-blur group-hover:text-subtle-foreground",
              )}
            >
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span className="flex flex-col gap-0.5 px-2.5 py-2">
              <span className="truncate text-[11px] font-medium text-foreground">
                {concept.label}
              </span>
              <span className="font-mono text-[10px] tabular-nums text-success">
                +{(concept.predictedCtrLift * 100).toFixed(1)}pt
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
