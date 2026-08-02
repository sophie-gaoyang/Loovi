/**
 * HarnessMetadataPanel — the right-rail "this AI artifact's receipts".
 * Bound to the shape of packages/schemas ModelRun (loose for Phase 1).
 * See §3.3 + §15.
 */
import { ArrowUpRight, History, PencilLine } from "lucide-react";
import { StatusPill, type Status } from "./StatusPill";
import { LineageBreadcrumb, type LineageNode } from "./LineageBreadcrumb";
import { cn } from "@/lib/utils";

export interface HarnessMetadata {
  promptVersion: string;
  provider: string;
  model: string;
  evalStatus: Status;
  costUsd: number;
  latencyMs: number;
  humanEditCount: number;
  lineage: LineageNode[];
}

interface HarnessMetadataPanelProps {
  metadata: HarnessMetadata;
  className?: string;
  onInspectPrompt?: () => void;
  onOpenLineage?: () => void;
}

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-2">
      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
        {label}
      </dt>
      <dd className="font-mono text-[12px] text-foreground tabular-nums">
        {value}
      </dd>
    </div>
  );
}

export function HarnessMetadataPanel({
  metadata,
  className,
  onInspectPrompt,
  onOpenLineage,
}: HarnessMetadataPanelProps) {
  return (
    <aside
      aria-label="Harness metadata"
      className={cn(
        "loovi-elevation flex h-full flex-col gap-4 overflow-y-auto border-l border-border bg-surface p-5 pb-24",
        className
      )}
    >
      <header className="flex items-center justify-between">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Harness
        </h3>
        <StatusPill status={metadata.evalStatus} />
      </header>

      <dl className="divide-y divide-border/60">
        <MetaRow label="Prompt" value={metadata.promptVersion} />
        <MetaRow label="Provider" value={metadata.provider} />
        <MetaRow label="Model" value={metadata.model} />
        <MetaRow
          label="Cost"
          value={`$${metadata.costUsd.toFixed(3)}`}
        />
        <MetaRow
          label="Latency"
          value={`${metadata.latencyMs.toLocaleString()} ms`}
        />
        <MetaRow
          label="Human edits"
          value={
            <span className="inline-flex items-center gap-1.5">
              <PencilLine className="h-3 w-3 text-lineage" strokeWidth={1.5} />
              {metadata.humanEditCount}
            </span>
          }
        />
      </dl>

      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Lineage
        </p>
        <LineageBreadcrumb nodes={metadata.lineage} />
      </div>

      <div className="mt-auto flex flex-col gap-2 pt-3">
        <button
          type="button"
          onClick={onInspectPrompt}
          className="inline-flex items-center justify-between rounded-md border border-border bg-surface-elevated px-3 py-2 font-mono text-[11px] text-foreground transition-colors hover:bg-surface-hover"
        >
          <span>Inspect prompt</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={onOpenLineage}
          className="inline-flex items-center justify-between rounded-md border border-border bg-transparent px-3 py-2 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
        >
          <span>Edit lineage</span>
          <History className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </aside>
  );
}
