import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";
import { MemoryLedgerTable } from "@/components/loovi/MemoryLedgerTable";
import { LookProfileCard } from "@/components/loovi/LookProfileCard";
import { DEMO_CHANNEL_LOOK } from "@/lib/look-shape";
import { DEMO_MEMORY_LEDGER } from "@/lib/mock/memory";
import { DEMO_LEARNINGS } from "@/lib/mock/analytics";

export const Route = createFileRoute("/memory")({
  head: () => ({
    meta: [
      { title: "Loovi · Channel memory" },
      {
        name: "description",
        content:
          "The full channel memory ledger — every learning with its source, weight, and decay.",
      },
      { property: "og:title", content: "Loovi · Channel memory" },
    ],
  }),
  component: MemoryRoute,
});

function MemoryRoute() {
  const total = DEMO_MEMORY_LEDGER.length;
  const newThisLoop = DEMO_LEARNINGS.filter((e) => e.change === "new").length;
  const inReview = DEMO_MEMORY_LEDGER.filter((e) => e.status === "REVIEW").length;
  const persistent = DEMO_MEMORY_LEDGER.filter((e) => e.decayDays === null).length;

  return (
    <AppShell>
      <StageScaffold
        stageId="learning-update"
        eyebrow="Channel memory ledger"
        title="What Loovi has learned about your channel"
        description="The channel Look lives here — visual, voice, and do-nots that carry across videos. Below that, every learning has a source, confidence, and decay window."
      >
        <div className="flex flex-col gap-6">
          <LookProfileCard look={DEMO_CHANNEL_LOOK} variant="full" />

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Total rules" value={total.toString()} />
            <Stat label="New this loop" value={newThisLoop.toString()} accent />
            <Stat label="In review" value={inReview.toString()} />
            <Stat label="Persistent" value={persistent.toString()} />
          </dl>

          <MemoryLedgerTable entries={DEMO_MEMORY_LEDGER} />
        </div>
      </StageScaffold>
    </AppShell>
  );
}

function Stat({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="loovi-elevation flex flex-col gap-1 rounded-xl border border-border bg-surface p-4">
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
        {label}
      </dt>
      <dd
        className={
          accent
            ? "font-mono text-2xl font-medium tabular-nums text-primary"
            : "font-mono text-2xl font-medium tabular-nums text-foreground"
        }
      >
        {value}
      </dd>
    </div>
  );
}
