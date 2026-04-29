/**
 * ChannelSnapshotCard — what Loovi reads from the channel after paste.
 * See docs/design-strategy.md §3.1 + §4.3.
 */
import { ArrowRight, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChannelSnapshot } from "@/lib/mock/intake";

interface Props {
  channel: ChannelSnapshot;
  className?: string;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </span>
      <span className="text-[14px] text-foreground">{value}</span>
    </div>
  );
}

export function ChannelSnapshotCard({ channel, className }: Props) {
  return (
    <article
      className={cn(
        "loovi-elevation rounded-xl border border-border bg-surface p-5",
        className
      )}
    >
      <header className="flex items-center gap-3 border-b border-border pb-4">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-destructive/30 to-destructive/10 text-destructive">
          <Youtube className="h-4 w-4" strokeWidth={1.75} />
        </span>
        <div className="flex flex-1 flex-col leading-tight">
          <span className="text-[14px] font-medium text-foreground">
            {channel.name}
          </span>
          <span className="font-mono text-[11px] text-subtle-foreground">
            {channel.handle} · {channel.subscribers} subs · {channel.niche}
          </span>
        </div>
        <ArrowRight className="h-4 w-4 text-subtle-foreground" strokeWidth={1.5} />
      </header>
      <dl className="grid gap-4 pt-4 sm:grid-cols-2">
        <Stat label="Baseline 30s retention" value={channel.baselineRetention} />
        <Stat label="Recent trend" value={channel.recentDropoff} />
        <div className="sm:col-span-2 flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Strongest pattern
          </span>
          <span className="text-[13px] text-foreground">{channel.topPattern}</span>
        </div>
        <div className="sm:col-span-2 flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Weakest stage
          </span>
          <span className="text-[13px] text-foreground">{channel.weakestStage}</span>
        </div>
      </dl>
    </article>
  );
}
