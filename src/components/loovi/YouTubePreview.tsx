/**
 * YouTubePreview — the package as a viewer will meet it.
 *
 * Creators do not judge a title and a thumbnail separately; they judge the card
 * in the feed. Studio-familiar chrome (avatar, duration, views·age) on Loovi materials.
 */
import { useState, type ReactNode } from "react";
import { Monitor, Smartphone } from "lucide-react";
import type { ThumbnailConcept } from "@/lib/mock/packaging";
import { ThumbnailArt } from "./ThumbnailArt";
import { cn } from "@/lib/utils";

type Surface = "feed" | "phone";

interface YouTubePreviewProps {
  title: string;
  thumbnail: ThumbnailConcept;
  channelName: string;
  subscribers: string;
  duration: string;
  /** Studio-style meta under the title */
  viewsLabel?: string;
  publishedLabel?: string;
  className?: string;
  /** Hide surface toggle — for compact landing embeds */
  surface?: Surface;
  showSurfaceToggle?: boolean;
}

/** Roughly where YouTube stops rendering a title on a phone card. */
const PHONE_TITLE_LIMIT = 46;

export function YouTubePreview({
  title,
  thumbnail,
  channelName,
  subscribers,
  duration,
  viewsLabel = "12K views",
  publishedLabel = "2 days ago",
  className,
  surface: controlledSurface,
  showSurfaceToggle = true,
}: YouTubePreviewProps) {
  const [internalSurface, setSurface] = useState<Surface>("feed");
  const surface = controlledSurface ?? internalSurface;
  const phone = surface === "phone";
  const clipped = phone && title.length > PHONE_TITLE_LIMIT;
  const initials = channelInitials(channelName);

  return (
    <section aria-label="YouTube Home feed preview" className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          {phone ? "Phone card" : "Home feed"}
        </span>
        {showSurfaceToggle && (
          <div
            role="radiogroup"
            aria-label="Preview surface"
            className="inline-flex items-center gap-0.5 rounded-md border border-border bg-background p-0.5"
          >
            <SurfaceButton active={!phone} label="Home feed" onClick={() => setSurface("feed")}>
              <Monitor className="h-3 w-3" strokeWidth={1.75} />
            </SurfaceButton>
            <SurfaceButton active={phone} label="Phone" onClick={() => setSurface("phone")}>
              <Smartphone className="h-3 w-3" strokeWidth={1.75} />
            </SurfaceButton>
          </div>
        )}
      </div>

      <div
        className={cn(
          "rounded-xl border border-border bg-background p-4",
          phone && "flex justify-center",
        )}
      >
        <FeedCard
          title={title}
          thumbnail={thumbnail}
          channelName={channelName}
          subscribers={subscribers}
          duration={duration}
          viewsLabel={viewsLabel}
          publishedLabel={publishedLabel}
          initials={initials}
          phone={phone}
        />
      </div>

      <p className="font-mono text-[10px] leading-relaxed text-subtle-foreground">
        {title.length} characters
        {clipped ? " · trails off on phone cards — first 46 carry the click" : " · as viewers see it on YouTube"}
      </p>
    </section>
  );
}

/** Compact feed card for landing / embeds — no chrome chrome. */
export function YouTubeFeedCard({
  title,
  thumbnail,
  channelName,
  duration,
  viewsLabel = "12K views",
  publishedLabel = "2 days ago",
  className,
}: {
  title: string;
  thumbnail: ThumbnailConcept;
  channelName: string;
  duration: string;
  viewsLabel?: string;
  publishedLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <FeedCard
        title={title}
        thumbnail={thumbnail}
        channelName={channelName}
        subscribers=""
        duration={duration}
        viewsLabel={viewsLabel}
        publishedLabel={publishedLabel}
        initials={channelInitials(channelName)}
        phone={false}
        hideSubs
        size="lg"
      />
    </div>
  );
}

function FeedCard({
  title,
  thumbnail,
  channelName,
  subscribers,
  duration,
  viewsLabel,
  publishedLabel,
  initials,
  phone,
  hideSubs = false,
  size = "md",
}: {
  title: string;
  thumbnail: ThumbnailConcept;
  channelName: string;
  subscribers: string;
  duration: string;
  viewsLabel: string;
  publishedLabel: string;
  initials: string;
  phone: boolean;
  hideSubs?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <div className={cn("flex flex-col gap-2.5", phone && "w-[240px]")}>
      <div className="relative overflow-hidden rounded-lg">
        <ThumbnailArt concept={thumbnail} size={phone ? "sm" : size === "lg" ? "lg" : "md"} />
        <span className="absolute bottom-1.5 right-1.5 rounded bg-black/85 px-1.5 py-0.5 font-mono text-[9px] tabular-nums text-white">
          {duration}
        </span>
      </div>

      <div className="flex gap-2.5">
        <span
          aria-hidden
          className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 font-serif text-[12px] font-semibold text-primary"
        >
          {initials}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <p
            className={cn(
              "line-clamp-2 font-medium leading-snug text-foreground",
              phone ? "text-[13px]" : "text-[14px]",
            )}
          >
            {title}
          </p>
          <p className="text-[12px] text-muted-foreground">
            {channelName}
            {!hideSubs && subscribers ? ` · ${subscribers}` : ""}
          </p>
          <p className="text-[11px] text-subtle-foreground">
            {viewsLabel} · {publishedLabel}
          </p>
        </div>
      </div>
    </div>
  );
}

function channelInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0]![0]! + parts[1]![0]!).toUpperCase();
  return name.slice(0, 2).toUpperCase() || "YT";
}

function SurfaceButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[10px] transition-colors",
        active ? "bg-surface text-foreground" : "text-subtle-foreground hover:text-foreground",
      )}
    >
      {children}
      {label}
    </button>
  );
}
