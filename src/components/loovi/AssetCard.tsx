/**
 * AssetCard — one asset in the media-generation grid.
 * Compact: kind icon, scene ref, status, cost+latency.
 */
import { useState } from "react";
import { ChevronDown, Film, Image as ImageIcon, Mic, Subtitles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DemoAsset } from "@/lib/mock/workspace";
import { formatUsd, routeFor, type GenerationTierId } from "@/lib/model-routing";
import { GenerationStrategyPicker } from "./GenerationStrategyPicker";
import { StatusPill } from "./StatusPill";

const ICON = {
  video: Film,
  image: ImageIcon,
  audio: Mic,
  subtitle: Subtitles,
} as const;

interface AssetCardProps {
  asset: DemoAsset;
  sceneTitle: string;
  durationSec?: number;
  tier?: GenerationTierId;
  onTierChange?: (tier: GenerationTierId) => void;
  className?: string;
}

export function AssetCard({
  asset,
  sceneTitle,
  durationSec = 8,
  tier = "balanced",
  onTierChange,
  className,
}: AssetCardProps) {
  const [open, setOpen] = useState(false);
  const Icon = ICON[asset.kind];
  const routeKind = asset.kind === "audio" ? "audio" : "video";
  const route = routeFor(routeKind, tier);
  return (
    <article
      className={cn(
        "loovi-elevation overflow-hidden rounded-md border border-border bg-surface transition-colors hover:border-border-strong",
        className,
      )}
    >
      <div className="flex items-center gap-3 px-3 py-2.5">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
          <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="truncate text-[12px] text-foreground">{sceneTitle}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
            {asset.kind} · {route.label} · {route.model}
          </span>
        </div>
        <div className="flex flex-col items-end gap-0.5 leading-tight">
          <StatusPill status={asset.status} showLabel={false} />
          <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
            ${asset.costUsd.toFixed(3)} actual
          </span>
        </div>
        {onTierChange && (
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            Override
            <ChevronDown
              className={cn("h-3 w-3 transition-transform", open && "rotate-180")}
              strokeWidth={1.75}
            />
          </button>
        )}
      </div>
      {open && onTierChange && (
        <div className="flex flex-col gap-2 border-t border-border bg-background/40 px-3 py-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[12px] text-foreground">Regenerate this {asset.kind} with</span>
            <span className="font-mono text-[10px] text-subtle-foreground">
              {route.speed} · estimate {formatUsd(route.pricePerSecondUsd * durationSec)}
            </span>
          </div>
          <GenerationStrategyPicker
            kind={routeKind}
            value={tier}
            onChange={onTierChange}
            durationSec={durationSec}
            compact
          />
          <p className="font-mono text-[10px] text-subtle-foreground">
            Exact cost is confirmed before the run. This override applies only to this asset.
          </p>
        </div>
      )}
    </article>
  );
}
