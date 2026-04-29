/**
 * MemoryLedgerTable — Phase 7.
 *
 * Full historical channel memory record. Filterable by memory type.
 * Per row: type, rule, source/provenance, confidence bar, reinforced count,
 * decay window, introduced-at, status. Designed as a serious epistemic
 * record (per design strategy §3.8) — not a gamified counter.
 */
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusPill } from "./StatusPill";
import {
  type HistoricalLearning,
  MEMORY_TYPE_FILTERS,
} from "@/lib/mock/memory";
import { MEMORY_LABEL, type MemoryType } from "@/lib/mock/analytics";

interface Props {
  entries: HistoricalLearning[];
}

const TYPE_TONE: Record<MemoryType, string> = {
  channel:     "border-primary/30 bg-primary/10 text-primary",
  audience:    "border-accent/30 bg-accent/10 text-accent-foreground",
  creative:    "border-warning/30 bg-warning/10 text-warning",
  operational: "border-success/30 bg-success/10 text-success",
};

export function MemoryLedgerTable({ entries }: Props) {
  const [filter, setFilter] = useState<MemoryType | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (filter !== "all" && e.type !== filter) return false;
      if (!q) return true;
      return (
        e.rule.toLowerCase().includes(q) ||
        e.source.toLowerCase().includes(q) ||
        e.sourceProject.toLowerCase().includes(q)
      );
    });
  }, [entries, filter, query]);

  return (
    <div className="loovi-elevation flex flex-col overflow-hidden rounded-xl border border-border bg-surface">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-border px-5 py-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {MEMORY_TYPE_FILTERS.map((t) => {
            const count =
              t.value === "all"
                ? entries.length
                : entries.filter((e) => e.type === t.value).length;
            const active = filter === t.value;
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => setFilter(t.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[12px] transition-colors",
                  active
                    ? "border-primary/40 bg-primary/10 text-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-surface-hover hover:text-foreground",
                )}
              >
                {t.label}
                <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1.5 lg:w-72">
          <Search className="h-3.5 w-3.5 text-subtle-foreground" strokeWidth={1.75} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rules, source, project…"
            className="w-full bg-transparent text-[12px] text-foreground placeholder:text-subtle-foreground focus:outline-none"
          />
        </label>
      </div>

      {/* Header */}
      <div className="hidden grid-cols-12 gap-3 border-b border-border px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground lg:grid">
        <div className="col-span-1">Type</div>
        <div className="col-span-5">Rule</div>
        <div className="col-span-2">Source</div>
        <div className="col-span-2">Confidence</div>
        <div className="col-span-1 text-right">Decay</div>
        <div className="col-span-1 text-right">Status</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-border">
        {filtered.length === 0 ? (
          <div className="px-5 py-10 text-center text-[13px] text-subtle-foreground">
            No rules match your filter.
          </div>
        ) : (
          filtered.map((e) => <Row key={e.id} entry={e} />)
        )}
      </div>
    </div>
  );
}

function Row({ entry }: { entry: HistoricalLearning }) {
  const confidencePct = Math.round(entry.confidence * 100);
  return (
    <div className="grid grid-cols-12 gap-3 px-5 py-4 text-[13px]">
      {/* Type chip */}
      <div className="col-span-12 lg:col-span-1">
        <span
          className={cn(
            "inline-flex items-center rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]",
            TYPE_TONE[entry.type],
          )}
        >
          {MEMORY_LABEL[entry.type]}
        </span>
      </div>

      {/* Rule */}
      <div className="col-span-12 lg:col-span-5">
        <p className="text-foreground">{entry.rule}</p>
        <div className="mt-1 font-mono text-[10px] text-subtle-foreground">
          introduced {entry.introducedAt} · {entry.reinforcedCount}× reinforced ·{" "}
          {entry.sourceProject}
        </div>
      </div>

      {/* Source */}
      <div className="col-span-6 lg:col-span-2 font-mono text-[11px] text-muted-foreground">
        {entry.source}
      </div>

      {/* Confidence */}
      <div className="col-span-6 lg:col-span-2">
        <div className="flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-gradient-to-r from-primary to-primary-glow"
              style={{ width: `${confidencePct}%` }}
            />
          </div>
          <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
            {confidencePct}%
          </span>
        </div>
      </div>

      {/* Decay */}
      <div className="col-span-6 lg:col-span-1 lg:text-right font-mono text-[11px] tabular-nums text-muted-foreground">
        {entry.decayDays === null ? "persistent" : `${entry.decayDays}d`}
      </div>

      {/* Status */}
      <div className="col-span-6 lg:col-span-1 lg:text-right">
        <StatusPill status={entry.status} />
      </div>
    </div>
  );
}
