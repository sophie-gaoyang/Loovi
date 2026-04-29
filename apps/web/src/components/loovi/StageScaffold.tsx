/**
 * StageScaffold — used by Phase 1 stub routes to demonstrate that the shell,
 * loop rail, and next-move bar all work before the real artifacts arrive.
 *
 * Phase 2+ replaces this per-route with the real artifact editors.
 */
import { type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { STAGE_BY_ID, type StageId } from "@/lib/loop/stages";
import { StatusPill, type Status } from "./StatusPill";

interface StageScaffoldProps {
  stageId: StageId;
  eyebrow?: string;
  title: string;
  description: string;
  status?: Status;
  children?: ReactNode;
  className?: string;
}

export function StageScaffold({
  stageId,
  eyebrow,
  title,
  description,
  status = "GENERATED",
  children,
  className,
}: StageScaffoldProps) {
  const stage = STAGE_BY_ID[stageId];
  const Icon = stage.icon;
  return (
    <div
      className={cn(
        "loovi-grid-bg relative min-h-full px-6 py-10 lg:px-10",
        className
      )}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface text-primary">
              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Stage {stage.index} · {eyebrow ?? stage.label}
            </span>
            <StatusPill status={status} />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="max-w-2xl text-[15px] text-muted-foreground">
            {description}
          </p>
        </header>

        {children ?? (
          <div className="loovi-elevation rounded-xl border border-border bg-surface p-8">
            <div className="flex flex-col items-start gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                <Sparkles className="h-3 w-3 text-primary" strokeWidth={1.5} />
                Coming online in Phase 2
              </span>
              <p className="text-[14px] text-muted-foreground">
                The shell, loop rail, and next-move are wired. The artifact
                editor for this stage lands in the next phase.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
