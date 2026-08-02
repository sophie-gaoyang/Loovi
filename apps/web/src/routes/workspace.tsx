import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Captions,
  Check,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { GenerationStrategyPicker } from "@/components/loovi/GenerationStrategyPicker";
import { HarnessMetadataPanel } from "@/components/loovi/HarnessMetadataPanel";
import { BriefCard } from "@/components/loovi/BriefCard";
import { SceneStrip } from "@/components/loovi/SceneStrip";
import { SceneInspector } from "@/components/loovi/SceneInspector";
import { SceneThumb } from "@/components/loovi/SceneThumb";
import { SceneTimeline } from "@/components/loovi/SceneTimeline";
import { AssetCard } from "@/components/loovi/AssetCard";
import { SlashMenu, type SlashCommand } from "@/components/loovi/SlashMenu";
import { EditLineageDrawer } from "@/components/loovi/EditLineageDrawer";
import { StatusPill } from "@/components/loovi/StatusPill";
import {
  DEMO_BRIEF,
  DEMO_LINEAGE,
  DEMO_SCENES,
  DEMO_ASSETS,
  SCENE_HARNESS,
  type DemoScene,
} from "@/lib/mock/workspace";
import { LOOP_STAGES, type StageId } from "@/lib/loop/stages";
import {
  estimatedRouteCost,
  formatUsd,
  routeFor,
  type GenerationTierId,
} from "@/lib/model-routing";
import { cn } from "@/lib/utils";

type WorkspaceStage = Extract<StageId, "brief" | "scene-graph" | "media-generation" | "assembly">;

/**
 * Sub-steps of "Make video", labelled by the job rather than by the artifact
 * type. The loop rail in the header already carries the nine-stage numbering,
 * so these stay short and don't repeat it.
 */
const WORKSPACE_STAGES: { id: WorkspaceStage; label: string }[] = [
  { id: "brief", label: "Brief" },
  { id: "scene-graph", label: "Scenes" },
  { id: "media-generation", label: "Assets" },
  { id: "assembly", label: "Final cut" },
];

type StageTabSearch = { stage?: WorkspaceStage };

export const Route = createFileRoute("/workspace")({
  validateSearch: (s: Record<string, unknown>): StageTabSearch => {
    const stage = s.stage as string | undefined;
    if (
      stage === "brief" ||
      stage === "scene-graph" ||
      stage === "media-generation" ||
      stage === "assembly"
    ) {
      return { stage };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Loovi · Workspace" },
      {
        name: "description",
        content: "Edit the brief, scene graph, assets, and assembly. Inspect every AI run.",
      },
      { property: "og:title", content: "Loovi · Workspace" },
    ],
  }),
  component: WorkspaceRoute,
});

