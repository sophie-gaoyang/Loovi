import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles, Youtube } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { StatusPill } from "@/components/loovi/StatusPill";
import { ChannelSnapshotCard } from "@/components/loovi/ChannelSnapshotCard";
import { DiagnosisList } from "@/components/loovi/DiagnosisList";
import { LookProfileCard } from "@/components/loovi/LookProfileCard";
import { DEMO_CHANNEL, DEMO_DIAGNOSIS } from "@/lib/mock/intake";
import {
  DEMO_CHANNEL_LOOK,
  RECOMMENDED_SHAPE_ID,
  VIDEO_SHAPES,
  formatFromShape,
  shapeById,
  type ShapeId,
} from "@/lib/look-shape";
import { cn } from "@/lib/utils";

type Step = "channel" | "idea" | "hypothesis" | "diagnosis";

const STEPS: { id: Step; label: string; description: string }[] = [
  { id: "channel", label: "Channel", description: "Where this video lives" },
  { id: "idea", label: "Idea + Shape", description: "What you're making" },
  { id: "hypothesis", label: "Success bar", description: "What you'll measure" },
  { id: "diagnosis", label: "Diagnosis", description: "Loovi's read" },
];

export const Route = createFileRoute("/intake")({
  head: () => ({
    meta: [
      { title: "Loovi · Set up" },
      {
        name: "description",
        content:
          "Ground this video in your channel: confirm the Look, pick a Shape, set the success bar.",
      },
      { property: "og:title", content: "Loovi · Set up" },
    ],
  }),
  component: IntakeRoute,
});

function IntakeRoute() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("channel");
  const [channelUrl, setChannelUrl] = useState("");
  const [channelLoaded, setChannelLoaded] = useState(false);
  const [lookConfirmed, setLookConfirmed] = useState(false);
  const [lookAdjustOpen, setLookAdjustOpen] = useState(false);
  const [idea, setIdea] = useState("");
  const [shapeId, setShapeId] = useState<ShapeId>(RECOMMENDED_SHAPE_ID);
  const [prediction, setPrediction] = useState("");
  const [metric, setMetric] = useState("30s retention ≥ 50%");

  const stepIdx = STEPS.findIndex((s) => s.id === step);
  const shape = shapeById(shapeId);

  function loadChannel() {
    setChannelUrl("https://youtube.com/@samplechannel");
    setChannelLoaded(true);
    setLookConfirmed(false);
  }

  function next() {
    if (step === "channel" && !channelLoaded) {
      loadChannel();
      return;
    }
    if (step === "channel" && channelLoaded && !lookConfirmed) {
      setLookConfirmed(true);
      return;
    }
    if (step === "diagnosis") {
      navigate({ to: "/workspace", search: { stage: "brief" } });
      return;
    }
    const order: Step[] = ["channel", "idea", "hypothesis", "diagnosis"];
    const i = order.indexOf(step);
    if (i < order.length - 1) setStep(order[i + 1]);
  }

  function nextMoveLabel(): { label: string; hint: string } {
    if (step === "channel" && !channelLoaded)
      return { label: "Read channel", hint: "Pulls patterns + a suggested Look" };
    if (step === "channel" && !lookConfirmed)
      return { label: "Use this Look", hint: "Confirm the suggested Look" };
    if (step === "channel") return { label: "Continue to idea", hint: "Pick Shape for this video" };
    if (step === "idea")
      return { label: "Set the success bar", hint: "Prediction + primary metric" };
    if (step === "hypothesis")
      return { label: "Run diagnosis", hint: "Loovi reads + proposes brief" };
    return { label: "Open brief", hint: "Look + Shape locked into Make video" };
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
        <section className="flex min-w-0 flex-col overflow-hidden">
          <StepRail step={step} stepIdx={stepIdx} onSelect={setStep} />
          <div className="flex-1 overflow-y-auto px-6 pb-24 pt-8 lg:px-10">
            <div className="mx-auto flex max-w-2xl flex-col gap-8">
              {step === "channel" && (
                <ChannelStep
                  url={channelUrl}
                  setUrl={setChannelUrl}
                  loaded={channelLoaded}
                  lookConfirmed={lookConfirmed}
                  lookAdjustOpen={lookAdjustOpen}
                  onLoad={loadChannel}
                  onConfirmLook={() => setLookConfirmed(true)}
                  onAdjustLook={() => setLookAdjustOpen((o) => !o)}
                />
              )}
              {step === "idea" && (
                <IdeaStep idea={idea} setIdea={setIdea} shapeId={shapeId} setShapeId={setShapeId} />
              )}
              {step === "hypothesis" && (
                <SuccessStep
                  prediction={prediction}
                  setPrediction={setPrediction}
                  metric={metric}
                  setMetric={setMetric}
                  shapeLabel={shape.label}
                />
              )}
              {step === "diagnosis" && (
                <DiagnosisStep
                  lookSummary={DEMO_CHANNEL_LOOK.summary}
                  shapeFormat={formatFromShape(shape)}
                  onOpenWorkspace={() => navigate({ to: "/workspace", search: { stage: "brief" } })}
                />
              )}
            </div>
          </div>
        </section>

        <aside className="hidden border-l border-border bg-surface/40 lg:flex lg:flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Live brief preview
            </span>
            <StatusPill status={step === "diagnosis" ? "REVIEW" : "GENERATED"} showLabel={false} />
          </div>
          <BriefPreview
            channelLoaded={channelLoaded}
            lookConfirmed={lookConfirmed}
            idea={idea}
            shapeId={shapeId}
            prediction={prediction}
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
              active ? "bg-surface-elevated" : done ? "hover:bg-surface" : "opacity-50",
              !active && !done && "cursor-not-allowed",
            )}
          >
            <span
              className={cn(
                "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[10px]",
                done
                  ? "border-success bg-success text-success-foreground"
                  : active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent text-subtle-foreground",
              )}
            >
              {done ? <Check className="h-2.5 w-2.5" strokeWidth={2.5} /> : i + 1}
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className={cn(
                  "text-[12px] font-medium",
                  active ? "text-foreground" : "text-muted-foreground",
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
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="max-w-xl text-[14px] text-muted-foreground">{description}</p>
    </header>
  );
}

