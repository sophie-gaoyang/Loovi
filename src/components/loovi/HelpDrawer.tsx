/**
 * HelpDrawer — persistent, labeled Help in the header (SaaS best practice).
 * Route-aware: shows this page's purpose, verb-first steps, glossary terms,
 * and a link to the full 2–3 min guide.
 */
import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CircleHelp } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { guideForPath, GLOSSARY } from "@/lib/guide/content";
import { HELP_OPEN_EVENT, openHelp } from "@/lib/help";
import { cn } from "@/lib/utils";

export function HelpDrawer() {
  const { location } = useRouterState();
  const [open, setOpen] = useState(false);
  const guide = guideForPath(location.pathname);

  useEffect(() => {
    function onOpen() {
      setOpen(true);
    }
    function onKey(e: KeyboardEvent) {
      // Shift+/ → ? — common help shortcut; ignore when typing in fields
      if (e.key !== "?" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) {
        return;
      }
      e.preventDefault();
      setOpen(true);
    }
    window.addEventListener(HELP_OPEN_EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(HELP_OPEN_EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 overflow-y-auto border-border bg-background p-0 sm:max-w-md"
      >
        <SheetHeader className="space-y-1 border-b border-border px-6 py-5 text-left">
          <div className="flex items-center gap-2">
            <CircleHelp className="h-4 w-4 text-primary" strokeWidth={1.75} />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Help · this page
            </span>
          </div>
          <SheetTitle className="text-left text-lg font-semibold tracking-tight text-foreground">
            {guide.title}
          </SheetTitle>
          <SheetDescription className="text-left text-[13px] leading-relaxed text-muted-foreground">
            {guide.purpose}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-8 px-6 py-6">
          <GuideSection eyebrow="Do here" title="What you can do">
            <ol className="flex flex-col gap-2.5">
              {guide.doHere.map((step, i) => (
                <li key={step} className="flex gap-3 text-[13px] leading-relaxed text-foreground">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[10px] text-subtle-foreground">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </GuideSection>

          <GuideSection eyebrow="Done when" title="Leave this screen when">
            <p className="text-[13px] leading-relaxed text-muted-foreground">{guide.doneWhen}</p>
          </GuideSection>

          {guide.terms && guide.terms.length > 0 && (
            <GuideSection eyebrow="Glossary" title="Words on this page">
              <dl className="flex flex-col gap-3">
                {guide.terms.map((t) => (
                  <div key={t.term} className="flex flex-col gap-0.5">
                    <dt className="text-[13px] font-medium text-foreground">{t.term}</dt>
                    <dd className="text-[12px] leading-relaxed text-muted-foreground">
                      {t.meaning}
                    </dd>
                  </div>
                ))}
              </dl>
            </GuideSection>
          )}

          <Link
            to={guide.next.to}
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-between gap-3 rounded-md border border-primary/40 bg-primary/10 px-4 py-3 text-[13px] font-medium text-foreground transition-colors hover:bg-primary/15"
          >
            <span>
              <span className="mb-0.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-subtle-foreground">
                Next in the loop
              </span>
              {guide.next.label}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
          </Link>
        </div>

        <footer className="mt-auto border-t border-border px-6 py-4">
          <div className="flex flex-col gap-2">
            <Link
              to="/guide"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-3 transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              <BookOpen className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} />
              <div className="flex min-w-0 flex-col leading-tight">
                <span className="text-[13px] font-medium text-foreground">Quick tour · 2–3 min</span>
                <span className="font-mono text-[10px] text-subtle-foreground">
                  The whole loop, start to finish
                </span>
              </div>
              <ArrowRight
                className="ml-auto h-3.5 w-3.5 shrink-0 text-subtle-foreground"
                strokeWidth={1.75}
              />
            </Link>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-2.5 transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              <div className="flex min-w-0 flex-col leading-tight pl-7">
                <span className="text-[12px] font-medium text-foreground">Why Loovi</span>
                <span className="font-mono text-[10px] text-subtle-foreground">
                  Landing · what Loovi does
                </span>
              </div>
              <ArrowRight
                className="ml-auto h-3.5 w-3.5 shrink-0 text-subtle-foreground"
                strokeWidth={1.75}
              />
            </Link>
          </div>
          <p className="mt-3 font-mono text-[10px] text-subtle-foreground">
            Press <kbd className="rounded border border-border px-1">?</kbd> anytime to reopen Help
          </p>
        </footer>
      </SheetContent>
    </Sheet>
  );
}

function GuideSection({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-0.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          {eyebrow}
        </span>
        <h3 className="text-[14px] font-medium text-foreground">{title}</h3>
      </div>
      {children}
    </section>
  );
}

/** Compact trigger for TopStrip — labeled button, not icon-only. */
export function HelpTrigger({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openHelp}
      aria-label="Open help for this page"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1.5 text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground",
        className,
      )}
    >
      <CircleHelp className="h-3.5 w-3.5" strokeWidth={1.75} />
      <span className="hidden text-[12px] sm:inline">Help</span>
      <kbd className="hidden rounded border border-border bg-background px-1 py-px font-mono text-[10px] text-subtle-foreground md:inline">
        ?
      </kbd>
    </button>
  );
}

/** Shared glossary block for the full /guide page */
export function GuideGlossary() {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {GLOSSARY.map((t) => (
        <div
          key={t.term}
          className="flex flex-col gap-1 rounded-lg border border-border bg-surface/60 p-4"
        >
          <dt className="text-[13px] font-medium text-foreground">{t.term}</dt>
          <dd className="text-[12px] leading-relaxed text-muted-foreground">{t.meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