function WorkspaceRoute() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const stage: WorkspaceStage = search.stage ?? "scene-graph";

  const [scenes, setScenes] = useState<DemoScene[]>(DEMO_SCENES);
  const [activeSceneId, setActiveSceneId] = useState<string>(DEMO_SCENES[2].id);
  const [slashOpen, setSlashOpen] = useState(false);
  const [lineageOpen, setLineageOpen] = useState(false);
  const [lineageField, setLineageField] = useState<string | undefined>();

  const activeScene = scenes.find((s) => s.id === activeSceneId) ?? scenes[0];
  const pendingScene = scenes.find((s) => s.status === "REVIEW" || s.status === "GENERATED");

  function setSceneStatus(sceneId: string, status: DemoScene["status"]) {
    setScenes((prev) => prev.map((s) => (s.id === sceneId ? { ...s, status } : s)));
  }

  function setStage(next: WorkspaceStage) {
    navigate({ search: { stage: next } });
  }

  function openLineage(field?: string) {
    setLineageField(field);
    setLineageOpen(true);
  }

  const slashCommands: SlashCommand[] = [
    {
      id: "regen-scene",
      label: "Regenerate this scene",
      hint: "scene/regenerate",
      shortcut: "⌘⇧R",

      onSelect: () => console.info("[loovi] regenerate scene", activeSceneId),
    },
    {
      id: "split-scene",
      label: "Split scene at cursor",
      hint: "scene/split",
      onSelect: () => console.info("[loovi] split scene"),
    },
    {
      id: "rewrite-narration",
      label: "Rewrite narration",
      hint: "narration/rewrite",
      shortcut: "⌘⇧N",
      onSelect: () => console.info("[loovi] rewrite narration"),
    },
    {
      id: "regen-brief",
      label: "Regenerate brief from diagnosis",
      hint: "brief/regenerate",
      onSelect: () => setStage("brief"),
    },
    {
      id: "open-lineage",
      label: "Open edit lineage",
      hint: "lineage/open",
      shortcut: "⌘L",
      onSelect: () => openLineage(),
    },
    {
      id: "approve",
      label: "Approve this scene",
      hint: "scene/approve",
      shortcut: "⌘↵",
      onSelect: () => setSceneStatus(activeSceneId, "APPROVED"),
    },
  ];

  /**
   * One next move per sub-step, and every one of them moves the user forward.
   * On Scenes it approves what you're looking at first, then walks you to the
   * next scene that still needs a decision.
   */
  const remaining = scenes.filter((s) => s.status !== "APPROVED").length;
  const nextMove =
    stage === "brief"
      ? {
          label: "Approve brief",
          hint: "Locks the promise + hook, then opens Scenes",
          shortcut: "⌘↵",
          onClick: () => setStage("scene-graph"),
        }
      : stage === "scene-graph"
        ? activeScene.status !== "APPROVED"
          ? {
              label: `Approve scene ${activeScene.index}`,
              hint: `${remaining} of ${scenes.length} scenes still need you`,
              shortcut: "⌘↵",
              onClick: () => setSceneStatus(activeScene.id, "APPROVED"),
            }
          : pendingScene
            ? {
                label: `Review scene ${pendingScene.index}`,
                hint: `${remaining} of ${scenes.length} scenes still need you`,
                shortcut: "⌘↵",
                onClick: () => setActiveSceneId(pendingScene.id),
              }
            : {
                label: "Go to assets",
                hint: "All scenes approved",
                shortcut: "⌘↵",
                onClick: () => setStage("media-generation"),
              }
        : stage === "media-generation"
          ? {
              label: "Continue to final cut",
              hint: "Remaining assets keep generating in the background",
              shortcut: "⌘↵",
              onClick: () => setStage("assembly"),
            }
          : {
              label: "Lock cut & continue",
              hint: "Freezes this version, then opens Titles & thumbs",
              shortcut: "⌘↵",
              onClick: () => navigate({ to: "/packaging" }),
            };

  // ⌘⇧K opens the insert/regenerate menu — plain ⌘K stays with the global
  // "jump to anywhere" palette so the same key never means two things.
  // ⌘↵ always runs whatever the next-move bar currently offers.
  const nextMoveRef = useRef(nextMove);
  nextMoveRef.current = nextMove;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSlashOpen((o) => !o);
      } else if (mod && e.key === "Enter") {
        e.preventDefault();
        nextMoveRef.current.onClick?.();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AppShell nextMove={nextMove}>
      <WorkspaceLayout
        stage={stage}
        onStageChange={setStage}
        onOpenSlash={() => setSlashOpen(true)}
        scenes={scenes}
        activeScene={activeScene}
        onSceneSelect={setActiveSceneId}
        onSceneStatusChange={setSceneStatus}
        onOpenLineage={openLineage}
      />
      <SlashMenu open={slashOpen} onOpenChange={setSlashOpen} commands={slashCommands} />
      <EditLineageDrawer
        open={lineageOpen}
        onOpenChange={setLineageOpen}
        title={lineageField ? `Brief · ${lineageField}` : "Glowing ocean short"}
        entries={DEMO_LINEAGE}
        filterField={lineageField}
      />
    </AppShell>
  );
}

interface LayoutProps {
  stage: WorkspaceStage;
  onStageChange: (s: WorkspaceStage) => void;
  onOpenSlash: () => void;
  scenes: DemoScene[];
  activeScene: DemoScene;
  onSceneSelect: (id: string) => void;
  onSceneStatusChange: (id: string, status: DemoScene["status"]) => void;
  onOpenLineage: (field?: string) => void;
}

function WorkspaceLayout({
  stage,
  onStageChange,
  onOpenSlash,
  scenes,
  activeScene,
  onSceneSelect,
  onSceneStatusChange,
  onOpenLineage,
}: LayoutProps) {
  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-[1fr_340px]">
      {/* Center: artifact editor */}
      <section className="flex min-w-0 flex-col overflow-hidden">
        <StageTabs stage={stage} onChange={onStageChange} onOpenSlash={onOpenSlash} />
        <div className="flex-1 overflow-y-auto px-6 pb-24 pt-6 lg:px-8">
          {stage === "brief" && <BriefEditor onOpenLineage={onOpenLineage} />}
          {stage === "scene-graph" && (
            <SceneGraphEditor
              scenes={scenes}
              activeSceneId={activeScene.id}
              onSceneSelect={onSceneSelect}
            />
          )}
          {stage === "media-generation" && <MediaEditor />}
          {stage === "assembly" && <AssemblyEditor />}
        </div>
      </section>

      {/* Right: details for whatever is selected — only on lg+ */}
      <div className="hidden lg:block">
        {stage === "scene-graph" ? (
          <SceneInspector
            scene={activeScene}
            harness={SCENE_HARNESS}
            onApprove={(id) => onSceneStatusChange(id, "APPROVED")}
            onRequestChanges={(id) => onSceneStatusChange(id, "REVIEW")}
            onRegenerate={(id) => onSceneStatusChange(id, "RUNNING")}
            onOpenLineage={() => onOpenLineage()}
          />
        ) : (
          <HarnessMetadataPanel
            metadata={stage === "brief" ? DEMO_BRIEF.harness : SCENE_HARNESS}
            onOpenLineage={() => onOpenLineage()}
          />
        )}
      </div>
    </div>
  );
}

