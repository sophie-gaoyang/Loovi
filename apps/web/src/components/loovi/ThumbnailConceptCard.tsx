/**
 * ThumbnailConceptCard — gradient mock thumbnail at desktop and mobile scale.
 * See docs/design-strategy.md §3.5: every concept must show both sizes
 * because YouTube renders thumbs differently across surfaces.
 */
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ThumbnailConcept } from "@/lib/mock/packaging";

interface Props {
  concept: ThumbnailConcept;
  selected: boolean;
  onSelect: (id: string) => void;
}

function Thumb({
  concept,
  size,
}: {
  concept: ThumbnailConcept;
  size: "desktop" | "mobile";
}) {
  const bg = `linear-gradient(135deg, oklch(0.5 0.16 ${concept.hueA}) 0%, oklch(0.18 0.06 ${concept.hueB}) 100%)`;
  const align =
    concept.textPosition === "left"
      ? "items-start text-left"
      : concept.textPosition === "right"
        ? "items-end text-right"
        : "items-center text-center";
  const dims =
    size === "desktop"
      ? "aspect-video w-full"
      : "aspect-video w-[180px] shrink-0";
  return (
    <div
      role="img"
      aria-label={`${concept.label} thumbnail at ${size} scale`}
      className={cn(
        "loovi-vignette relative flex flex-col justify-center overflow-hidden rounded-md border border-border p-3",
        align,
        dims
      )}
      style={{ background: bg }}
    >
      <span
        className={cn(
          "font-serif font-bold uppercase leading-[0.95] tracking-tight text-foreground drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]",
          size === "desktop" ? "text-[28px]" : "text-[14px]"
        )}
      >
        {concept.text}
      </span>
    </div>
  );
}

export function ThumbnailConceptCard({ concept, selected, onSelect }: Props) {
  return (
    <article
      className={cn(
        "loovi-elevation flex flex-col gap-3 rounded-xl border bg-surface p-4 transition-all",
        selected
          ? "border-primary/60 ring-1 ring-primary/30"
          : "border-border hover:border-border-strong hover:bg-surface-hover"
      )}
    >
      <header className="flex items-center justify-between gap-3">
        <div className="flex flex-col leading-tight">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Concept
          </span>
          <span className="text-[13px] font-medium text-foreground">
            {concept.label}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onSelect(concept.id)}
          aria-pressed={selected}
          className={cn(
            "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
            selected
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background text-subtle-foreground hover:border-border-strong hover:text-foreground"
          )}
        >
          <Check className="h-3 w-3" strokeWidth={2.5} />
        </button>
      </header>

      <Thumb concept={concept} size="desktop" />

      <div className="flex items-center gap-3">
        <Thumb concept={concept} size="mobile" />
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Mobile preview
          </span>
          <span className="font-mono text-[11px] text-foreground tabular-nums">
            +{(concept.predictedCtrLift * 100).toFixed(1)}pt CTR
          </span>
          <span className="text-[11px] leading-snug text-muted-foreground">
            {concept.reasoning}
          </span>
        </div>
      </div>
    </article>
  );
}
