/**
 * PackageCard — one title bound to one thumbnail, chosen as a unit.
 * Three of these are the whole decision on Titles & thumbs; everything else on
 * that screen is a refinement of the one you pick here.
 */
import { Check, Sparkles } from "lucide-react";
import {
  CHANNEL_BASELINE_CTR,
  predictedCtrFor,
  titleById,
  thumbnailById,
  type PackageOption,
} from "@/lib/mock/packaging";
import { ThumbnailArt } from "./ThumbnailArt";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  option: PackageOption;
  selected: boolean;
  onSelect: (option: PackageOption) => void;
}

export function PackageCard({ option, selected, onSelect }: PackageCardProps) {
  const title = titleById(option.titleId);
  const thumbnail = thumbnailById(option.thumbnailId);
  const ctr = predictedCtrFor(option.titleId, option.thumbnailId);
  const lift = ctr - CHANNEL_BASELINE_CTR;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(option)}
      className={cn(
        "loovi-elevation group flex min-w-0 flex-col overflow-hidden rounded-xl border text-left transition-all",
        selected
          ? "border-primary/60 bg-surface ring-1 ring-primary/30"
          : "border-border bg-surface hover:border-border-strong hover:bg-surface-hover",
      )}
    >
      <ThumbnailArt concept={thumbnail} size="sm" />

      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            {option.recommended && <Sparkles className="h-3 w-3 text-primary" strokeWidth={2} />}
            {option.recommended ? "Recommended" : option.label}
          </span>
          <span
            className={cn(
              "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
              selected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-transparent group-hover:text-subtle-foreground",
            )}
          >
            <Check className="h-3 w-3" strokeWidth={2.5} />
          </span>
        </div>

        <p className="line-clamp-2 text-[13px] font-medium leading-snug text-foreground">
          {title.text}
        </p>

        <p className="flex items-baseline gap-1.5 font-mono text-[11px] tabular-nums">
          <span className="text-foreground">{(ctr * 100).toFixed(1)}% CTR</span>
          <span className="text-success">+{(lift * 100).toFixed(1)}pt</span>
        </p>

        <p className="text-[12px] leading-snug text-muted-foreground">{option.why}</p>
      </div>
    </button>
  );
}
