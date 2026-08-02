import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { CaptureSetup, type CaptureStatus } from "@/components/loovi/CaptureSetup";
import { InterviewSetup } from "@/components/loovi/InterviewSetup";
import { ViewerProblemList } from "@/components/loovi/ViewerProblemList";
import { ViewerProblemInspector } from "@/components/loovi/ViewerProblemInspector";
import { LineageBreadcrumb } from "@/components/loovi/LineageBreadcrumb";
import {
  DEMO_REACTION_SESSION,
  approvedLiftPt,
  commentsNear,
  editForCluster,
  rankClusters,
  transcriptNear,
  type InterviewQuestion,
  type TriageDecision,
} from "@/lib/mock/insight";
import { cn } from "@/lib/utils";

const REACTION_HARNESS = {
  promptVersion: "react.v2.3",
  model: "claude-sonnet-4.5",
  costUsd: 0.087,
  latencyMs: 9_240,
  lineage: [
    { kind: "package", label: "v4.1" },
    { kind: "publish", label: "yt_aB7d" },
    { kind: "react", label: "v2.3" },
  ],
};

type ViewerStep = "capture" | "interview" | "fixes";

const STEPS: { id: ViewerStep; label: string; n: number }[] = [
  { id: "capture", label: "Capture", n: 1 },
  { id: "interview", label: "Interview", n: 2 },
  { id: "fixes", label: "Fixes", n: 3 },
];

type InsightSearch = { step?: ViewerStep };

export const Route = createFileRoute("/insight")({
  validateSearch: (s: Record<string, unknown>): InsightSearch => {
    const step = s.step as string | undefined;
    if (step === "capture" || step === "interview" || step === "fixes") {
      return { step };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Loovi · Viewer test" },
      {
        name: "description",
        content:
          "Capture realtime viewer reactions, run an AI-led interview, then approve scene fixes.",
      },
      { property: "og:title", content: "Loovi · Viewer test" },
    ],
  }),
  component: InsightRoute,
});

