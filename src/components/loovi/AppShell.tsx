/**
 * AppShell — the persistent chrome.
 * 240/56px sidebar + 64px TopStrip + floating NextMoveBar.
 * See docs/design-strategy.md §2.2.
 */
import { type ReactNode } from "react";
import { TopStrip } from "./TopStrip";
import { StageSidebar } from "./StageSidebar";
import { NextMoveBar, type NextMove } from "./NextMoveBar";
import { CommandPalette } from "./CommandPalette";
import { HelpDrawer } from "./HelpDrawer";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: ReactNode;
  nextMove?: NextMove;
  className?: string;
}

export function AppShell({ children, nextMove, className }: AppShellProps) {
  return (
    <div
      className={cn(
        "flex h-screen w-full overflow-hidden bg-background text-foreground",
        className,
      )}
    >
      <StageSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopStrip />
        <main id="main" className="loovi-canvas relative flex-1 overflow-y-auto" role="main">
          {children}
        </main>
      </div>
      {nextMove && <NextMoveBar move={nextMove} />}
      <CommandPalette />
      <HelpDrawer />
    </div>
  );
}
