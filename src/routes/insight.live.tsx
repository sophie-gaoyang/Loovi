/**
 * /insight/live — time-synced viewer reaction CAPTURE session.
 *
 * Where /insight shows the *analyzed* result, this surface shows what's
 * happening *right now* during a capture window:
 *   - ticking playhead following session time
 *   - retention curve being drawn second by second
 *   - live event stream (joins, drops, replays, comments, reactions)
 *   - aggregate counters (watching · avg sentiment · drops · replays)
 *
 * Per docs/design-strategy.md §3.7. All data is mocked deterministically;
 * the only stateful concern is the local timer.
 */
import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Pause,
  Play,
  Radio,
  ArrowLeft,
  MessageSquare,
  Repeat,
  TrendingDown,
  UserPlus,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AppShell } from "@/components/loovi/AppShell";
import { ReactionScrubber } from "@/components/loovi/ReactionScrubber";
import { DEMO_REACTION_SESSION, fmtTime } from "@/lib/mock/insight";

export const Route = createFileRoute("/insight/live")({
  head: () => ({
    meta: [
      { title: "Loovi · Live capture" },
      {
        name: "description",
        content:
          "Time-synced viewer reaction capture — live retention, sentiment, and event stream as the session unfolds.",
      },
      { property: "og:title", content: "Loovi · Live capture" },
    ],
  }),
  component: LiveCaptureRoute,
});

type LiveEvent = {
  id: string;
  t: number;
  kind: "join" | "drop" | "replay" | "comment" | "reaction";
  who: string;
  text: string;
};

/** Deterministic synthetic event stream so SSR === CSR. */
function buildEvents(durationSec: number): LiveEvent[] {
  const seeds: Array<Omit<LiveEvent, "id">> = [
    { t: 2, kind: "join", who: "@mira_k", text: "Joined · mobile · non-sub" },
    { t: 4, kind: "join", who: "@nora.p", text: "Joined · desktop · subscriber" },
    { t: 7, kind: "reaction", who: "@hellofred", text: "👍 at 0:07 — opener" },
    { t: 12, kind: "drop", who: "@dustin", text: "Paused at 0:12, scrubbed back to 0:08" },
    { t: 14, kind: "comment", who: "@mira_k", text: '"isn\'t that just the moon reflecting?"' },
    { t: 15, kind: "drop", who: "@dustin", text: "Exited at 0:15 — cohort: mobile" },
    { t: 18, kind: "join", who: "@ravi.m", text: "Joined · mobile · first-48h" },
    { t: 22, kind: "reaction", who: "@nora.p", text: "💡 at 0:22 — explanation lands" },
    { t: 27, kind: "replay", who: "@nora.p", text: "Replayed 0:25–0:29 (glowing footprint)" },
    { t: 28, kind: "replay", who: "@hellofred", text: "Replayed 0:25–0:30 (glowing footprint)" },
    { t: 31, kind: "comment", who: "@nora.p", text: '"rewatched the reveal three times"' },
    { t: 36, kind: "join", who: "@asha.v", text: "Joined · desktop · subscriber" },
    { t: 41, kind: "reaction", who: "@hellofred", text: "🔥 at 0:41 — aerial coast" },
    { t: 44, kind: "comment", who: "@hellofred", text: '"the aerial shot is everything"' },
    { t: 50, kind: "drop", who: "@ravi.m", text: "Exited at 0:50 — cohort: first-48h" },
    { t: 52, kind: "comment", who: "@ravi.m", text: '"ending felt abrupt"' },
  ];
  return seeds.filter((s) => s.t <= durationSec).map((s, i) => ({ ...s, id: `ev-${i}` }));
}

const EVENT_META: Record<
  LiveEvent["kind"],
  { label: string; icon: typeof MessageSquare; tone: string }
> = {
  join: {
    label: "JOIN",
    icon: UserPlus,
    tone: "text-muted-foreground border-border bg-background",
  },
  drop: {
    label: "DROP",
    icon: TrendingDown,
    tone: "text-destructive border-destructive/30 bg-destructive/10",
  },
  replay: { label: "REPLAY", icon: Repeat, tone: "text-primary border-primary/30 bg-primary/10" },
  comment: {
    label: "COMMENT",
    icon: MessageSquare,
    tone: "text-foreground border-border-strong bg-surface-elevated",
  },
  reaction: {
    label: "REACT",
    icon: Sparkles,
    tone: "text-success border-success/30 bg-success/10",
  },
};