function InsightRoute() {
  const search = Route.useSearch();
  const routeNavigate = Route.useNavigate();
  const navigate = useNavigate();
  const session = DEMO_REACTION_SESSION;
  const problems = useMemo(() => rankClusters(session.clusters), [session.clusters]);

  const step: ViewerStep = search.step ?? "capture";

  const [captureStatus, setCaptureStatus] = useState<CaptureStatus>(() =>
    search.step === "interview" || search.step === "fixes" ? "done" : "planned",
  );
  const [questions, setQuestions] = useState<InterviewQuestion[]>(() =>
    session.questionQueue.map((q) => ({ ...q })),
  );
  const [activeId, setActiveId] = useState(problems[0]?.id ?? "");
  const [decisions, setDecisions] = useState<Record<string, TriageDecision>>({});
  const [currentT, setCurrentT] = useState(problems[0]?.t ?? 14);

  const captureDone = captureStatus === "done";
  const active = problems.find((p) => p.id === activeId) ?? problems[0];
  const edit = active ? editForCluster(session, active) : undefined;
  const comments = active ? commentsNear(session, active) : [];
  const transcript = active ? transcriptNear(session, active) : [];
  const decision = active ? (decisions[active.id] ?? "open") : "open";

  const openCount = problems.filter((p) => (decisions[p.id] ?? "open") === "open").length;
  const approvedCount = problems.filter((p) => decisions[p.id] === "approved").length;
  const liftPt = approvedLiftPt(session, decisions);
  const nextOpen = problems.find(
    (p) => (decisions[p.id] ?? "open") === "open" && p.id !== active?.id,
  );

  const draftQs = questions.filter((q) => q.status === "draft").length;
  const approvedQs = questions.filter((q) => q.status === "approved").length;
  const interviewReady =
    captureDone && questions.every((q) => q.status !== "draft" && q.status !== "approved");

  function setStep(next: ViewerStep) {
    routeNavigate({ search: { step: next } });
  }

  function selectProblem(id: string) {
    const problem = problems.find((p) => p.id === id);
    if (!problem) return;
    setActiveId(id);
    setCurrentT(problem.t);
  }

  function setDecision(id: string, value: TriageDecision) {
    setDecisions((current) => ({ ...current, [id]: value }));
  }

  function decideAndAdvance(id: string, value: TriageDecision) {
    setDecisions((current) => {
      const nextMap = { ...current, [id]: value };
      const next = problems.find((p) => p.id !== id && (nextMap[p.id] ?? "open") === "open");
      if (next) {
        queueMicrotask(() => selectProblem(next.id));
      }
      return nextMap;
    });
  }

  function patchQuestion(id: string, status: InterviewQuestion["status"]) {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
  }

  const triageDone = openCount === 0;

  const nextMove =
    step === "capture"
      ? captureStatus === "done"
        ? {
            label: "Continue to Interview",
            hint: "Draft follow-ups from the moments this session found",
            shortcut: "⌘↵",
            onClick: () => setStep("interview"),
          }
        : captureStatus === "approved"
          ? {
              label: "Start live capture",
              hint: "Open the reaction room and catch drop-offs live",
              shortcut: "⌘↵",
              onClick: () => navigate({ to: "/insight/live" }),
            }
          : {
              label: "Approve session",
              hint: "Lock the plan — then start capture when you’re ready",
              shortcut: "⌘↵",
              onClick: () => setCaptureStatus("approved"),
            }
      : step === "interview"
        ? !captureDone
          ? {
              label: "Go to Capture",
              hint: "Interview needs a finished session first",
              shortcut: "⌘↵",
              onClick: () => setStep("capture"),
            }
          : draftQs > 0
            ? {
                label: "Approve next draft",
                hint: `${draftQs} question${draftQs === 1 ? "" : "s"} still need a decision`,
                shortcut: "⌘↵",
                onClick: () => {
                  const next = questions.find((q) => q.status === "draft");
                  if (next) patchQuestion(next.id, "approved");
                },
              }
            : approvedQs > 0
              ? {
                  label: "Send approved questions",
                  hint: `${approvedQs} ready for the cohort that just watched`,
                  shortcut: "⌘↵",
                  onClick: () => {
                    setQuestions((prev) =>
                      prev.map((q) =>
                        q.status === "approved" ? { ...q, status: "sent" as const } : q,
                      ),
                    );
                  },
                }
              : {
                  label: "Continue to Fixes",
                  hint: "Clear the confusion and drop-offs next",
                  shortcut: "⌘↵",
                  onClick: () => setStep("fixes"),
                }
        : !triageDone
          ? decision === "open" && edit
            ? {
                label: "Approve this fix",
                hint: `${openCount} of ${problems.length} problems still open`,
                shortcut: "⌘↵",
                onClick: () => {
                  if (!active) return;
                  decideAndAdvance(active.id, "approved");
                },
              }
            : nextOpen
              ? {
                  label: "Review next problem",
                  hint: `${openCount} still open`,
                  shortcut: "⌘↵",
                  onClick: () => selectProblem(nextOpen.id),
                }
              : {
                  label: "Skip this problem",
                  hint: `${openCount} still open`,
                  shortcut: "⌘↵",
                  onClick: () => {
                    if (!active) return;
                    decideAndAdvance(active.id, "skipped");
                  },
                }
          : {
              label:
                approvedCount > 0
                  ? `Apply ${approvedCount} approved edit${approvedCount === 1 ? "" : "s"}`
                  : "Continue to Results",
              hint:
                approvedCount > 0
                  ? `Est. ~+${liftPt.toFixed(0)}pt on 30s hold if these ship — then Results`
                  : "See how this cut scored — opens Results",
              shortcut: "⌘↵",
              onClick: () => navigate({ to: "/analytics" }),
            };

  const showInspector = step === "fixes" && active;

  return (
    <AppShell nextMove={nextMove}>
      <div
        className={cn(
          "grid h-full grid-cols-1",
          showInspector && "lg:grid-cols-[1fr_400px]",
        )}
      >
        <section className="flex min-w-0 flex-col overflow-hidden">
          <StepTabs
            step={step}
            captureStatus={captureStatus}
            interviewHint={
              !captureDone
                ? "Waiting"
                : interviewReady
                  ? "Done"
                  : `${draftQs + approvedQs} open`
            }
            fixesHint={
              !captureDone
                ? "Locked"
                : triageDone
                  ? "Done"
                  : `${openCount} open`
            }
            onChange={setStep}
          />

          <div className="flex-1 overflow-y-auto px-6 pb-28 pt-8 lg:px-10">
            {step === "capture" && (
              <CaptureSetup
                videoTitle={session.videoTitle}
                durationSec={session.durationSec}
                status={captureStatus}
                onApprove={() => setCaptureStatus("approved")}
                onStart={() => navigate({ to: "/insight/live" })}
                onUseSample={() => {
                  setCaptureStatus("done");
                  setStep("interview");
                }}
              />
            )}

            {step === "interview" && (
              <InterviewSetup
                questions={questions}
                clusters={session.clusters}
                captureDone={captureDone}
                onSeek={(t) => {
                  setCurrentT(t);
                  const match = problems.find((p) => Math.abs(p.t - t) <= p.windowSec);
                  if (match) setActiveId(match.id);
                }}
                onApprove={(id) => patchQuestion(id, "approved")}
                onReject={(id) => patchQuestion(id, "rejected")}
                onSend={(id) => patchQuestion(id, "sent")}
                onBackToCapture={() => setStep("capture")}
              />
            )}

            {step === "fixes" && (
              <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
                {!captureDone ? (
                  <>
                    <header className="flex flex-col gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                        Step 3 · Fixes
                      </span>
                      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Fixes need a capture first
                      </h1>
                      <p className="text-[14px] text-muted-foreground">
                        Problems are ranked from this session’s reactions and interview — capture
                        first so you’re fixing what actually lost people.
                      </p>
                    </header>
                    <button
                      type="button"
                      onClick={() => setStep("capture")}
                      className="self-start rounded-md border border-border bg-background px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                    >
                      Go to Capture
                    </button>
                  </>
                ) : (
                  <>
                    <header className="flex flex-col gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                        Step 3 · Fixes
                      </span>
                      <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
                        Fix the moments that hurt this video
                      </h1>
                      <p className="text-[14px] text-muted-foreground">
                        {openCount > 0 ? (
                          <>
                            <span className="text-foreground">
                              {openCount} of {problems.length} problems
                            </span>{" "}
                            still need a decision
                            {approvedCount > 0 && (
                              <>
                                {" "}
                                · {approvedCount} fix{approvedCount === 1 ? "" : "es"} approved
                                (est. ~+{liftPt.toFixed(0)}pt on 30s hold)
                              </>
                            )}
                            . Start at the top — confusion and drop-offs first — so the next cut
                            starts clearer.
                          </>
                        ) : (
                          <>
                            <span className="text-foreground">You’re clear to ship the fixes</span>
                            {approvedCount > 0 ? (
                              <>
                                {" "}
                                — {approvedCount} edit{approvedCount === 1 ? "" : "s"} ready (est. ~+
                                {liftPt.toFixed(0)}pt on 30s hold). Results will score how the publish
                                lands.
                              </>
                            ) : (
                              <> — nothing approved; you can still check Results.</>
                            )}
                          </>
                        )}
                      </p>
                    </header>

                    {active && (
                      <ViewerProblemList
                        problems={problems}
                        activeId={active.id}
                        decisions={decisions}
                        onSelect={selectProblem}
                      />
                    )}

                    <details className="group/details rounded-lg border border-border bg-surface/60">
                      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground transition-colors hover:bg-surface-hover hover:text-foreground">
                        <ChevronRight
                          className="h-3.5 w-3.5 transition-transform group-open/details:rotate-90"
                          strokeWidth={2}
                        />
                        <span className="flex-1 text-[13px] normal-case tracking-normal text-foreground">
                          AI details
                        </span>
                      </summary>
                      <div className="flex flex-col gap-3 border-t border-border px-4 py-4">
                        <dl className="divide-y divide-border/60">
                          <MetaRow label="Prompt" value={REACTION_HARNESS.promptVersion} />
                          <MetaRow label="Model" value={REACTION_HARNESS.model} />
                          <MetaRow
                            label="Cost"
                            value={`$${REACTION_HARNESS.costUsd.toFixed(3)}`}
                          />
                          <MetaRow
                            label="Latency"
                            value={`${REACTION_HARNESS.latencyMs.toLocaleString()} ms`}
                          />
                        </dl>
                        <LineageBreadcrumb nodes={REACTION_HARNESS.lineage} />
                      </div>
                    </details>
                  </>
                )}
              </div>
            )}
          </div>
        </section>

        {showInspector && captureDone && (
          <ViewerProblemInspector
            session={session}
            problem={active}
            edit={edit}
            comments={comments}
            transcript={transcript}
            decision={decision}
            currentT={currentT}
            onSeek={setCurrentT}
            onApprove={() => decideAndAdvance(active.id, "approved")}
            onSkip={() => decideAndAdvance(active.id, "skipped")}
            onReopen={() => setDecision(active.id, "open")}
          />
        )}
      </div>
    </AppShell>
  );
}

