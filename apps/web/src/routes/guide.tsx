/**
 * /guide — 2–3 minute first-value walkthrough.
 * Value-first: journey → Look vs Shape → jobs vs stages → timed checklist.
 */
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { GuideGlossary } from "@/components/loovi/HelpDrawer";
import { LookShapeFlow } from "@/components/loovi/LookShapeFlow";
import { LoopJourney } from "@/components/loovi/LoopJourney";
import { JobsVsStages } from "@/components/loovi/JobsVsStages";
import { ViewerTestFlow } from "@/components/loovi/ViewerTestFlow";
import { ResultsStack } from "@/components/loovi/ResultsStack";
import { QUICK_PATH } from "@/lib/guide/content";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "Loovi · Quick tour" },
      {
        name: "description",
        content:
          "See the whole Loovi loop in 2–3 minutes: set up, make the video, titles & thumbs, viewer test, results.",
      },
      { property: "og:title", content: "Loovi · Quick tour" },
    ],
  }),
  component: GuideRoute,
});

function GuideRoute() {
  const navigate = useNavigate();
  return (
    <AppShell
      nextMove={{
        label: "Open the sample project",
        hint: "Continue the checklist from your project list",
        shortcut: "⌘↵",
        onClick: () => navigate({ to: "/home", search: { from: "tour" } }),
      }}
    >
      <div className="loovi-grid-bg min-h-full px-6 py-10 lg:px-10">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-12">
          <header className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" strokeWidth={1.75} />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                Quick tour · first 2–3 minutes
              </span>
            </div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground">
              See how Loovi works in one sitting
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              Loovi is not a one-click generator. Walk the sample project once, then start from your
              own. Came from the landing? You’re in the right place.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/"
                className="text-[13px] text-primary underline-offset-4 hover:underline"
              >
                ← Back to why Loovi
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground">
                <Clock className="h-3 w-3" strokeWidth={1.75} />
                ~2–3 minutes
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground">
                Press <kbd className="mx-0.5 rounded border border-border px-1">?</kbd> for page
                Help
              </span>
            </div>
          </header>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Why this exists
            </h2>
            <div className="loovi-elevation rounded-xl border border-border bg-surface p-5">
              <LoopJourney />
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Look vs Shape — not a theme
              </h2>
              <p className="text-[13px] text-muted-foreground">
                Two decisions in Set up. Know them in a glance.
              </p>
            </div>
            <div className="loovi-elevation rounded-xl border border-border bg-surface p-5">
              <LookShapeFlow />
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Five jobs, nine stages
            </h2>
            <div className="loovi-elevation rounded-xl border border-border bg-surface p-5">
              <JobsVsStages />
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Viewer test at a glance
              </h2>
              <p className="text-[13px] text-muted-foreground">
                Capture unlocks Interview and Fixes — don’t skip the gate.
              </p>
            </div>
            <div className="loovi-elevation rounded-xl border border-border bg-surface p-5">
              <ViewerTestFlow />
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                How to read Results
              </h2>
              <p className="text-[13px] text-muted-foreground">
                Same order as the live page — where Loovi proves value.
              </p>
            </div>
            <div className="loovi-elevation rounded-xl border border-border bg-surface p-5">
              <ResultsStack />
            </div>
          </section>

          <section className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Timed checklist
              </h2>
              <p className="text-[13px] text-muted-foreground">
                Follow in order. Each block opens the right screen on the sample project.
              </p>
            </div>

            <ol className="flex flex-col gap-4">
              {QUICK_PATH.map((step, i) => (
                <li
                  key={step.title}
                  className="loovi-elevation overflow-hidden rounded-xl border border-border bg-surface"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                        Step {i + 1} · {step.minutes}
                      </span>
                      <span className="text-[15px] font-medium text-foreground">{step.title}</span>
                      <span className="text-[13px] text-muted-foreground">{step.why}</span>
                    </div>
                    <Link
                      to={step.to}
                      search={step.to === "/home" ? { from: "tour" } : undefined}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border-strong bg-primary px-3 py-2 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Open screen
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </Link>
                  </div>
                  <ul className="flex flex-col gap-2.5 px-5 py-4">
                    {step.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[13px] leading-relaxed text-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Words you’ll see everywhere
              </h2>
              <p className="text-[13px] text-muted-foreground">
                Same glossary as page Help — so labels stay consistent.
              </p>
            </div>
            <GuideGlossary />
          </section>

          <section className="rounded-xl border border-border bg-surface/60 p-5">
            <h2 className="text-[15px] font-medium text-foreground">After the walkthrough</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              Click <strong className="font-medium text-foreground">New project</strong> on Home.
              Paste <em>your</em> YouTube URL (not the demo channel), set a real prediction and metric,
              then spend most of your time in{" "}
              <strong className="font-medium text-foreground">Make video</strong>. Open{" "}
              <strong className="font-medium text-foreground">Results</strong> when it’s live — and
              keep learnings you agree with so the next set-up starts ahead.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to="/intake"
                className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-primary px-3 py-2 text-[12px] font-medium text-primary-foreground hover:bg-primary/90"
              >
                Start from my channel
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
              <Link
                to="/home"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-[12px] font-medium text-foreground hover:bg-surface-hover"
              >
                Back to Home
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-[12px] font-medium text-foreground hover:bg-surface-hover"
              >
                Why Loovi
              </Link>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
