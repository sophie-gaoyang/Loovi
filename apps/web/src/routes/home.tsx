/**
 * /home — the project list (workspace entry).
 * Marketing lives at `/`. Demo handoff: `?from=landing` or `?from=tour`.
 */
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Plus, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/loovi/AppShell";
import { StatusPill, type Status } from "@/components/loovi/StatusPill";
import { BRAND_TAGLINE, TOUR_CTA } from "@/lib/brand";
import { DEMO_PROJECTS, type DemoProject } from "@/lib/mock/project";
import { LOOP_STAGES, STAGE_BY_ID } from "@/lib/loop/stages";
import { cn } from "@/lib/utils";

type HomeSearch = {
  from?: "landing" | "tour";
};

export const Route = createFileRoute("/home")({
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const from = search.from;
    if (from === "landing" || from === "tour") return { from };
    return {};
  },
  head: () => ({
    meta: [
      { title: "Loovi · Your video projects" },
      {
        name: "description",
        content: "Every video you're making with Loovi — which step it's on and what to do next.",
      },
      { property: "og:title", content: "Loovi · Your video projects" },
    ],
  }),
  component: Home,
});

const STATE_COPY: Record<string, { label: string; pill: Status }> = {
  review: { label: "Waiting for your review", pill: "REVIEW" },
  running: { label: "Generating now", pill: "RUNNING" },
  approved: { label: "Approved", pill: "APPROVED" },
  failed: { label: "Needs a fix", pill: "FAILED" },
  ready: { label: "Ready to start", pill: "GENERATED" },
  locked: { label: "Not started", pill: "GENERATED" },
};

function Home() {
  const navigate = useNavigate();
  const { from } = Route.useSearch();
  const projects = DEMO_PROJECTS;
  const active = projects[0];
  const fromEntry = from === "landing" || from === "tour";

  return (
    <AppShell
      nextMove={
        active
          ? {
              label: fromEntry ? "Continue the demo" : `Continue ${active.name}`,
              hint: `Step ${STAGE_BY_ID[active.currentStage].index} · ${STAGE_BY_ID[active.currentStage].label}`,
              shortcut: "⌘↵",
              onClick: () => navigate({ to: "/workspace" }),
            }
          : {
              label: "Start with my channel",
              hint: "Takes about a minute",
              shortcut: "⌘↵",
              onClick: () => navigate({ to: "/intake" }),
            }
      }
    >
      <div className="loovi-grid-bg min-h-full px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">
          {fromEntry && <DemoHandoffBanner source={from!} />}

          {projects.length > 0 ? (
            <>
              <header className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground">
                    Your video projects
                  </h1>
                  <p className="max-w-xl text-[14px] text-muted-foreground">
                    Pick up where you left off. Each project has five jobs in the sidebar — set up,
                    make the video, titles &amp; thumbs, viewer test, results. The top rail shows
                    nine finer stages inside those jobs.
                  </p>
                </div>
                <Link
                  to="/intake"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  New project
                </Link>
              </header>

              <ul className="flex flex-col gap-4">
                {projects.map((project, i) => (
                  <li key={project.id}>
                    <ProjectCard project={project} highlight={fromEntry && i === 0} />
                  </li>
                ))}
              </ul>

              <p className="text-[13px] text-muted-foreground">
                New to Loovi?{" "}
                <Link to="/" className="text-primary underline-offset-4 hover:underline">
                  See why Loovi
                </Link>
                {" · "}
                <Link to="/guide" className="text-primary underline-offset-4 hover:underline">
                  {TOUR_CTA.longLabel}
                </Link>{" "}
                — or press{" "}
                <kbd className="rounded border border-border px-1 font-mono text-[11px]">?</kbd> for
                help on any page.
              </p>
            </>
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </AppShell>
  );
}

function DemoHandoffBanner({ source }: { source: "landing" | "tour" }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div
      role="status"
      className="loovi-rise flex flex-wrap items-start justify-between gap-3 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3.5"
    >
      <div className="flex min-w-0 flex-col gap-1">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
          {source === "tour" ? "Quick tour → sample project" : "From the landing page"}
        </span>
        <p className="text-[14px] font-medium text-foreground">
          You’re in the Loovi sample project — open the card below to continue the loop.
        </p>
        <p className="text-[12px] text-muted-foreground">{BRAND_TAGLINE}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link
          to="/workspace"
          className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-primary px-3 py-2 text-[12px] font-medium text-primary-foreground hover:bg-primary/90"
        >
          Continue
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </Link>
        <button
          type="button"
          aria-label="Dismiss"
          onClick={() => setOpen(false)}
          className="rounded-md p-1.5 text-subtle-foreground hover:bg-surface-hover hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  highlight = false,
}: {
  project: DemoProject;
  highlight?: boolean;
}) {
  const stage = STAGE_BY_ID[project.currentStage];
  const state = project.stageStates.find((s) => s.stage === project.currentStage)?.state ?? "ready";
  const copy = STATE_COPY[state] ?? STATE_COPY.ready;
  const done = project.stageStates.filter((s) => s.state === "approved").length;

  return (
    <Link
      to="/workspace"
      className={cn(
        "loovi-elevation-lg group flex flex-col gap-5 rounded-2xl border bg-surface p-6 transition-all hover:-translate-y-0.5",
        highlight
          ? "border-primary/50 ring-2 ring-primary/20"
          : "border-border hover:border-border-strong",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          {highlight && (
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
            Start here · sample
          </span>
          )}
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Channel · {project.channel}
          </span>
          <span className="truncate text-[17px] font-medium text-foreground">{project.name}</span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-md border border-border-strong bg-primary px-3 py-2 text-[13px] font-medium text-primary-foreground transition-colors group-hover:bg-primary/90">
          Continue
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-medium text-foreground">
            Step {stage.index} of {LOOP_STAGES.length} · {stage.label}
          </span>
          <StatusPill status={copy.pill} />
          <span className="font-mono text-[10px] text-subtle-foreground">{copy.label}</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={stage.index}
          aria-valuemin={1}
          aria-valuemax={LOOP_STAGES.length}
          aria-label={`Step ${stage.index} of ${LOOP_STAGES.length}: ${stage.label}`}
          className="flex items-center gap-1"
        >
          {LOOP_STAGES.map((s) => (
            <span
              key={s.id}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                s.index < stage.index
                  ? "bg-success/70"
                  : s.index === stage.index
                    ? "bg-primary"
                    : "bg-scene-track/50",
              )}
            />
          ))}
        </div>
        <span className="font-mono text-[10px] text-subtle-foreground">
          {done} of {LOOP_STAGES.length} steps approved
        </span>
      </div>

      <div className="flex items-baseline gap-2 border-t border-border pt-4">
        <span className="text-[18px] font-semibold tabular-nums text-foreground">
          {project.primaryMetricValue}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
          {project.primaryMetricLabel}
        </span>
        <span className="font-mono text-[10px] text-success">{project.primaryMetricDelta}</span>
      </div>
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="loovi-elevation mx-auto flex max-w-xl flex-col items-start gap-5 rounded-xl border border-border bg-surface p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Make your first video with Loovi
        </h1>
        <p className="text-[14px] leading-relaxed text-muted-foreground">
          Paste your YouTube channel. Loovi reads how your videos perform, then helps you plan,
          package, and test one new video — and tells you afterwards whether it beat your usual
          numbers.
        </p>
      </div>
      <Link
        to="/intake"
        className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
        Start with my channel
      </Link>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <Link
          to="/guide"
          className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
          Or take the 2–3 min tour
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
        >
          See why Loovi
        </Link>
      </div>
    </div>
  );
}