function ChannelStep({
  url,
  setUrl,
  loaded,
  lookConfirmed,
  lookAdjustOpen,
  onLoad,
  onConfirmLook,
  onAdjustLook,
}: {
  url: string;
  setUrl: (v: string) => void;
  loaded: boolean;
  lookConfirmed: boolean;
  lookAdjustOpen: boolean;
  onLoad: () => void;
  onConfirmLook: () => void;
  onAdjustLook: () => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader
        eyebrow="Step 1 · Channel + Look"
        title="Where does this video live?"
        description="Paste a YouTube channel URL. Loovi reads recent videos, then suggests a channel Look — the visual + voice rules that should stay stable across videos."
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
      {loaded && (
        <LookProfileCard
          look={DEMO_CHANNEL_LOOK}
          variant="confirm"
          confirmed={lookConfirmed}
          onConfirm={onConfirmLook}
          onAdjust={onAdjustLook}
        />
      )}
      {loaded && lookAdjustOpen && (
        <div className="rounded-xl border border-border bg-background/60 p-4">
          <LookProfileCard look={DEMO_CHANNEL_LOOK} variant="full" />
          <p className="mt-3 text-[12px] text-muted-foreground">
            Full Look edits live under <span className="text-foreground">Channel memory</span>. For
            the demo, confirming keeps the suggested Look as written.
          </p>
        </div>
      )}
    </div>
  );
}

