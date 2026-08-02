/**
 * StageSidebar — 240px expanded / 56px collapsed icon-mode.
 *
 * Hierarchy: Loovi (brand) → Home → This project (switcher + steps) → support.
 * Project switcher sits with the steps it scopes — not under the brand.
 */
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronsLeft, ChevronsRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_PROJECT } from "@/lib/mock/project";
import { HOME, HOME_NAV, PROJECT_NAV, SUPPORT_NAV, type NavItem } from "@/lib/navigation";
import { LooviLogo } from "@/components/loovi/LooviLogo";

const SECONDARY: NavItem[] = SUPPORT_NAV;

const COLLAPSED_KEY = "loovi.stageSidebar.collapsed.v1";

export function StageSidebar() {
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
        "loovi-elevation flex h-full shrink-0 flex-col border-r border-border bg-sidebar/95 backdrop-blur-sm transition-[width] duration-200",
        collapsed ? "w-14" : "w-60",
      )}
    >
      {/* Brand only */}
      <div className="flex items-center gap-2 border-b border-border p-3">
        <Link
          to={HOME.path}
          aria-label={`Go to ${HOME.label} — ${HOME.title}`}
          title={`Go to ${HOME.title}`}
          className="flex min-w-0 flex-1 items-center gap-2 rounded-md outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
        >
          <LooviLogo size="sm" showWord={!collapsed} />
        </Link>
        <button
          type="button"
          onClick={toggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="rounded p-1 text-subtle-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
        >
          {collapsed ? (
            <ChevronsRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          ) : (
            <ChevronsLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Home — pick among projects */}
      <ul className="flex flex-col gap-0.5 p-2 pb-0">
        <NavRow item={HOME_NAV} collapsed={collapsed} />
      </ul>

      {/* Active project: switcher + five steps */}
      <div className="flex flex-col gap-1 p-2">
        {!collapsed && (
          <div className="px-2.5 pb-1 pt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-subtle-foreground">
            This project
          </div>
        )}
        {!collapsed && (
          <div className="px-0.5 pb-1">
            <ProjectSwitcher />
          </div>
        )}
        <ul className="flex flex-col gap-0.5">
          {PROJECT_NAV.map((item, i) => (
            <NavRow key={item.to} item={item} collapsed={collapsed} step={i + 1} />
          ))}
        </ul>
      </div>

      <div className="flex-1" />

      <ul className="flex flex-col gap-0.5 border-t border-border p-2">
        {SECONDARY.map((item) => (
          <NavRow key={item.to} item={item} collapsed={collapsed} />
        ))}
      </ul>
    </nav>
  );
}

function NavRow({ item, collapsed, step }: { item: NavItem; collapsed: boolean; step?: number }) {
  const { location } = useRouterState();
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
        title={collapsed ? `${item.label} — ${item.hint}` : item.hint}
        className={cn(
          "group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-colors",
          active
            ? "bg-surface-elevated text-foreground"
            : "text-muted-foreground hover:bg-surface hover:text-foreground",
        )}
      >
        <Icon className={cn("h-4 w-4 shrink-0", active && "text-primary")} strokeWidth={1.75} />
        {!collapsed && <span className="truncate">{item.label}</span>}
        {!collapsed && step != null && !active && (
          <span className="ml-auto font-mono text-[10px] text-subtle-foreground">{step}</span>
        )}
        {!collapsed && active && (
          <span aria-hidden className="ml-auto h-1 w-1 rounded-full bg-primary" />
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
      title="Switch project"
    >
      <div className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-[12px] font-medium text-foreground">
          {DEMO_PROJECT.name}
        </span>
      </div>
      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-subtle-foreground" strokeWidth={1.5} />
    </button>
  );
}
