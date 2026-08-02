import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Youtube,
  Sparkles,
  Image as ImageIcon,
  Film,
  Mic,
  Keyboard,
  Bell,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { GenerationStrategyPicker } from "@/components/loovi/GenerationStrategyPicker";
import { StageScaffold } from "@/components/loovi/StageScaffold";
import type { GenerationTierId } from "@/lib/model-routing";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Loovi · Settings" },
      {
        name: "description",
        content: "Workspace, density, keyboard shortcuts, integrations, and model slots.",
      },
      { property: "og:title", content: "Loovi · Settings" },
    ],
  }),
  component: SettingsRoute,
});

interface Integration {
  id: string;
  name: string;
  icon: typeof Youtube;
  status: "connected" | "action_needed" | "disconnected";
  detail: string;
}

const INTEGRATIONS: Integration[] = [
  {
    id: "yt",
    name: "YouTube",
    icon: Youtube,
    status: "connected",
    detail: "Sample channel · 28.4k subs · last sync 2m ago",
  },
  {
    id: "drive",
    name: "Google Drive",
    icon: ImageIcon,
    status: "connected",
    detail: "Asset bucket · 1.2 GB used",
  },
  {
    id: "slack",
    name: "Slack",
    icon: Bell,
    status: "action_needed",
    detail: "Reauthorize · token expires in 3 days",
  },
];

interface ModelSlot {
  stage: string;
  current: string;
  alternatives: string[];
  pinned: boolean;
}

const MODEL_SLOTS: ModelSlot[] = [
  {
    stage: "Diagnosis",
    current: "gpt-5 · diagnose-v4",
    alternatives: ["claude-4.5 · diagnose-v2"],
    pinned: true,
  },
  {
    stage: "Brief",
    current: "gpt-5 · brief-v6",
    alternatives: ["claude-4.5 · brief-v3"],
    pinned: false,
  },
  {
    stage: "Scene graph",
    current: "claude-4.5 · scene-v3",
    alternatives: ["gpt-5 · scene-v5", "gemini-2.5 · scene-v1"],
    pinned: false,
  },
  {
    stage: "Image",
    current: "imagen-4 · still",
    alternatives: ["flux-pro", "sdxl-turbo"],
    pinned: true,
  },
  {
    stage: "Video",
    current: "seedance-2.5 · short",
    alternatives: ["kling-3.0", "kling-3.0-omni", "runway-gen-4.5", "veo-3.1", "pika-2.5"],
    pinned: false,
  },
  {
    stage: "Voice",
    current: "elevenlabs · v3",
    alternatives: ["openai-tts · alloy"],
    pinned: false,
  },
];

const SHORTCUTS: { keys: string; label: string }[] = [
  { keys: "⌘K", label: "Open command palette" },
  { keys: "⌘↵", label: "Run next move" },
  { keys: "G I", label: "Go to Intake" },
  { keys: "G W", label: "Go to Workspace" },
  { keys: "G P", label: "Go to Packaging" },
  { keys: "/", label: "Focus search" },
  { keys: "[ / ]", label: "Prev / next scene" },
  { keys: "A", label: "Approve current artifact" },
];