function StepTabs({
  step,
  captureStatus,
  interviewHint,
  fixesHint,
  onChange,
}: {
  step: ViewerStep;
  captureStatus: CaptureStatus;
  interviewHint: string;
  fixesHint: string;
  onChange: (s: ViewerStep) => void;
}) {
  const hints: Record<ViewerStep, string> = {
    capture:
      captureStatus === "done" ? "Done" : captureStatus === "approved" ? "Ready" : "Plan",
    interview: interviewHint,
    fixes: fixesHint,
  };

  return (
    <div className="border-b border-border bg-surface/40 px-6 py-2 lg:px-10">
      <nav
        aria-label="Steps in viewer test"
        className="mx-auto flex w-full max-w-2xl items-center gap-1"
      >
        {STEPS.map((tab) => {
          const active = step === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              aria-current={active ? "step" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition-colors",
                active
                  ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                  : "text-muted-foreground hover:bg-surface-hover hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-sm font-mono text-[10px]",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface text-subtle-foreground ring-1 ring-border",
                )}
              >
                {tab.n}
              </span>
              <span className="text-[13px] font-medium">{tab.label}</span>
              <span className="hidden font-mono text-[10px] text-subtle-foreground sm:inline">
                {hints[tab.id]}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5">
      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
        {label}
      </dt>
      <dd className="font-mono text-[11px] tabular-nums text-foreground">{value}</dd>
    </div>
  );
}
