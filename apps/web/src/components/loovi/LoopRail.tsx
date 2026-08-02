/**
 * LoopRail — the always-visible 9-stage production loop.
 * See docs/design-strategy.md §2.2.
 *
 * - role="progressbar" with aria-valuenow = current stage index (1..9)
 * - Collapsible: first-time = expanded labels; after first stage approved =
 *   6px progress strip with hover-to-expand. State persists per user.
 * - Pulse only on the actively-running stage.
 */
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { LOOP_STAGES, type LoopStage, type StageId } from "@/lib/loop/stages";
import type { ProjectStageState } from "@/lib/mock/project";

interface LoopRailProps {
  currentStage: StageId;
  stageStates: { stage: StageId; state: ProjectStageState }[];
  className?: string;
  /** When true, stages render as non-interactive spans (safe inside an <a>). */
  readOnly?: boolean;
}

const COLLAPSED_KEY = "loovi.loopRail.collapsed.v1";

function useRailCollapsed(anyApproved: boolean) {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(COLLAPSED_KEY);
    if (stored === "1") setCollapsed(true);
    else if (stored === "0") setCollapsed(false);
    else if (anyApproved) setCollapsed(true); // first auto-collapse
  }, [anyApproved]);

  function toggle() {
    setCollapsed((c) => {
      const next = !c;
      try {
        window.localStorage.setItem(COLLAPSED_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  return { collapsed, toggle };
}

function useRouterMatchesAStage(stages: LoopStage[], readOnly: boolean) {
  const { location } = useRouterState();
  if (readOnly) return false;
  return stages.some((stage) => {
    if (!location.pathname.startsWith(stage.route)) return false;
    if (!stage.routeSearch) return true;
    return (location.search as { stage?: string }).stage === stage.routeSearch.stage;
  });
}

function stateClasses(state: ProjectStageState, isCurrent: boolean) {
  const base = "transition-colors duration-200";
  if (state === "approved") return `${base} bg-success text-success-foreground`;
  if (state === "running") return `${base} bg-primary text-primary-foreground loovi-pulse`;
  if (state === "review") return `${base} bg-accent text-accent-foreground`;
  if (state === "failed") return `${base} bg-destructive text-destructive-foreground`;
  if (isCurrent) return `${base} bg-surface-elevated text-foreground border border-border-strong`;
  if (state === "ready") return `${base} bg-surface text-muted-foreground border border-border`;
  return `${base} bg-transparent text-subtle-foreground border border-border/60`;
}

function trackClasses(state: ProjectStageState) {
  if (state === "approved") return "bg-success/60";
  if (state === "running") return "bg-gradient-to-r from-success/60 to-primary/60";
  if (state === "review") return "bg-accent/40";
  return "bg-scene-track/50";
}

export function LoopRail({
  currentStage,
  stageStates,
  className,
  readOnly = false,
}: LoopRailProps) {
  const currentIdx = LOOP_STAGES.find((s) => s.id === currentStage)?.index ?? 1;
  const anyApproved = stageStates.some((s) => s.state === "approved");
  const { collapsed, toggle } = useRailCollapsed(anyApproved);

  function getState(stage: StageId): ProjectStageState {
    return stageStates.find((s) => s.stage === stage)?.state ?? "locked";
  }

  const currentStageObj = LOOP_STAGES.find((s) => s.id === currentStage)!;

  return (
    <div
      role="progressbar"
      aria-valuenow={currentIdx}
      aria-valuemin={1}
      aria-valuemax={9}
      aria-label={`Production loop, stage ${currentIdx} of 9: ${currentStageObj.label}`}
      className={cn("group/rail relative", className)}
      data-collapsed={collapsed}
    >
      {/* Collapsed thin strip — expands on hover */}
      {collapsed ? (
        readOnly ? (
          <div
            aria-label={`Loop progress: stage ${currentIdx} of 9`}
            className="flex w-full items-center gap-[3px] py-2"
          >
            {LOOP_STAGES.map((stage) => {
              const st = getState(stage.id);
              return (
                <span
                  key={stage.id}
                  className={cn(
                    "h-1.5 flex-1 rounded-full",
                    trackClasses(st),
                    stage.id === currentStage && "h-2",
                  )}
                />
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            onClick={toggle}
            aria-label="Expand loop rail"
            className="flex w-full items-center gap-[3px] py-2 text-left"
          >
            {LOOP_STAGES.map((stage) => {
              const st = getState(stage.id);
              return (
                <span
                  key={stage.id}
                  className={cn(
                    "h-1.5 flex-1 rounded-full transition-all",
                    trackClasses(st),
                    stage.id === currentStage && "h-2",
                  )}
                />
              );
            })}
          </button>
        )
      ) : (
        <ExpandedRail
          stages={LOOP_STAGES}
          currentStage={currentStage}
          getState={getState}
          onCollapse={toggle}
          readOnly={readOnly}
        />
      )}
    </div>
  );
}

function ExpandedRail({
  stages,
  currentStage,
  getState,
  onCollapse,
  readOnly,
}: {
  stages: LoopStage[];
  currentStage: StageId;
  getState: (s: StageId) => ProjectStageState;
  onCollapse: () => void;
  readOnly: boolean;
}) {
  // The router marks the stage whose URL you are on. When the URL carries no
  // sub-step (bare /workspace), nothing matches — then fall back to the stage
  // the project is on, so the rail always names exactly one "you are here".
  const routerMarksAStage = useRouterMatchesAStage(stages, readOnly);

  return (
    <div className="flex min-w-0 items-center gap-1.5">
      {stages.map((stage, i) => {
        const st = getState(stage.id);
        const isCurrent = stage.id === currentStage;
        const Icon = stage.icon;
        const inner = (
          <>
            <span
              className={cn(
                "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                stateClasses(st, isCurrent),
              )}
            >
              {st === "approved" ? (
                <Check className="h-3 w-3" strokeWidth={2.5} />
              ) : (
                <Icon className="h-3 w-3" strokeWidth={1.75} />
              )}
            </span>
            <span
              className={cn(
                "truncate font-mono text-[10px] uppercase tracking-[0.08em] transition-colors",
                // Nine labels never fit the header, and truncating all of them
                // to three letters helps nobody. Name the stage you are on;
                // the rest are icons with a tooltip.
                isCurrent ? "inline shrink-0" : "hidden",
                isCurrent
                  ? "text-foreground"
                  : st === "approved"
                    ? "text-muted-foreground"
                    : "text-subtle-foreground",
                !readOnly && "group-hover/stage:text-foreground",
              )}
            >
              {stage.shortLabel}
            </span>
          </>
        );
        return (
          <div key={stage.id} className="flex min-w-0 flex-1 items-center gap-1.5">
            {readOnly ? (
              <span
                aria-current={isCurrent ? "step" : undefined}
                className="group/stage flex min-w-0 flex-1 items-center gap-2"
              >
                {inner}
              </span>
            ) : (
              <Link
                to={stage.route}
                search={stage.routeSearch ?? {}}
                aria-label={`Go to ${stage.label} (stage ${stage.index} of 9)`}
                title={`${stage.index}. ${stage.label}`}
                aria-current={!routerMarksAStage && isCurrent ? "step" : undefined}
                className="group/stage flex min-w-0 flex-1 items-center gap-2"
              >
                {inner}
              </Link>
            )}
            {i < stages.length - 1 && (
              // The connector is the only thing here that can afford to give up
              // width, so it is the only thing allowed to shrink.
              <span aria-hidden className={cn("h-px w-3 rounded-full", trackClasses(st))} />
            )}
          </div>
        );
      })}
      {!readOnly && (
        <button
          type="button"
          onClick={onCollapse}
          aria-label="Collapse loop rail"
          className="ml-1 rounded p-1 font-mono text-[10px] text-subtle-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
        >
          ⊟
        </button>
      )}
    </div>
  );
}