function SettingsRoute() {
  const [videoTier, setVideoTier] = useState<GenerationTierId>("balanced");
  const [audioTier, setAudioTier] = useState<GenerationTierId>("balanced");

  return (
    <AppShell>
      <StageScaffold
        stageId="intake"
        eyebrow="Settings"
        title="Workspace settings"
        description="Density, keyboard shortcuts, integrations, and the model slots that power each stage of the loop."
      >
        <div className="flex flex-col gap-10">
          <Section
            eyebrow="Workspace"
            title="Appearance & density"
            description="Loovi is dark-only in v1. Density controls scale spacing across the shell."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <ChoiceRow
                label="Theme"
                options={[
                  { id: "dark", label: "Dark", active: true, hint: "Default" },
                  {
                    id: "light",
                    label: "Light",
                    active: false,
                    hint: "Coming soon",
                    disabled: true,
                  },
                ]}
              />
              <ChoiceRow
                label="Density"
                options={[
                  { id: "compact", label: "Compact", active: false },
                  { id: "default", label: "Default", active: true },
                  { id: "comfortable", label: "Comfortable", active: false },
                ]}
              />
            </div>
          </Section>

          <Section
            eyebrow="Integrations"
            title="Connected accounts"
            description="Sources for channel data, asset storage, and notifications."
          >
            <ul className="loovi-elevation divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
              {INTEGRATIONS.map((i) => {
                const Icon = i.icon;
                return (
                  <li key={i.id} className="flex items-center gap-3 px-5 py-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] text-foreground">{i.name}</div>
                      <div className="text-[12px] text-subtle-foreground">{i.detail}</div>
                    </div>
                    <StatusChip status={i.status} />
                    <button
                      type="button"
                      className="rounded-md border border-border bg-background px-2.5 py-1 text-[12px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
                    >
                      {i.status === "connected" ? "Manage" : "Reconnect"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section
            eyebrow="Generation defaults"
            title="Choose the outcome, not the vendor"
            description="Balanced is the default. Loovi picks the exact model and shows its estimate before every run; you can override one asset without changing the whole project."
          >
            <div className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5">
              <div className="flex flex-col gap-2">
                <div>
                  <h3 className="text-[14px] font-medium text-foreground">Video</h3>
                  <p className="text-[12px] text-muted-foreground">
                    Use Best selectively for the hook or a hero shot; drafts rarely need it.
                  </p>
                </div>
                <GenerationStrategyPicker kind="video" value={videoTier} onChange={setVideoTier} />
              </div>
              <div className="h-px bg-border" />
              <div className="flex flex-col gap-2">
                <div>
                  <h3 className="text-[14px] font-medium text-foreground">Voice</h3>
                  <p className="text-[12px] text-muted-foreground">
                    Preview cheaply, then use expressive voice only after narration is approved.
                  </p>
                </div>
                <GenerationStrategyPicker kind="audio" value={audioTier} onChange={setAudioTier} />
              </div>
              <p className="font-mono text-[10px] leading-relaxed text-subtle-foreground">
                Prices are estimates shown before generation. You pay for completed runs; failed
                provider jobs are not charged. Actual model, cost, latency, and evaluation remain in
                the harness.
              </p>
            </div>
          </Section>

          <Section
            eyebrow="Advanced routing"
            title="Pin an exact model"
            description="Optional power-user controls. Auto lets Loovi route by Look, shot type, quality evaluations, availability, and your selected budget tier."
          >
            <div className="loovi-elevation overflow-hidden rounded-xl border border-border bg-surface">
              <div className="hidden grid-cols-12 gap-3 border-b border-border px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground sm:grid">
                <div className="col-span-3">Stage</div>
                <div className="col-span-4">Current model</div>
                <div className="col-span-4">Alternatives in slot</div>
                <div className="col-span-1 text-right">Pinned</div>
              </div>
              <ul className="divide-y divide-border">
                {MODEL_SLOTS.map((s) => (
                  <li
                    key={s.stage}
                    className="grid grid-cols-12 items-center gap-3 px-5 py-3 text-[13px]"
                  >
                    <div className="col-span-12 sm:col-span-3 flex items-center gap-2 text-foreground">
                      <ModelStageIcon stage={s.stage} />
                      {s.stage}
                    </div>
                    <div className="col-span-12 sm:col-span-4 font-mono text-[12px] text-foreground">
                      {s.current}
                    </div>
                    <div className="col-span-12 sm:col-span-4 flex flex-wrap gap-1">
                      {s.alternatives.map((a) => (
                        <span
                          key={a}
                          className="rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                    <div className="col-span-12 sm:col-span-1 sm:text-right">
                      <PinToggle pinned={s.pinned} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section
            eyebrow="Keyboard"
            title="Shortcuts"
            description="Loovi is built keyboard-first. Press ⌘K anywhere to jump."
          >
            <div className="loovi-elevation grid gap-x-6 gap-y-2 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2">
              {SHORTCUTS.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between gap-3 border-b border-border/50 py-1.5 text-[13px] last:border-b-0"
                >
                  <span className="text-muted-foreground">{s.label}</span>
                  <kbd className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] tabular-nums text-foreground">
                    {s.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </StageScaffold>
    </AppShell>
  );
}

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle-foreground">
          {eyebrow}
        </span>
        <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
        <p className="max-w-2xl text-[13px] text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  );
}

function ChoiceRow({
  label,
  options,
}: {
  label: string;
  options: { id: string; label: string; active: boolean; hint?: string; disabled?: boolean }[];
}) {
  return (
    <div className="loovi-elevation flex flex-col gap-2 rounded-xl border border-border bg-surface p-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            disabled={o.disabled}
            className={cn(
              "rounded-md border px-2.5 py-1 text-[12px] transition-colors",
              o.active
                ? "border-primary/40 bg-primary/10 text-foreground"
                : "border-border bg-background text-muted-foreground hover:bg-surface-hover hover:text-foreground",
              o.disabled && "cursor-not-allowed opacity-50",
            )}
          >
            {o.label}
            {o.hint && (
              <span className="ml-1 font-mono text-[10px] text-subtle-foreground">· {o.hint}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function StatusChip({ status }: { status: Integration["status"] }) {
  if (status === "connected") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-success/30 bg-success/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-success">
        <CheckCircle2 className="h-3 w-3" strokeWidth={2} />
        Connected
      </span>
    );
  }
  if (status === "action_needed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-warning/30 bg-warning/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-warning">
        <AlertCircle className="h-3 w-3" strokeWidth={2} />
        Action needed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
      Disconnected
    </span>
  );
}

function PinToggle({ pinned }: { pinned: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]",
        pinned
          ? "border-primary/40 bg-primary/10 text-primary"
          : "border-border bg-background text-subtle-foreground",
      )}
    >
      {pinned ? "Pinned" : "Auto"}
    </span>
  );
}

function ModelStageIcon({ stage }: { stage: string }) {
  const Icon =
    stage === "Image"
      ? ImageIcon
      : stage === "Video"
        ? Film
        : stage === "Voice"
          ? Mic
          : stage === "Keyboard"
            ? Keyboard
            : Sparkles;
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
      <Icon className="h-3 w-3" strokeWidth={1.75} />
    </span>
  );
}
