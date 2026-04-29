import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles, Youtube } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { StatusPill } from "@/components/loovi/StatusPill";
import { ChannelSnapshotCard } from "@/components/loovi/ChannelSnapshotCard";
import { DiagnosisList } from "@/components/loovi/DiagnosisList";
import { DEMO_CHANNEL, DEMO_DIAGNOSIS } from "@/lib/mock/intake";
import { cn } from "@/lib/utils";

type Step = "channel" | "idea" | "hypothesis" | "diagnosis";

const STEPS: { id: Step; label: string; description: string }[] = [
  { id: "channel", label: "Channel", description: "Where is this video going?" },
  { id: "idea", label: "Idea", description: "What's the experiment about?" },
  { id: "hypothesis", label: "Hypothesis", description: "What will it prove?" },
  { id: "diagnosis", label: "Diagnosis", description: "Loovi's read on the channel" },
];

export const Route = createFileRoute("/intake")({
  head: () => ({
    meta: [
      { title: "Loovi · Intake" },
      {
        name: "description",
        content:
          "Define your experiment: channel context, idea, hypothesis, and primary metric — Loovi diagnoses and proposes the brief.",
      },
      { property: "og:title", content: "Loovi · Intake" },
    ],
  }),
  component: IntakeRoute,
});

function IntakeRoute() {
  const [step, setStep] = useState<Step>("channel");
  const [channelUrl, setChannelUrl] = useState("");
  const [channelLoaded, setChannelLoaded] = useState(false);
  const [idea, setIdea] = useState("");
  const [angle, setAngle] = useState<"mystery" | "demo" | "story" | "explainer">(
    "mystery"
  );
  const [hypothesis, setHypothesis] = useState("");
  const [metric, setMetric] = useState("30s retention ≥ 50%");

  const stepIdx = STEPS.findIndex((s) => s.id === step);

  function loadChannel() {
    setChannelUrl("https://youtube.com/@quietlab");
    setChannelLoaded(true);
  }

  function next() {
    const order: Step[] = ["channel", "idea", "hypothesis", "diagnosis"];
    const i = order.indexOf(step);
    if (i < order.length - 1) setStep(order[i + 1]);
  }

  function nextMoveLabel(): { label: string; hint: string } {
    if (step === "channel" && !channelLoaded)
      return { label: "Read channel", hint: "Pulls patterns + retention" };
    if (step === "channel") return { label: "Continue to idea", hint: "Define the experiment" };
    if (step === "idea") return { label: "Set hypothesis", hint: "What will this prove?" };
    if (step === "hypothesis")
      return { label: "Run diagnosis", hint: "Loovi reads + proposes brief" };
    return { label: "Open workspace", hint: "Brief ready for editing" };
  }

  return (
    <AppShell
      nextMove={{
        ...nextMoveLabel(),
        shortcut: "⌘↵",
        onClick: next,
      }}
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-[1fr_380px]">
        {/* Form column */}
        <section className="flex min-w-0 flex-col overflow-hidden">
          <StepRail step={step} stepIdx={stepIdx} onSelect={setStep} />
          <div className="flex-1 overflow-y-auto px-6 py-8 lg:px-10">
            <div className="mx-auto flex max-w-2xl flex-col gap-8">
              {step === "channel" && (
                <ChannelStep
                  url={channelUrl}
                  setUrl={setChannelUrl}
                  loaded={channelLoaded}
                  onLoad={loadChannel}
                />
              )}
              {step === "idea" && (
                <IdeaStep
                  idea={idea}
                  setIdea={setIdea}
                  angle={angle}
                  setAngle={setAngle}
                />
              )}
              {step === "hypothesis" && (
                <HypothesisStep
                  hypothesis={hypothesis}
                  setHypothesis={setHypothesis}
                  metric={metric}
                  setMetric={setMetric}
                />
              )}
              {step === "diagnosis" && <DiagnosisStep />}
            </div>
          </div>
        </section>

        {/* Live preview column */}
        <aside className="hidden border-l border-border bg-surface/40 lg:flex lg:flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Live brief preview
            </span>
            <StatusPill
              status={step === "diagnosis" ? "REVIEW" : "GENERATED"}
              showLabel={false}
            />
          </div>
          <BriefPreview
            channelLoaded={channelLoaded}
            idea={idea}
            angle={angle}
            hypothesis={hypothesis}
            metric={metric}
          />
        </aside>
      </div>
    </AppShell>
  );
}

