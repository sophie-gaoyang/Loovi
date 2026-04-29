/**
 * StageSidebar — 240px expanded / 56px collapsed icon-mode.
 * Project switcher at top, 5 nav items in loop order, memory + settings at bottom.
 * See docs/design-strategy.md §2.2.
 */
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ChevronsLeft,
  ChevronsRight,
  Inbox,
  Workflow,
  Package,
  Eye,
  Gauge,
  Brain,
  Settings,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_PROJECT } from "@/lib/mock/project";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const PRIMARY: NavItem[] = [
  { to: "/intake", label: "Intake", icon: Inbox },
  { to: "/workspace", label: "Workspace", icon: Workflow },
  { to: "/packaging", label: "Packaging", icon: Package },
  { to: "/insight", label: "Insight", icon: Eye },
  { to: "/analytics", label: "Analytics", icon: Gauge },
];

const SECONDARY: NavItem[] = [
  { to: "/memory", label: "Memory", icon: Brain },
  { to: "/settings", label: "Settings", icon: Settings },
];

const COLLAPSED_KEY = "loovi.stageSidebar.collapsed.v1";

export function StageSidebar() {
  // Always render expanded on first paint to match SSR; hydrate from
  // localStorage in an effect to avoid hydration mismatch.
  const [collapsed, setCollapsed] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.localStorage.getItem(COLLAPSED_KEY) === "1") setCollapsed(true);
  }, []);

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

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "loovi-elevation flex h-full shrink-0 flex-col border-r border-border bg-sidebar transition-[width] duration-200",
        collapsed ? "w-14" : "w-60"
      )}
    >
      {/* Brand + project switcher */}
      <div className="flex flex-col gap-2 border-b border-border p-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-primary to-primary-glow font-mono text-[12px] font-semibold text-primary-foreground"
          >
            L
          </span>
          {!collapsed && (
            <span className="truncate text-[13px] font-medium tracking-tight text-foreground">
              Loovi
            </span>
          )}
          <button
            type="button"
            onClick={toggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="ml-auto rounded p-1 text-subtle-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            {collapsed ? (
              <ChevronsRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <ChevronsLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
          </button>
        </div>
        {!collapsed && <ProjectSwitcher />}
      </div>

      {/* Primary nav (loop order) */}
      <ul className="flex flex-col gap-0.5 p-2">
        {PRIMARY.map((item) => (
          <NavRow key={item.to} item={item} collapsed={collapsed} />
        ))}
      </ul>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Secondary */}
      <ul className="flex flex-col gap-0.5 border-t border-border p-2">
        {SECONDARY.map((item) => (
          <NavRow key={item.to} item={item} collapsed={collapsed} />
        ))}
      </ul>
    </nav>
  );
}

function NavRow({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const { location } = useRouterState();
  // Avoid hydration mismatch: don't compute "active" until after mount.
  // The server may not know the active path; the client always does.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const active =
    mounted &&
    (location.pathname === item.to ||
      (item.to !== "/" && location.pathname.startsWith(item.to + "/")));
  const Icon = item.icon;
  return (
    <li>
      <Link
        to={item.to}
        aria-current={active ? "page" : undefined}
        title={collapsed ? item.label : undefined}
        className={cn(
          "group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors",
          active
            ? "bg-surface-elevated text-foreground"
            : "text-muted-foreground hover:bg-surface hover:text-foreground"
        )}
      >
        <Icon
          className={cn("h-4 w-4 shrink-0", active && "text-primary")}
          strokeWidth={1.75}
        />
        {!collapsed && <span className="truncate">{item.label}</span>}
        {!collapsed && active && (
          <span
            aria-hidden
            className="ml-auto h-1 w-1 rounded-full bg-primary"
          />
        )}
      </Link>
    </li>
  );
}

function ProjectSwitcher() {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-between gap-2 rounded-md border border-border bg-surface px-2.5 py-1.5 text-left transition-colors hover:bg-surface-hover"
    >
      <div className="flex min-w-0 flex-col leading-tight">
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-subtle-foreground">
          Project
        </span>
        <span className="truncate text-[12px] text-foreground">
          {DEMO_PROJECT.name}
        </span>
      </div>
      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-subtle-foreground" strokeWidth={1.5} />
    </button>
  );
}