function IdeaStep({
  idea,
  setIdea,
  shapeId,
  setShapeId,
}: {
  idea: string;
  setIdea: (v: string) => void;
  shapeId: ShapeId;
  setShapeId: (a: ShapeId) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader
        eyebrow="Step 2 · Idea + Shape"
        title="What are you making — and how does it open?"
        description="One sentence for the idea. Then pick this video’s Shape — not a visual theme. Shape is the opening angle, length, and tone for this project only."
      />
      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          The idea
        </label>
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Some oceans glow electric blue at night — and most people guess wrong about why."
          rows={3}
          className="resize-none rounded-md border border-border bg-background p-3 text-[14px] text-foreground placeholder:text-subtle-foreground focus:border-border-strong focus:outline-none"
        />
        <span className="font-mono text-[10px] text-subtle-foreground">{idea.length} chars</span>
      </div>
      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <div className="flex flex-col gap-1">
          <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Shape for this video
          </label>
          <p className="text-[12px] text-muted-foreground">
            Loovi recommends one from your channel. The others are alternatives — not equal presets.
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {VIDEO_SHAPES.map((s) => {
            const active = s.id === shapeId;
            const recommended = s.id === RECOMMENDED_SHAPE_ID;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setShapeId(s.id)}
                className={cn(
                  "flex flex-col items-start gap-1.5 rounded-md border p-3 text-left transition-colors",
                  active
                    ? "border-primary/60 bg-primary/10"
                    : "border-border bg-background hover:bg-surface-hover",
                )}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="text-[13px] font-medium text-foreground">{s.label}</span>
                  {recommended && (
                    <span className="rounded border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-primary">
                      Recommended
                    </span>
                  )}
                </span>
                <span className="text-[12px] text-muted-foreground">{s.hint}</span>
                <span className="font-mono text-[10px] text-subtle-foreground">{s.why}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SuccessStep({
  prediction,
  setPrediction,
  metric,
  setMetric,
  shapeLabel,
}: {
  prediction: string;
  setPrediction: (v: string) => void;
  metric: string;
  setMetric: (v: string) => void;
  shapeLabel: string;
}) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader
        eyebrow="Step 3 · Success bar"
        title="What does success look like?"
        description="A clear prediction + a primary metric. Results will judge this video against both."
      />
      <div className="loovi-elevation flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
        <label className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Prediction
        </label>
        <textarea
          value={prediction}
          onChange={(e) => setPrediction(e.target.value)}
          placeholder={`${shapeLabel} openings will hold ≥ 50% of viewers past the 30-second mark on this channel.`}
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
          Loovi tracks this end-to-end and seeds it into the next video’s set-up.
        </p>
      </div>
    </div>
  );
}

function DiagnosisStep({
  lookSummary,
  shapeFormat,
  onOpenWorkspace,
}: {
  lookSummary: string;
  shapeFormat: string;
  onOpenWorkspace: () => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <StepHeader
        eyebrow="Step 4 · Diagnosis"
        title="What Loovi found"
        description="Patterns, opportunities, and risks from your channel — then a brief that already carries your Look and Shape."
      />
      <div className="loovi-elevation flex flex-col gap-2 rounded-xl border border-primary/30 bg-primary/5 p-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Going into the brief
        </span>
        <p className="text-[13px] text-foreground">
          Look: {lookSummary}
          <span className="text-subtle-foreground"> · </span>
          Shape: {shapeFormat}
        </p>
      </div>
      <DiagnosisList insights={DEMO_DIAGNOSIS} />
      <button
        type="button"
        onClick={onOpenWorkspace}
        className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Draft brief and open Make video
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
    </div>
  );
}

function BriefPreview({
  channelLoaded,
  lookConfirmed,
  idea,
  shapeId,
  prediction,
  metric,
}: {
  channelLoaded: boolean;
  lookConfirmed: boolean;
  idea: string;
  shapeId: ShapeId;
  prediction: string;
  metric: string;
}) {
  const shape = shapeById(shapeId);
  return (
    <div className="flex flex-1 flex-col divide-y divide-border overflow-y-auto">
      <PreviewRow label="Channel">
        {channelLoaded ? DEMO_CHANNEL.name : <Pending text="Waiting for channel" />}
      </PreviewRow>
      <PreviewRow label="Look">
        {lookConfirmed ? (
          <span className="text-foreground">{DEMO_CHANNEL_LOOK.summary}</span>
        ) : channelLoaded ? (
          <Pending text="Confirm the Look" />
        ) : (
          <Pending text="Waiting for channel" />
        )}
      </PreviewRow>
      <PreviewRow label="Promise">
        {idea ? (
          <span className="text-foreground">{idea}</span>
        ) : (
          <Pending text="Waiting for idea" />
        )}
      </PreviewRow>
      <PreviewRow label="Shape">
        <span className="text-foreground">{formatFromShape(shape)}</span>
      </PreviewRow>
      <PreviewRow label="Prediction">
        {prediction ? (
          <span className="text-foreground">{prediction}</span>
        ) : (
          <Pending text="Waiting for prediction" />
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
      <div className="text-[13px] leading-relaxed text-muted-foreground">{children}</div>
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
