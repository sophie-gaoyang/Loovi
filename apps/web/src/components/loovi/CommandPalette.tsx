/**
 * CommandPalette — global ⌘K navigation, per design strategy §6.
 *
 * Three sections:
 *   1. Go to — top-level routes (loop stages + memory + settings)
 *   2. Loop stages — jump to any of the 9 canonical stages
 *   3. Actions — context actions (start experiment, approve, etc.)
 *
 * Keyboard:
 *   ⌘K / Ctrl+K — open
 *   ↑ ↓ — navigate
 *   ↵ — run
 *   Esc — close
 *
 * Mounted once in the AppShell. State is internal; opening is via the
 * `loovi:open-command-palette` window event (or the keyboard shortcut).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Search,
  CornerDownLeft,
  Inbox,
  Workflow,
  Package,
  Eye,
  Gauge,
  Brain,
  Settings,
  Sparkles,
  PlayCircle,
  CheckCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LOOP_STAGES } from "@/lib/loop/stages";

interface PaletteItem {
  id: string;
  label: string;
  hint?: string;
  group: "Go to" | "Loop stages" | "Actions";
  icon: LucideIcon;
  shortcut?: string;
  run: (nav: ReturnType<typeof useNavigate>) => void;
}

export const PALETTE_OPEN_EVENT = "loovi:open-command-palette";

export function CommandPalette() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<PaletteItem[]>(
    () => [
      // Go to — top-level
      { id: "go-dash",     label: "Dashboard",          group: "Go to", icon: Workflow, shortcut: "G H", run: (n) => n({ to: "/" }) },
      { id: "go-intake",   label: "Intake",             group: "Go to", icon: Inbox,    shortcut: "G I", run: (n) => n({ to: "/intake" }) },
      { id: "go-ws",       label: "Workspace",          group: "Go to", icon: Workflow, shortcut: "G W", run: (n) => n({ to: "/workspace" }) },
      { id: "go-pkg",      label: "Packaging",          group: "Go to", icon: Package,  shortcut: "G P", run: (n) => n({ to: "/packaging" }) },
      { id: "go-insight",  label: "Insight",            group: "Go to", icon: Eye,      shortcut: "G N", run: (n) => n({ to: "/insight" }) },
      { id: "go-analytics",label: "Analytics",          group: "Go to", icon: Gauge,    shortcut: "G A", run: (n) => n({ to: "/analytics" }) },
      { id: "go-memory",   label: "Channel memory",     group: "Go to", icon: Brain,    shortcut: "G M", run: (n) => n({ to: "/memory" }) },
      { id: "go-settings", label: "Settings",           group: "Go to", icon: Settings, shortcut: "G ,", run: (n) => n({ to: "/settings" }) },

      // Loop stages — jump to any stage by its label
      ...LOOP_STAGES.map<PaletteItem>((s) => ({
        id: `stage-${s.id}`,
        label: `Stage ${s.index} · ${s.label}`,
        hint: s.description,
        group: "Loop stages",
        icon: s.icon,
        run: (n) => n({ to: s.route }),
      })),

      // Actions
      { id: "act-new",      label: "Start new experiment",        group: "Actions", icon: Sparkles,   shortcut: "N",   run: (n) => n({ to: "/intake" }) },
      { id: "act-resume",   label: "Resume current project",      group: "Actions", icon: PlayCircle, shortcut: "⌘↵", run: (n) => n({ to: "/workspace" }) },
      { id: "act-approve",  label: "Approve current artifact",    group: "Actions", icon: CheckCheck, shortcut: "A",  run: () => { /* no-op in mock */ } },
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint?.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  // Group preserving order of first appearance.
  const grouped = useMemo(() => {
    const order: PaletteItem["group"][] = [];
    const map = new Map<PaletteItem["group"], PaletteItem[]>();
    for (const item of filtered) {
      if (!map.has(item.group)) {
        order.push(item.group);
        map.set(item.group, []);
      }
      map.get(item.group)!.push(item);
    }
    return order.map((g) => ({ group: g, items: map.get(g)! }));
  }, [filtered]);

  // Flat list with section headers for ↑/↓ math.
  const flat = useMemo(() => filtered, [filtered]);

  // Open via ⌘K / Ctrl+K + custom event.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    }
    function onCustom() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_OPEN_EVENT, onCustom);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_OPEN_EVENT, onCustom);
    };
  }, [open]);

  // Reset on open + autofocus.
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  // Clamp activeIndex when filtered list changes.
  useEffect(() => {
    if (activeIndex >= flat.length) setActiveIndex(Math.max(0, flat.length - 1));
  }, [flat.length, activeIndex]);

  // Scroll active row into view.
  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-palette-index="${activeIndex}"]`,
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  function move(delta: number) {
    if (flat.length === 0) return;
    setActiveIndex((i) => (i + delta + flat.length) % flat.length);
  }

  function run(item: PaletteItem) {
    setOpen(false);
    item.run(navigate);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
    >
      {/* Scrim */}
      <button
        type="button"
        aria-label="Close command palette"
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-background/70 backdrop-blur-sm"
      />

      {/* Panel */}
      <div
        className="loovi-elevation relative w-full max-w-xl overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            move(1);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            move(-1);
          } else if (e.key === "Enter") {
            e.preventDefault();
            const item = flat[activeIndex];
            if (item) run(item);
          }
        }}
      >
        {/* Search */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-subtle-foreground" strokeWidth={1.75} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a stage, page, or action…"
            className="w-full bg-transparent text-[14px] text-foreground placeholder:text-subtle-foreground focus:outline-none"
          />
          <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-subtle-foreground">
            Esc
          </kbd>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-[50vh] overflow-y-auto px-2 py-2">
          {grouped.length === 0 ? (
            <div className="px-3 py-8 text-center text-[13px] text-subtle-foreground">
              No matches for "{query}"
            </div>
          ) : (
            grouped.map((section) => (
              <div key={section.group} className="mb-2 last:mb-0">
                <div className="px-2 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                  {section.group}
                </div>
                <ul>
                  {section.items.map((item) => {
                    const flatIndex = flat.indexOf(item);
                    const active = flatIndex === activeIndex;
                    const Icon = item.icon;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          data-palette-index={flatIndex}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={() => run(item)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-[13px] transition-colors",
                            active
                              ? "bg-surface-elevated text-foreground"
                              : "text-muted-foreground hover:bg-surface-hover hover:text-foreground",
                          )}
                        >
                          <Icon
                            className={cn("h-4 w-4 shrink-0", active && "text-primary")}
                            strokeWidth={1.75}
                          />
                          <span className="flex min-w-0 flex-1 items-center gap-2">
                            <span className="truncate text-foreground">{item.label}</span>
                            {item.hint && (
                              <span className="hidden truncate text-[12px] text-subtle-foreground sm:inline">
                                · {item.hint}
                              </span>
                            )}
                          </span>
                          {item.shortcut && (
                            <kbd className="shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-subtle-foreground">
                              {item.shortcut}
                            </kbd>
                          )}
                          {active && (
                            <CornerDownLeft
                              className="h-3.5 w-3.5 shrink-0 text-primary"
                              strokeWidth={1.75}
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-border bg-background/50 px-4 py-2 font-mono text-[10px] text-subtle-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              navigate
            </span>
            <span className="flex items-center gap-1">
              <Kbd>↵</Kbd> run
            </span>
            <span className="flex items-center gap-1">
              <Kbd>Esc</Kbd> close
            </span>
          </div>
          <span className="hidden sm:inline">⌘K from anywhere</span>
        </div>
      </div>
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-border bg-background px-1 py-px font-mono text-[10px] text-muted-foreground">
      {children}
    </kbd>
  );
}
