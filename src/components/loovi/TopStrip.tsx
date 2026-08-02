/**
 * TopStrip — 64px header.
 *
 * Two states, so the header never contradicts the page:
 *   - Inside a project (Set up → Results): project name, step chip, LoopRail, metric.
 *   - Home and support pages: back-to-Home control and the page name only.
 *
 * The loop rail lives here and nowhere else, so progress is never shown twice
 * on one screen (NN/g: duplicated chrome makes users re-read the page).
 */
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, Share2, Download, Search } from "lucide-react";
import { LoopRail } from "./LoopRail";
import { StatusPill, type Status } from "./StatusPill";
import { DEMO_PROJECT } from "@/lib/mock/project";
import { STAGE_BY_ID } from "@/lib/loop/stages";
import { HOME, PROJECT_NAV, SUPPORT_NAV, isHomePath, isProjectPath } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { PALETTE_OPEN_EVENT } from "./CommandPalette";
import { HelpTrigger } from "./HelpDrawer";

const STATE_TO_PILL: Record<string, Status> = {
  running: "RUNNING",
  review: "REVIEW",
  approved: "APPROVED",
  failed: "FAILED",
  ready: "GENERATED",
  locked: "GENERATED",
};

function pageTitleFor(pathname: string): string {
  const match = [...PROJECT_NAV, ...SUPPORT_NAV].find(
    (item) => pathname === item.to || pathname.startsWith(item.to + "/"),
  );
  return match?.label ?? HOME.title;
}

export function TopStrip({ className }: { className?: string }) {
  const { location } = useRouterState();
  const onHome = isHomePath(location.pathname);
  const inProject = isProjectPath(location.pathname);

  const project = DEMO_PROJECT;
  const currentStage = STAGE_BY_ID[project.currentStage];
  const currentState =
    project.stageStates.find((s) => s.stage === project.currentStage)?.state ?? "ready";
  const pillStatus = STATE_TO_PILL[currentState] ?? "GENERATED";

  return (
    <header
      role="banner"
      className={cn(
        "loovi-elevation flex h-16 items-center gap-4 border-b border-border bg-surface/90 px-4 backdrop-blur-md",
        className,
      )}
    >
      {/* Left: where am I, and how do I get back */}
      <div className="flex min-w-0 items-center gap-3">
        {!onHome && (
          <Link
            to={HOME.path}
            aria-label={`Back to ${HOME.label}`}
            title={HOME.description}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1.5 text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="text-[12px] font-medium">{HOME.label}</span>
          </Link>
        )}

        <div className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-[13px] font-medium text-foreground">
            {onHome ? HOME.title : inProject ? project.name : pageTitleFor(location.pathname)}
          </span>
          <span className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
            {onHome ? "All projects" : inProject ? project.channel : HOME.label}
          </span>
        </div>

        {inProject && (
          <>
            <span className="hidden h-6 w-px bg-border 2xl:block" />
            <div className="hidden items-center gap-2 2xl:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
                Step {currentStage.index}/9
              </span>
              <span className="text-[12px] text-foreground">{currentStage.label}</span>
              <StatusPill status={pillStatus} />
            </div>
          </>
        )}
      </div>

      {/* Center: loop progress — only meaningful inside a project */}
      <div className="flex min-w-0 flex-1 justify-center">
        {inProject && (
          <div className="hidden w-full max-w-[520px] lg:block">
            <LoopRail currentStage={project.currentStage} stageStates={project.stageStates} />
          </div>
        )}
      </div>

      {/* Right: metric + actions */}
      <div className="flex shrink-0 items-center gap-4">
        {inProject && (
          <>
            <div className="hidden flex-col items-end leading-tight 2xl:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
                {project.primaryMetricLabel}
              </span>
              <span className="flex items-baseline gap-1.5">
                <span className="text-[13px] font-medium text-foreground tabular-nums">
                  {project.primaryMetricValue}
                </span>
                <span className="font-mono text-[10px] text-success">
                  {project.primaryMetricDelta}
                </span>
              </span>
            </div>
            <span className="hidden font-mono text-[10px] text-subtle-foreground 2xl:block">
              Saved {project.lastSavedAt}
            </span>
          </>
        )}

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Open command palette"
            onClick={() => window.dispatchEvent(new Event(PALETTE_OPEN_EVENT))}
            className="hidden items-center gap-2 rounded-md border border-border bg-surface px-2 py-1.5 text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="text-[12px]">Jump to…</span>
            <kbd className="rounded border border-border bg-background px-1 py-px font-mono text-[10px] text-subtle-foreground">
              ⌘K
            </kbd>
          </button>
          <HelpTrigger />
          {inProject && (
            <>
              <button
                type="button"
                aria-label="Share"
                className="rounded-md border border-border bg-surface p-2 text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
              >
                <Share2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Export"
                className="rounded-md border border-border bg-surface p-2 text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