function StageTabs({
  stage,
  onChange,
  onOpenSlash,
}: {
  stage: WorkspaceStage;
  onChange: (s: WorkspaceStage) => void;
  onOpenSlash: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border bg-surface/40 px-6 py-2 lg:px-8">
      <nav aria-label="Steps in making this video" className="flex items-center gap-1">
        {WORKSPACE_STAGES.map((tab, i) => {
          const s = LOOP_STAGES.find((x) => x.id === tab.id)!;
          const active = stage === tab.id;
          const Icon = s.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] transition-colors",
                active
                  ? "bg-surface-elevated text-foreground"
                  : "text-muted-foreground hover:bg-surface hover:text-foreground",
              )}
            >
              <span className="font-mono text-[10px] text-subtle-foreground">{i + 1}</span>
              <Icon className="h-3 w-3" strokeWidth={1.75} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
      <button
        type="button"
        onClick={onOpenSlash}
        className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
      >
        <Sparkles className="h-3 w-3 text-primary" strokeWidth={1.75} />
        <span>Insert / regenerate</span>
        <span className="rounded border border-border bg-background px-1 py-0.5 text-[10px]">
          ⌘⇧K
        </span>
      </button>
    </div>
  );
}

function BriefEditor({ onOpenLineage }: { onOpenLineage: (field?: string) => void }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <SectionHeader
        eyebrow="Make video · 1 of 4"
        title="Brief"
        description="Promise, hook, Shape for this video, and the channel Look’s voice. Scenes inherit these — change Shape here if the opening angle needs a rethink."
      />
      <BriefCard brief={DEMO_BRIEF} onOpenLineage={(k) => onOpenLineage(k)} />
    </div>
  );
}

