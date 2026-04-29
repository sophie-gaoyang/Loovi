/**
 * AssetCard — one asset in the media-generation grid.
 * Compact: kind icon, scene ref, status, cost+latency.
 */
import { Film, Image as ImageIcon, Mic, Subtitles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DemoAsset } from "@/lib/mock/workspace";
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
  className?: string;
}

export function AssetCard({ asset, sceneTitle, className }: AssetCardProps) {
  const Icon = ICON[asset.kind];
  return (
    <article
      className={cn(
        "loovi-elevation flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-2.5 transition-colors hover:bg-surface-hover",
        className
      )}
    >
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
        <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="truncate text-[12px] text-foreground">
          {sceneTitle}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
          {asset.kind} · {asset.promptVersion}
        </span>
      </div>
      <div className="flex flex-col items-end gap-0.5 leading-tight">
        <StatusPill status={asset.status} showLabel={false} />
        <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
          ${asset.costUsd.toFixed(3)} · {(asset.latencyMs / 1000).toFixed(1)}s
        </span>
      </div>
    </article>
  );
}