function LiveCaptureRoute() {
  const navigate = useNavigate();
  const session = DEMO_REACTION_SESSION;
  const events = useMemo(() => buildEvents(session.durationSec), [session.durationSec]);

  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  // Ticking timer — only on client to avoid SSR drift.
  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!playing || !hydrated) return;
    const id = window.setInterval(() => {
      setT((prev) => {
        if (prev >= session.durationSec) return prev;
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, hydrated, session.durationSec]);

  const visibleSamples = useMemo(
    () => session.samples.filter((s) => s.t <= Math.max(t, 1)),
    [session.samples, t],
  );
  const visibleEvents = useMemo(
    () =>
      events
        .filter((e) => e.t <= t)
        .slice()
        .reverse(),
    [events, t],
  );

  const watching = useMemo(() => {
    const joins = events.filter((e) => e.kind === "join" && e.t <= t).length;
    const drops = events.filter((e) => e.kind === "drop" && e.t <= t).length;
    return Math.max(0, joins - drops);
  }, [events, t]);

  const replays = visibleEvents.filter((e) => e.kind === "replay").length;
  const drops = visibleEvents.filter((e) => e.kind === "drop").length;
  const liveSentiment = visibleSamples.length
    ? visibleSamples[visibleSamples.length - 1].sentiment
    : 0;

  return (
    <AppShell
      nextMove={{
        label: "Close session → Interview",
        hint: "Turn this capture into follow-up questions you control",
        shortcut: "⌘↵",
        onClick: () => navigate({ to: "/insight", search: { step: "interview" } }),
      }}
    >
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8 lg:px-10">
        <header className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <Link
              to="/insight"
              search={{ step: "capture" }}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3 w-3" strokeWidth={1.75} />
              Back to Viewer test
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-success/40 bg-success/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-success">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-sm bg-success" />
              <Radio className="h-3 w-3" strokeWidth={1.75} />
              Capturing · live
            </span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Live reaction capture
          </h1>
          <p className="max-w-2xl text-[14px] text-muted-foreground">
            Watch retention draw second by second while joins, drops, replays, and comments stream
            in. Close the session when you’ve seen enough — Loovi turns those moments into interview
            questions you approve before anyone sees them.
          </p>
        </header>

        {/* Live counters */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Counter label="Watching now" value={watching.toString()} live />
          <Counter
            label="Live sentiment"
            value={`${liveSentiment >= 0 ? "+" : ""}${liveSentiment.toFixed(2)}`}
          />
          <Counter label="Replays" value={replays.toString()} />
          <Counter label="Drops" value={drops.toString()} />
        </div>

        {/* Live scrubber — same component, partial samples */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-sm bg-success" />
              Live trace · {visibleSamples.length}/{session.samples.length} samples
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] tabular-nums text-foreground">
                {fmtTime(t)}{" "}
                <span className="text-subtle-foreground">/ {fmtTime(session.durationSec)}</span>
              </span>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-pressed={playing}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors",
                  playing
                    ? "border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground"
                    : "border-primary/60 bg-primary text-primary-foreground hover:bg-primary-glow",
                )}
              >
                {playing ? (
                  <>
                    <Pause className="h-3 w-3" strokeWidth={1.75} /> Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" strokeWidth={1.75} /> Resume
                  </>
                )}
              </button>
            </div>
          </div>
          <ReactionScrubber
            samples={visibleSamples.length ? visibleSamples : session.samples.slice(0, 1)}
            markers={session.markers.filter((m) => m.t <= t)}
            durationSec={session.durationSec}
            currentT={t}
            onSeek={(next) => {
              setPlaying(false);
              setT(next);
            }}
          />
        </div>

        {/* Event stream */}
        <section className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[18px] font-semibold tracking-tight text-foreground">
              Event stream
            </h2>
            <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
              {visibleEvents.length} event{visibleEvents.length === 1 ? "" : "s"} · most recent
              first
            </span>
          </div>
          {visibleEvents.length === 0 ? (
            <div className="rounded-md border border-dashed border-border bg-surface px-4 py-8 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-subtle-foreground">
              No events yet · waiting for first viewer
            </div>
          ) : (
            <ol className="loovi-elevation flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
              {visibleEvents.map((ev) => {
                const meta = EVENT_META[ev.kind];
                const Icon = meta.icon;
                return (
                  <li
                    key={ev.id}
                    className="grid grid-cols-[64px_1fr_auto] items-center gap-3 px-4 py-2.5 text-[13px]"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-subtle-foreground">
                      {fmtTime(ev.t)}
                    </span>
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
                          meta.tone,
                        )}
                      >
                        <Icon className="h-3 w-3" strokeWidth={1.75} />
                        {meta.label}
                      </span>
                      <span className="truncate text-foreground">{ev.text}</span>
                    </div>
                    <span className="font-mono text-[10px] text-subtle-foreground">{ev.who}</span>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </section>
    </AppShell>
  );
}

function Counter({ label, value, live }: { label: string; value: string; live?: boolean }) {
  return (
    <div className="flex flex-col gap-1 rounded-md border border-border bg-surface px-3 py-2.5">
      <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
        {live && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-sm bg-success" />}
        {label}
      </span>
      <span className="font-mono text-[20px] tabular-nums text-foreground">{value}</span>
    </div>
  );
}