function SceneGraphEditor({
  scenes,
  activeSceneId,
  onSceneSelect,
}: {
  scenes: DemoScene[];
  activeSceneId: string;
  onSceneSelect: (id: string) => void;
}) {
  const approved = scenes.filter((s) => s.status === "APPROVED").length;
  const pending = scenes.find((s) => s.status !== "APPROVED");

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5">
      {/* One progress statement for this screen — the loop rail in the header
          covers where scenes sit in the wider run, so it isn't repeated here. */}
      <SectionHeader
        eyebrow="Make video · 2 of 4"
        title="Scenes"
        description={
          `${approved} of ${scenes.length} approved` +
          (pending
            ? ` · next up is scene ${pending.index}, “${pending.title}”`
            : " · every scene is signed off") +
          ". Pick a scene to read it, then approve it on the right."
        }
      />

      <SceneStrip scenes={scenes} activeId={activeSceneId} onSelect={onSceneSelect} />

      <ul className="flex flex-col gap-2">
        {scenes.map((scene) => (
          <li key={scene.id}>
            <SceneRow scene={scene} active={scene.id === activeSceneId} onSelect={onSceneSelect} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function SceneRow({
  scene,
  active,
  onSelect,
}: {
  scene: DemoScene;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(scene.id)}
      aria-current={active ? "true" : undefined}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg border bg-surface p-2.5 text-left transition-colors",
        active
          ? "border-primary bg-surface-elevated"
          : "border-border hover:border-border-strong hover:bg-surface-hover",
      )}
    >
      <span className="w-[88px] shrink-0">
        <SceneThumb scene={scene} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-subtle-foreground">
            {String(scene.index).padStart(2, "0")}
          </span>
          <span className="truncate text-[13px] font-medium text-foreground">{scene.title}</span>
          {scene.humanEdited && (
            <span className="rounded border border-lineage/40 px-1 font-mono text-[9px] uppercase tracking-[0.1em] text-lineage">
              Edited
            </span>
          )}
        </span>
        <span className="line-clamp-1 text-[12px] text-muted-foreground">{scene.narration}</span>
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
          {scene.durationSec}s
        </span>
        <StatusPill status={scene.status} showLabel={false} />
      </span>
    </button>
  );
}

function MediaEditor() {
  const [videoTier, setVideoTier] = useState<GenerationTierId>("balanced");
  const [audioTier, setAudioTier] = useState<GenerationTierId>("balanced");
  const [overrides, setOverrides] = useState<Record<string, GenerationTierId>>({});
  const totalDuration = DEMO_SCENES.reduce((sum, scene) => sum + scene.durationSec, 0);
  const estimatedTotal =
    estimatedRouteCost("video", videoTier, totalDuration) +
    estimatedRouteCost("audio", audioTier, totalDuration);
  const actualTotal = DEMO_ASSETS.reduce((sum, asset) => sum + asset.costUsd, 0);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <SectionHeader
        eyebrow="Make video · 3 of 4"
        title="Assets"
        description="Loovi recommends a cost/quality strategy, then routes each asset to the best model. See the estimate before generating; override only the shots that need it."
      />
      <section className="loovi-elevation flex flex-col gap-5 rounded-xl border border-border bg-surface p-5">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Project generation strategy
            </span>
            <h2 className="text-[15px] font-medium text-foreground">
              Balanced by default, premium only where it matters
            </h2>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
              Next full run
            </span>
            <span className="text-[16px] font-semibold tabular-nums text-foreground">
              ~{formatUsd(estimatedTotal)}
            </span>
          </div>
        </header>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-medium text-foreground">Video default</span>
            <span className="font-mono text-[10px] text-subtle-foreground">
              {routeFor("video", videoTier).model}
            </span>
          </div>
          <GenerationStrategyPicker
            kind="video"
            value={videoTier}
            onChange={setVideoTier}
            durationSec={totalDuration}
            compact
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-medium text-foreground">Voice default</span>
            <span className="font-mono text-[10px] text-subtle-foreground">
              {routeFor("audio", audioTier).model}
            </span>
          </div>
          <GenerationStrategyPicker
            kind="audio"
            value={audioTier}
            onChange={setAudioTier}
            durationSec={totalDuration}
            compact
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <p className="font-mono text-[10px] text-subtle-foreground">
            Completed run: ${actualTotal.toFixed(2)} actual · failed provider jobs are not charged
          </p>
          <span className="font-mono text-[10px] text-subtle-foreground">
            Exact route stays visible in each asset’s harness
          </span>
        </div>
      </section>

      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[14px] font-medium text-foreground">Scene assets</h2>
        <span className="font-mono text-[10px] text-subtle-foreground">
          Override one asset without changing the project default
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        {DEMO_ASSETS.map((asset) => {
          const scene = DEMO_SCENES.find((s) => s.id === asset.sceneId)!;
          const defaultTier = asset.kind === "audio" ? audioTier : videoTier;
          return (
            <li key={asset.id}>
              <AssetCard
                asset={asset}
                sceneTitle={`Scene ${scene.index} · ${scene.title}`}
                durationSec={scene.durationSec}
                tier={overrides[asset.id] ?? defaultTier}
                onTierChange={(tier) =>
                  setOverrides((current) => ({ ...current, [asset.id]: tier }))
                }
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AssemblyEditor() {
  const total = DEMO_SCENES.reduce((sum, s) => sum + s.durationSec, 0);
  const totalCost = DEMO_ASSETS.reduce((sum, a) => sum + a.costUsd, 0);
  const [playhead, setPlayhead] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [transition, setTransition] = useState("Straight cut");
  const [reviewed, setReviewed] = useState(false);

  const sceneAtPlayhead = sceneForTime(DEMO_SCENES, playhead);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setPlayhead((current) => {
        if (current >= total - 1) {
          setPlaying(false);
          setReviewed(true);
          return total;
        }
        return current + 1;
      });
    }, 650);
    return () => window.clearInterval(timer);
  }, [playing, total]);

  function jumpToScene(sceneId: string) {
    let elapsed = 0;
    for (const scene of DEMO_SCENES) {
      if (scene.id === sceneId) break;
      elapsed += scene.durationSec;
    }
    setPlayhead(elapsed);
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <SectionHeader
        eyebrow="Make video · 4 of 4"
        title="Final cut"
        description="Watch the assembled video, check every transition and caption, then lock the version that goes to Titles & thumbs."
      />

      <section className="loovi-elevation overflow-hidden rounded-xl border border-border bg-surface">
        <div className="relative bg-background p-4">
          <SceneThumb
            scene={sceneAtPlayhead}
            showSubtitle={captionsOn}
            className="mx-auto max-h-[360px] max-w-2xl"
          />
          <div className="pointer-events-none absolute inset-x-7 top-7 flex items-center justify-between">
            <span className="rounded bg-background/75 px-2 py-1 font-mono text-[10px] text-foreground backdrop-blur">
              Scene {sceneAtPlayhead.index} · {sceneAtPlayhead.title}
            </span>
            <span className="rounded bg-background/75 px-2 py-1 font-mono text-[10px] tabular-nums text-foreground backdrop-blur">
              {formatClock(playhead)} / {formatClock(total)}
            </span>
          </div>
          {!voiceOn && (
            <span className="absolute bottom-7 right-7 inline-flex items-center gap-1 rounded bg-background/75 px-2 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur">
              <VolumeX className="h-3 w-3" /> Voice muted
            </span>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-4 py-3">
          <input
            type="range"
            min={0}
            max={total}
            value={playhead}
            onChange={(event) => {
              setPlayhead(Number(event.target.value));
              setPlaying(false);
            }}
            aria-label="Video playhead"
            className="w-full accent-primary"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <ControlButton
                label={playing ? "Pause" : "Play"}
                active={playing}
                onClick={() => setPlaying((value) => !value)}
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </ControlButton>
              <ControlButton
                label="Restart"
                onClick={() => {
                  setPlayhead(0);
                  setPlaying(false);
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </ControlButton>
              <ControlButton
                label="Voice"
                active={voiceOn}
                onClick={() => setVoiceOn((value) => !value)}
              >
                <Volume2 className="h-3.5 w-3.5" />
              </ControlButton>
              <ControlButton
                label="Captions"
                active={captionsOn}
                onClick={() => setCaptionsOn((value) => !value)}
              >
                <Captions className="h-3.5 w-3.5" />
              </ControlButton>
            </div>
            <label className="flex items-center gap-2 text-[12px] text-muted-foreground">
              Transition
              <select
                value={transition}
                onChange={(event) => setTransition(event.target.value)}
                className="rounded-md border border-border bg-background px-2 py-1.5 text-[12px] text-foreground focus:border-border-strong focus:outline-none"
              >
                <option>Straight cut</option>
                <option>4-frame dissolve</option>
                <option>Match cut</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <SceneTimeline scenes={DEMO_SCENES} activeId={sceneAtPlayhead.id} onSelect={jumpToScene} />

      <div className="rounded-lg border border-border bg-surface px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "inline-flex h-6 w-6 items-center justify-center rounded-full border",
                reviewed
                  ? "border-success/40 bg-success/10 text-success"
                  : "border-border bg-background text-subtle-foreground",
              )}
            >
              {reviewed ? <Check className="h-3.5 w-3.5" /> : <Play className="h-3 w-3" />}
            </span>
            <div className="flex flex-col">
              <span className="text-[13px] text-foreground">
                {reviewed ? "Full cut reviewed" : "Watch through before locking"}
              </span>
              <span className="font-mono text-[10px] text-subtle-foreground">
                {transition} · voice {voiceOn ? "on" : "muted"} · captions{" "}
                {captionsOn ? "on" : "off"}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setReviewed(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-[12px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <Lock className="h-3.5 w-3.5" />
            Mark reviewed
          </button>
        </div>
      </div>

      <div className="loovi-elevation grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
        <ManifestStat label="Duration" value={`${total}s`} />
        <ManifestStat label="Scenes" value={`${DEMO_SCENES.length}`} />
        <ManifestStat label="Generation cost" value={`$${totalCost.toFixed(2)}`} />
      </div>
    </div>
  );
}

function sceneForTime(scenes: DemoScene[], playhead: number): DemoScene {
  let elapsed = 0;
  for (const scene of scenes) {
    elapsed += scene.durationSec;
    if (playhead < elapsed) return scene;
  }
  return scenes[scenes.length - 1];
}

function formatClock(seconds: number): string {
  const clamped = Math.max(0, Math.round(seconds));
  return `${Math.floor(clamped / 60)}:${String(clamped % 60).padStart(2, "0")}`;
}

function ControlButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] transition-colors",
        active
          ? "border-primary/40 bg-primary/10 text-foreground"
          : "border-border bg-background text-muted-foreground hover:bg-surface-hover hover:text-foreground",
      )}
    >
      {children}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
        {eyebrow}
      </span>
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="max-w-2xl text-[14px] text-muted-foreground">{description}</p>
    </div>
  );
}

function ManifestStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 bg-surface px-4 py-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </span>
      <span className="text-[18px] font-semibold tabular-nums text-foreground">{value}</span>
    </div>
  );
}