function StepRail({
  step,
  stepIdx,
  onSelect,
}: {
  step: Step;
  stepIdx: number;
  onSelect: (s: Step) => void;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-border bg-surface/40 px-6 py-3 lg:px-10">
      {STEPS.map((s, i) => {
        const done = i < stepIdx;
        const active = s.id === step;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelect(s.id)}
            disabled={i > stepIdx}
            aria-current={active ? "step" : undefined}
            className={cn(
              "flex flex-1 items-center gap-2 rounded-md px-3 py-2 text-left transition-colors",
              active
                ? "bg-surface-elevated"
                : done
                  ? "hover:bg-surface"
                  : "opacity-50",
              !active && !done && "cursor-not-allowed"
            )}
          >
            <span
              className={cn(
                "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[10px]",
                done
                  ? "border-success bg-success text-success-foreground"
                  : active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent text-subtle-foreground"
              )}
            >
              {done ? <Check className="h-2.5 w-2.5" strokeWidth={2.5} /> : i + 1}
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className={cn(
                  "text-[12px] font-medium",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {s.label}
              </span>
              <span className="hidden font-mono text-[10px] text-subtle-foreground md:block">
                {s.description}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function StepHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="flex flex-col gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
        {eyebrow}
      </span>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="max-w-xl text-[14px] text-muted-foreground">{description}</p>
    </header>
  );
}

function ChannelStep({
  url,
  setUrl,
  loaded,
  onLoad,
}: {
  url: string;
  setUrl: (v: string) => void;
  loaded: boolean;
  onLoad: () => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader
        eyebrow="Step 1"
        title="Where does this video live?"
        description="Paste a YouTube channel URL — Loovi reads recent videos to ground every later decision in real audience signal."
      />
      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Channel URL
        </label>
        <div className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 focus-within:border-border-strong">
          <Youtube className="h-4 w-4 shrink-0 text-destructive" strokeWidth={1.5} />
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://youtube.com/@yourchannel"
            className="flex-1 bg-transparent text-[14px] text-foreground placeholder:text-subtle-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onLoad}
            className="inline-flex items-center gap-1.5 rounded border border-border bg-surface-elevated px-2 py-1 font-mono text-[10px] text-foreground transition-colors hover:bg-surface-hover"
          >
            <Sparkles className="h-3 w-3 text-primary" strokeWidth={2} />
            Read channel
          </button>
        </div>
        <p className="font-mono text-[10px] text-subtle-foreground">
          Or skip — you can attach a channel later from settings.
        </p>
      </div>
      {loaded && <ChannelSnapshotCard channel={DEMO_CHANNEL} />}
    </div>
  );
}

const ANGLES = [
  { id: "mystery", label: "Mystery-first", hint: "Question or puzzle in 0-3s" },
  { id: "demo", label: "Demonstration", hint: "Visible thing happening upfront" },
  { id: "story", label: "Story", hint: "Character + tension + resolution" },
  { id: "explainer", label: "Explainer", hint: "Topic introduction → payoff" },
] as const;

function IdeaStep({
  idea,
  setIdea,
  angle,
  setAngle,
}: {
  idea: string;
  setIdea: (v: string) => void;
  angle: "mystery" | "demo" | "story" | "explainer";
  setAngle: (a: "mystery" | "demo" | "story" | "explainer") => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader
        eyebrow="Step 2"
        title="What's the experiment?"
        description="One sentence is enough — Loovi will sharpen it into a brief."
      />
      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          The idea
        </label>
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="A coin and a feather fall at the same speed in a vacuum — and most people get this wrong."
          rows={3}
          className="resize-none rounded-md border border-border bg-background p-3 text-[14px] text-foreground placeholder:text-subtle-foreground focus:border-border-strong focus:outline-none"
        />
        <span className="font-mono text-[10px] text-subtle-foreground">
          {idea.length} chars
        </span>
      </div>
      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Angle
        </label>
        <div className="grid gap-2 sm:grid-cols-2">
          {ANGLES.map((a) => {
            const active = a.id === angle;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => setAngle(a.id)}
                className={cn(
                  "flex flex-col items-start gap-1 rounded-md border p-3 text-left transition-colors",
                  active
                    ? "border-primary/60 bg-primary/10"
                    : "border-border bg-background hover:bg-surface-hover"
                )}
              >
                <span className="text-[13px] font-medium text-foreground">
                  {a.label}
                </span>
                <span className="font-mono text-[10px] text-subtle-foreground">
                  {a.hint}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function HypothesisStep({
  hypothesis,
  setHypothesis,
  metric,
  setMetric,
}: {
  hypothesis: string;
  setHypothesis: (v: string) => void;
  metric: string;
  setMetric: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader
        eyebrow="Step 3"
        title="What does success look like?"
        description="A clear hypothesis + a primary metric. Both will appear on the analytics card."
      />
      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Hypothesis
        </label>
        <textarea
          value={hypothesis}
          onChange={(e) => setHypothesis(e.target.value)}
          placeholder="Mystery-first openings will hold ≥ 50% of viewers past the 30-second mark on this channel."
          rows={3}
          className="resize-none rounded-md border border-border bg-background p-3 text-[14px] text-foreground placeholder:text-subtle-foreground focus:border-border-strong focus:outline-none"
        />
      </div>
      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Primary metric
        </label>
        <input
          value={metric}
          onChange={(e) => setMetric(e.target.value)}
          className="rounded-md border border-border bg-background p-3 text-[14px] text-foreground placeholder:text-subtle-foreground focus:border-border-strong focus:outline-none"
        />
        <p className="font-mono text-[10px] text-subtle-foreground">
          Loovi tracks this end-to-end and seeds it into the next experiment's intake.
        </p>
      </div>
    </div>
  );
}

function DiagnosisStep() {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader
        eyebrow="Step 4"
        title="What Loovi found"
        description="Three things to know before we draft the brief — patterns, opportunities, and risks pulled from your channel."
      />
      <DiagnosisList insights={DEMO_DIAGNOSIS} />
      <button
        type="button"
        className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Draft brief and open workspace
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
    </div>
  );
}

function BriefPreview({
  channelLoaded,
  idea,
  angle,
  hypothesis,
  metric,
}: {
  channelLoaded: boolean;
  idea: string;
  angle: string;
  hypothesis: string;
  metric: string;
}) {
  const angleLabel =
    ANGLES.find((a) => a.id === angle)?.label ?? "Mystery-first";
  return (
    <div className="flex flex-1 flex-col divide-y divide-border overflow-y-auto">
      <PreviewRow label="Channel">
        {channelLoaded ? DEMO_CHANNEL.name : <Pending text="Waiting for channel" />}
      </PreviewRow>
      <PreviewRow label="Promise">
        {idea ? (
          <span className="text-foreground">{idea}</span>
        ) : (
          <Pending text="Waiting for idea" />
        )}
      </PreviewRow>
      <PreviewRow label="Format">
        <span className="text-foreground">{angleLabel} · 60–90s</span>
      </PreviewRow>
      <PreviewRow label="Hypothesis">
        {hypothesis ? (
          <span className="text-foreground">{hypothesis}</span>
        ) : (
          <Pending text="Waiting for hypothesis" />
        )}
      </PreviewRow>
      <PreviewRow label="Primary metric">
        <span className="text-foreground">{metric}</span>
      </PreviewRow>
    </div>
  );
}

function PreviewRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 px-5 py-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </span>
      <div className="text-[13px] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  );
}

function Pending({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="loovi-shimmer h-3 w-3/4 rounded" />
      <span className="loovi-shimmer h-3 w-1/2 rounded" />
      <span className="font-mono text-[10px] text-subtle-foreground">{text}</span>
    </div>
  );
}
