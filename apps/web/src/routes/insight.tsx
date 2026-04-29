import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Radio } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { HarnessMetadataPanel } from "@/components/loovi/HarnessMetadataPanel";
import { ReactionScrubber } from "@/components/loovi/ReactionScrubber";
import { AnchoredCommentPin } from "@/components/loovi/AnchoredCommentPin";
import { InterviewTranscript } from "@/components/loovi/InterviewTranscript";
import { RecommendedEditCard } from "@/components/loovi/RecommendedEditCard";
import { ConfusionClusterCard } from "@/components/loovi/ConfusionClusterCard";
import { InterviewComposer } from "@/components/loovi/InterviewComposer";
import { DEMO_REACTION_SESSION } from "@/lib/mock/insight";

const REACTION_HARNESS = {
  promptVersion: "react.v2.3",
  provider: "anthropic",
  model: "claude-sonnet-4.5",
  evalStatus: "REVIEW" as const,
  costUsd: 0.087,
  latencyMs: 9_240,
  humanEditCount: 0,
  lineage: [
    { kind: "package", label: "v4.1" },
    { kind: "publish", label: "yt_aB7d" },
    { kind: "react", label: "v2.3" },
  ],
};

export const Route = createFileRoute("/insight")({
  head: () => ({
    meta: [
      { title: "Loovi · Reaction Lab" },
      {
        name: "description",
        content:
          "Viewer reaction analysis, AI-led interview, and frame-precise recommended edits.",
      },
      { property: "og:title", content: "Loovi · Reaction Lab" },
    ],
  }),
  component: InsightRoute,
});

function InsightRoute() {
  const session = DEMO_REACTION_SESSION;
  const [currentT, setCurrentT] = useState(14);
  const [activeClusterId, setActiveClusterId] = useState<string | null>("cl1");

  const sortedComments = useMemo(
    () => [...session.comments].sort((a, b) => a.t - b.t),
    [session.comments],
  );

  const editsCount = session.edits.length;

  return (
    <AppShell
      nextMove={{
        label: `Apply ${editsCount} recommended edits`,
        hint: "Each edit re-runs only the affected scene",
        shortcut: "⌘↵",
      }}
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-[1fr_320px]">
        <section className="flex min-w-0 flex-col overflow-y-auto px-6 py-8 lg:px-10">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
            <header className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                  Stage 8 · Reaction lab
                </span>
                <Link
                  to="/insight/live"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-success/50 hover:text-foreground"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-sm bg-success" />
                  <Radio className="h-3 w-3" strokeWidth={1.75} />
                  Live capture
                </Link>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                What viewers actually felt
              </h1>
              <p className="max-w-2xl text-[14px] text-muted-foreground">
                Retention and sentiment, anchored to the second. Comments and
                interview turns reference timestamps you can scrub to. Every
                recommended edit applies back to a specific scene.
              </p>
            </header>

            {/* Scrubber + summary metrics */}
            <div className="flex flex-col gap-4">
              <ReactionScrubber
                samples={session.samples}
                markers={session.markers}
                durationSec={session.durationSec}
                currentT={currentT}
                onSeek={setCurrentT}
              />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Metric label="Watched" value="64%" />
                <Metric label="Avg sentiment" value="+0.21" />
                <Metric label="Comments" value={session.comments.length.toString()} />
                <Metric label="Edits suggested" value={editsCount.toString()} />
              </div>
            </div>

            {/* Diagnosable clusters — bridge from raw signal to follow-up. */}
            <Section
              eyebrow={`${session.clusters.length} clusters`}
              title="What's worth asking about"
              description="Each cluster aggregates comments, retention deltas, and replays around a single moment. Click to seek; draft a follow-up question to send to the cohort that surfaced it."
            >
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {session.clusters.map((c) => (
                  <ConfusionClusterCard
                    key={c.id}
                    cluster={c}
                    active={c.id === activeClusterId || Math.abs(c.t - currentT) <= c.windowSec}
                    onSeek={(t) => {
                      setCurrentT(t);
                      setActiveClusterId(c.id);
                    }}
                    onDraftQuestion={() => setActiveClusterId(c.id)}
                  />
                ))}
              </div>
            </Section>

            {/* AI interview composer — the question queue with provenance. */}
            <Section
              eyebrow={`${session.questionQueue.length} questions`}
              title="AI interview composer"
              description="The AI drafts questions from clusters. Approve before they're sent to the target cohort. Every question cites the cluster and evidence behind it."
            >
              <InterviewComposer
                questions={session.questionQueue}
                clusters={session.clusters}
                onSeek={setCurrentT}
              />
            </Section>

            {/* Two-column: comments | interview */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Section
                eyebrow={`${sortedComments.length} anchored`}
                title="Viewer comments"
                description="Each pin is a real comment tied to the second it was about."
              >
                <div className="flex flex-col gap-2">
                  {sortedComments.map((c) => (
                    <AnchoredCommentPin
                      key={c.id}
                      comment={c}
                      active={Math.abs(c.t - currentT) <= 1}
                      onSeek={setCurrentT}
                    />
                  ))}
                </div>
              </Section>

              <Section
                eyebrow="AI-led · 8 turns"
                title="Interview transcript"
                description="Cautious framing throughout. Timestamps below each turn jump the scrubber."
              >
                <InterviewTranscript
                  turns={session.transcript}
                  currentT={currentT}
                  onSeek={setCurrentT}
                />
              </Section>
            </div>

            {/* Recommended edits */}
            <Section
              eyebrow={`${editsCount} edits`}
              title="Recommended edits"
              description="Each edit cites the viewer evidence behind it and applies back to a single scene — no full pipeline rerun."
            >
              <div className="flex flex-col gap-3">
                {session.edits.map((edit) => (
                  <RecommendedEditCard key={edit.id} edit={edit} />
                ))}
              </div>
            </Section>
          </div>
        </section>
        <div className="hidden lg:block">
          <HarnessMetadataPanel metadata={REACTION_HARNESS} />
        </div>
      </div>
    </AppShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-md border border-border bg-surface px-3 py-2.5">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
        {label}
      </span>
      <span className="font-mono text-[16px] tabular-nums text-foreground">
        {value}
      </span>
    </div>
  );
}

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <header className="flex flex-col gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          {eyebrow}
        </span>
        <h2 className="text-[18px] font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="max-w-2xl text-[13px] text-muted-foreground">{description}</p>
      </header>
      {children}
    </section>
  );
}
