import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus, Sparkles, Workflow } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { LoopRail } from "@/components/loovi/LoopRail";
import { StatusPill } from "@/components/loovi/StatusPill";
import { DEMO_PROJECTS } from "@/lib/mock/project";
import { STAGE_BY_ID } from "@/lib/loop/stages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Loovi · Project dashboard" },
      {
        name: "description",
        content:
          "All your YouTube experiments at a glance — stage, primary metric, and last activity.",
      },
      { property: "og:title", content: "Loovi · Project dashboard" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppShell
      nextMove={{
        label: "Open Mystery-first short",
        hint: "Resume scene graph review",
        shortcut: "⌘↵",
      }}
    >
      <div className="loovi-grid-bg min-h-full px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <header className="flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Dashboard
            </span>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                Your video experiments
              </h1>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-primary px-3 py-2 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                Start new experiment
              </button>
            </div>
            <p className="max-w-2xl text-[14px] text-muted-foreground">
              Each project is one closed loop — from idea to learning update.
              The rail tells you which stage is next.
            </p>
          </header>

          <ul className="grid gap-4 lg:grid-cols-2">
            {DEMO_PROJECTS.map((project) => {
              const currentStage = STAGE_BY_ID[project.currentStage];
              return (
                <li key={project.id}>
                  <Link
                    to="/workspace"
                    className="loovi-elevation group block rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-strong hover:bg-surface-hover"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                          {project.channel}
                        </span>
                        <span className="truncate text-[15px] font-medium text-foreground">
                          {project.name}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-subtle-foreground transition-colors group-hover:text-foreground"
                        strokeWidth={1.5}
                      />
                    </div>

                    <div className="mt-4">
                      <LoopRail
                        currentStage={project.currentStage}
                        stageStates={project.stageStates}
                        readOnly
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[18px] font-semibold tabular-nums text-foreground">
                          {project.primaryMetricValue}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
                          {project.primaryMetricLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusPill status="REVIEW" />
                        <span className="font-mono text-[10px] text-subtle-foreground">
                          {currentStage.shortLabel}
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}

            {/* Empty-state launchpad — see §4.3 */}
            <li>
              <button
                type="button"
                className="loovi-elevation flex h-full w-full flex-col items-start justify-between gap-6 rounded-xl border border-dashed border-border bg-transparent p-5 text-left transition-colors hover:border-border-strong hover:bg-surface/40"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                    Launchpad
                  </span>
                  <span className="text-[15px] font-medium text-foreground">
                    Start with my channel
                  </span>
                  <span className="text-[13px] text-muted-foreground">
                    Paste a YouTube URL — Loovi reads the channel, drafts a
                    diagnosis, and proposes the first brief.
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[12px]">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 font-medium text-foreground">
                    <Sparkles className="h-3 w-3 text-primary" strokeWidth={1.75} />
                    Start with my channel
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground">
                    <Workflow className="h-3 w-3" strokeWidth={1.75} />
                    Try a demo project
                  </span>
                </div>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </AppShell>
  );
}
