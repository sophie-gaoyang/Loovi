/**
 * LineageBreadcrumb — a compact trail of artifacts that produced this one.
 * Mono font, lineage hue. See §15 for the full EditLineageDrawer (Phase 2).
 */
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LineageNode {
  label: string;
  kind?: string;
}

interface LineageBreadcrumbProps {
  nodes: LineageNode[];
  className?: string;
}

export function LineageBreadcrumb({ nodes, className }: LineageBreadcrumbProps) {
  return (
    <nav
      aria-label="Artifact lineage"
      className={cn(
        "flex flex-wrap items-center gap-1 font-mono text-[11px] text-muted-foreground",
        className
      )}
    >
      {nodes.map((node, i) => (
        <span key={`${node.label}-${i}`} className="inline-flex items-center gap-1">
          {i > 0 && (
            <ChevronRight
              className="h-3 w-3 text-subtle-foreground"
              strokeWidth={1.5}
              aria-hidden
            />
          )}
          <span className={cn(i === nodes.length - 1 && "text-foreground")}>
            {node.kind && (
              <span className="text-subtle-foreground">{node.kind}/</span>
            )}
            {node.label}
          </span>
        </span>
      ))}
    </nav>
  );
}
