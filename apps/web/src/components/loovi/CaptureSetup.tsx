/**
 * CaptureSetup — first job on Viewer test.
 *
 * Explains realtime reaction capture with real viewers, then asks for an
 * explicit Approve (session plan) or Start (open the live room).
 */
import { Check, Radio, Users, Eye, MessageSquare } from "lucide-react";
import { RetentionSpark } from "@/components/loovi/RetentionSpark";
import { cn } from "@/lib/utils";
import { fmtTime } from "@/lib/mock/insight";

export type CaptureStatus = "planned" | "approved" | "done";

interface CaptureSetupProps {
  videoTitle: string;
  durationSec: number;
  status: CaptureStatus;
  viewerTarget?: number;
  onApprove: () => void;
  onStart: () => void;
  onUseSample: () => void;
}

const WHAT_YOU_GET = [
  {
    icon: Eye,
    label: "Retention as it happens",
    text: "Second-by-second watch curve while people are still in the room.",
  },
  {
    icon: Users,
    label: "Who dropped, who stayed",
    text: "Joins, exits, and replays tagged to cohort (mobile, first-48h, subs).",
  },
  {
    icon: MessageSquare,
    label: "Live comments & reactions",
    text: "Anchored to the exact second — so the interview asks about real moments.",
  },
];

export function CaptureSetup({
  videoTitle,
  durationSec,
  status,
  viewerTarget = 8,
  onApprove,
  onStart,
  onUseSample,
}: CaptureSetupProps) {
  const ready = status === "approved" || status === "done";

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            Step 1 · Capture
          </span>
          <span className="font-mono text-[10px] text-subtle-foreground">
            Sample session available
          </span>
        </div>
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
          Catch what loses people — while they’re watching
        </h1>
        <p className="text-[14px] text-muted-foreground">
          Invite a small cohort to watch this cut. Loovi records retention, drops, replays, and
          comments as they happen — so the interview and fixes that follow are built from this
          session, not a generic checklist.
        </p>
      </header>

      <div
        className={cn(
          "loovi-elevation flex flex-col gap-4 rounded-xl border bg-surface p-5",
          status === "done" ? "border-success/40" : "border-border",
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Session plan
            </span>
            <p className="truncate text-[15px] font-medium text-foreground">{videoTitle}</p>
          </div>
          <StatusChip status={status} />
        </div>

        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Viewers" value={`${viewerTarget} invited`} />
          <Stat label="Length" value={fmtTime(durationSec)} />
          <Stat label="Mode" value="Realtime · synced" />
        </dl>

        <div className="flex flex-wrap gap-2">
          {status !== "done" && (
            <>
              {!ready && (
                <button
                  type="button"
                  onClick={onApprove}
                  className="inline-flex items-center gap-1.5 rounded-md border border-success/40 bg-success/10 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-success transition-colors hover:bg-success/20"
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Approve session
                </button>
              )}
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-1.5 rounded-md border border-primary/60 bg-primary px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-primary-foreground transition-colors hover:bg-primary-glow"
              >
                <Radio className="h-3.5 w-3.5" strokeWidth={1.75} />
                {ready ? "Start live capture" : "Start without approving"}
              </button>
            </>
          )}
          {status === "done" && (
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              <Radio className="h-3.5 w-3.5" strokeWidth={1.75} />
              Re-open live room
            </button>
          )}
        </div>
      </div>

      {status === "done" && (
        <RetentionSpark
          drop={{ at: 0.24, label: "Drop · jargon at 0:14" }}
          caption="From this session — as in YouTube Studio retention"
        />
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-[15px] font-semibold tracking-tight text-foreground">
          What you walk away with
        </h2>
        <ul className="flex flex-col gap-2">
          {WHAT_YOU_GET.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className="flex gap-3 rounded-lg border border-border/80 bg-surface/40 px-4 py-3"
              >
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-subtle-foreground"
                  strokeWidth={1.75}
                />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-[13px] font-medium text-foreground">{item.label}</span>
                  <span className="text-[13px] text-muted-foreground">{item.text}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {status !== "done" && (
        <p className="text-[13px] text-muted-foreground">
          Exploring the flow?{" "}
          <button
            type="button"
            onClick={onUseSample}
            className="font-medium text-foreground underline-offset-2 hover:underline"
          >
            Load the sample session
          </button>{" "}
          and jump to the interview with session evidence already in place.
        </p>
      )}
    </div>
  );
}

function StatusChip({ status }: { status: CaptureStatus }) {
  const meta =
    status === "done"
      ? { label: "Captured", tone: "text-success border-success/30 bg-success/10" }
      : status === "approved"
        ? { label: "Approved · ready", tone: "text-primary border-primary/30 bg-primary/10" }
        : { label: "Needs approve", tone: "text-warning border-warning/30 bg-warning/10" };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em]",
        meta.tone,
      )}
    >
      {meta.label}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-md border border-border bg-background/50 px-3 py-2">
      <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </dt>
      <dd className="font-mono text-[12px] text-foreground">{value}</dd>
    </div>
  );
}
