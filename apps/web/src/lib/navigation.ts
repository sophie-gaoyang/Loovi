/**
 * App navigation anchors and labels.
 *
 * `/` = marketing landing (outside the shell).
 * Home = the project list at `/home`. Everything else is work inside one project.
 *
 * Labels are written as jobs ("Make video"), not internal stage names
 * ("Workspace"), so a first-time user can predict the page before clicking.
 * Sidebar, command palette, and Help all read from here so wording never drifts.
 */
import {
  Home as HomeIcon,
  Inbox,
  Workflow,
  Package,
  Eye,
  Gauge,
  Brain,
  BookOpen,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { BRAND_TAGLINE } from "@/lib/brand";

export const LANDING_PATH = "/" as const;
export const HOME_PATH = "/home" as const;
/** Legacy alias — redirects to landing. */
export const WELCOME_PATH = "/welcome" as const;

export const LANDING = {
  path: LANDING_PATH,
  label: "Loovi",
  title: "Loovi",
  description: BRAND_TAGLINE,
} as const;

export const HOME = {
  path: HOME_PATH,
  label: "Home",
  title: "Your video projects",
  description: "All projects — start here, return here between steps.",
} as const;

/** @deprecated Use LANDING — kept so older imports keep typing during migrate. */
export const WELCOME = {
  path: LANDING_PATH,
  label: "Welcome",
  title: "Loovi",
  description: BRAND_TAGLINE,
} as const;

export function isHomePath(pathname: string): boolean {
  return pathname === HOME.path || pathname === "/home/";
}

export function isLandingPath(pathname: string): boolean {
  return pathname === LANDING.path || pathname === "" || pathname === WELCOME_PATH;
}

export interface NavItem {
  to: string;
  /** Job-based label shown in the UI */
  label: string;
  /** One-line answer to "what happens here?" */
  hint: string;
  icon: LucideIcon;
}

/** Steps inside a single project, in loop order. */
export const PROJECT_NAV: NavItem[] = [
  {
    to: "/intake",
    label: "Set up",
    hint: "Channel, idea, and the bar you'll measure against",
    icon: Inbox,
  },
  {
    to: "/workspace",
    label: "Make video",
    hint: "Brief, scenes, media, and assembly",
    icon: Workflow,
  },
  { to: "/packaging", label: "Titles & thumbs", hint: "What makes people click", icon: Package },
  {
    to: "/insight",
    label: "Viewer test",
    hint: "Reactions and recommended scene edits",
    icon: Eye,
  },
  {
    to: "/analytics",
    label: "Results",
    hint: "Actual performance vs the bar you set",
    icon: Gauge,
  },
];

/** Everything outside a single project's production steps. */
export const SUPPORT_NAV: NavItem[] = [
  { to: "/guide", label: "Quick tour", hint: "2–3 min walkthrough", icon: BookOpen },
  { to: "/memory", label: "Channel memory", hint: "What Loovi keeps for next time", icon: Brain },
  { to: "/settings", label: "Settings", hint: "Integrations, models, shortcuts", icon: Settings },
];

export const HOME_NAV: NavItem = {
  to: HOME.path,
  label: HOME.label,
  hint: HOME.description,
  icon: HomeIcon,
};

/**
 * Project routes own the loop progress rail. Home and support pages must not
 * repeat it — one progress signal per screen (NN/g: avoid duplicated chrome).
 */
export function isProjectPath(pathname: string): boolean {
  return PROJECT_NAV.some((item) => pathname === item.to || pathname.startsWith(item.to + "/"));
}
