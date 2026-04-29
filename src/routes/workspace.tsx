import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { HarnessMetadataPanel } from "@/components/loovi/HarnessMetadataPanel";
import { BriefCard } from "@/components/loovi/BriefCard";
import { SceneCard } from "@/components/loovi/SceneCard";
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
} from "@/lib/mock/workspace";
import { LOOP_STAGES, type StageId } from "@/lib/loop/stages";
import { cn } from "@/lib/utils";

type WorkspaceStage = Extract<
  StageId,
  "brief" | "scene-graph" | "media-generation" | "assembly"
>;

const WORKSPACE_STAGES: WorkspaceStage[] = [
  "brief",
  "scene-graph",
  "media-generation",
  "assembly",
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
        content:
          "Edit the brief, scene graph, assets, and assembly. Inspect every AI run.",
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

  const [activeSceneId, setActiveSceneId] = useState<string>(DEMO_SCENES[2].id);
  const [slashOpen, setSlashOpen] = useState(false);
  const [lineageOpen, setLineageOpen] = useState(false);
  const [lineageField, setLineageField] = useState<string | undefined>();

  // Cmd+K opens slash menu
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSlashOpen((o) => !o);
      } else if (mod && e.key === "Enter") {
        e.preventDefault();
        // Next-move = approve current artifact (mocked)
        // eslint-disable-next-line no-console
        console.info("[loovi] approve current artifact");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
      // eslint-disable-next-line no-console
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
      label: "Approve current artifact",
      hint: "artifact/approve",
      shortcut: "⌘↵",
      onSelect: () => console.info("[loovi] approve"),
    },
  ];

  const nextMove =
    stage === "brief"
      ? { label: "Approve brief", hint: "Locks the promise + hook", shortcut: "⌘↵" }
      : stage === "scene-graph"
        ? {
            label: "Approve scene 4",
            hint: "1 scene awaiting review",
            shortcut: "⌘↵",
          }
        : stage === "media-generation"
          ? {
              label: "Generate remaining assets",
              hint: "2 of 12 still queued",
              shortcut: "⌘↵",
            }
          : { label: "Lock assembly", hint: "Render manifest ready", shortcut: "⌘↵" };

  return (
    <AppShell nextMove={nextMove}>
      <WorkspaceLayout
        stage={stage}
        onStageChange={setStage}
        onOpenSlash={() => setSlashOpen(true)}
        activeSceneId={activeSceneId}
        onSceneSelect={setActiveSceneId}
        onOpenLineage={openLineage}
      />
      <SlashMenu
        open={slashOpen}
        onOpenChange={setSlashOpen}
        commands={slashCommands}
      />
      <EditLineageDrawer
        open={lineageOpen}
        onOpenChange={setLineageOpen}
        title={
          lineageField
            ? `Brief · ${lineageField}`
            : "Mystery-first science short"
        }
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
  activeSceneId: string;
  onSceneSelect: (id: string) => void;
  onOpenLineage: (field?: string) => void;
}

function WorkspaceLayout({
  stage,
  onStageChange,
  onOpenSlash,
  activeSceneId,
  onSceneSelect,
  onOpenLineage,
}: LayoutProps) {
  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-[1fr_320px]">
      {/* Center: artifact editor */}
      <section className="flex min-w-0 flex-col overflow-hidden">
        <StageTabs stage={stage} onChange={onStageChange} onOpenSlash={onOpenSlash} />
        <div className="flex-1 overflow-y-auto px-6 py-6 lg:px-8">
          {stage === "brief" && (
            <BriefEditor onOpenLineage={onOpenLineage} />
          )}
          {stage === "scene-graph" && (
            <SceneGraphEditor
              activeSceneId={activeSceneId}
              onSceneSelect={onSceneSelect}
            />
          )}
          {stage === "media-generation" && <MediaEditor />}
          {stage === "assembly" && <AssemblyEditor />}
        </div>
      </section>

      {/* Right: harness panel — only on lg+ */}
      <div className="hidden lg:block">
        <HarnessMetadataPanel
          metadata={
            stage === "brief" ? DEMO_BRIEF.harness : SCENE_HARNESS
          }
          onOpenLineage={() => onOpenLineage()}
        />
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
      <nav aria-label="Workspace stages" className="flex items-center gap-1">
        {WORKSPACE_STAGES.map((id) => {
          const s = LOOP_STAGES.find((x) => x.id === id)!;
          const active = stage === id;
          const Icon = s.icon;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] transition-colors",
                active
                  ? "bg-surface-elevated text-foreground"
                  : "text-muted-foreground hover:bg-surface hover:text-foreground"
              )}
            >
              <Icon className="h-3 w-3" strokeWidth={1.75} />
              <span>{s.label}</span>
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
          ⌘K
        </span>
      </button>
    </div>
  );
}

function BriefEditor({
  onOpenLineage,
}: {
  onOpenLineage: (field?: string) => void;
}) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <SectionHeader
        eyebrow="Stage 3"
        title="Brief"
        description="The contract between intake and the rest of the loop. Edits here cascade into scenes."
      />
      <BriefCard brief={DEMO_BRIEF} onOpenLineage={(k) => onOpenLineage(k)} />
    </div>
  );
}

function SceneGraphEditor({
  activeSceneId,
  onSceneSelect,
}: {
  activeSceneId: string;
  onSceneSelect: (id: string) => void;
}) {
  const activeScene = DEMO_SCENES.find((s) => s.id === activeSceneId);
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <SectionHeader
        eyebrow="Stage 4"
        title="Scene graph"
        description="Six scenes, sixty seconds. Drag to reorder. Click any scene to inspect its prompt and assets."
      />
      <SceneTimeline
        scenes={DEMO_SCENES}
        activeId={activeSceneId}
        onSelect={onSceneSelect}
      />
      <ul className="grid gap-3 sm:grid-cols-2">
        {DEMO_SCENES.map((scene) => (
          <li key={scene.id}>
            <SceneCard
              scene={scene}
              active={scene.id === activeSceneId}
              onSelect={onSceneSelect}
            />
          </li>
        ))}
      </ul>
      {activeScene && (
        <article className="loovi-elevation rounded-xl border border-border bg-surface p-5">
          <header className="flex items-center justify-between gap-3 pb-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                Scene {activeScene.index}
              </span>
              <span className="text-[14px] font-medium text-foreground">
                {activeScene.title}
              </span>
              <StatusPill status={activeScene.status} />
            </div>
            <span className="font-mono text-[10px] text-subtle-foreground">
              {activeScene.durationSec}s
            </span>
          </header>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Prompt">{activeScene.prompt}</Field>
            <Field label="Narration">{activeScene.narration}</Field>
          </div>
        </article>
      )}
    </div>
  );
}

function MediaEditor() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <SectionHeader
        eyebrow="Stage 5"
        title="Media generation"
        description="Per-scene assets: video, audio, subtitles. Cost and latency are tracked per run."
      />
      <ul className="flex flex-col gap-2">
        {DEMO_ASSETS.map((asset) => {
          const scene = DEMO_SCENES.find((s) => s.id === asset.sceneId)!;
          return (
            <li key={asset.id}>
              <AssetCard
                asset={asset}
                sceneTitle={`Scene ${scene.index} · ${scene.title}`}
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
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <SectionHeader
        eyebrow="Stage 6"
        title="Assembly"
        description="Render manifest preview — once locked, this becomes the canonical version."
      />
      <SceneTimeline scenes={DEMO_SCENES} />
      <div className="loovi-elevation grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
        <ManifestStat label="Duration" value={`${total}s`} />
        <ManifestStat label="Scenes" value={`${DEMO_SCENES.length}`} />
        <ManifestStat
          label="Generation cost"
          value={`$${totalCost.toFixed(2)}`}
        />
      </div>
    </div>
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
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="max-w-2xl text-[14px] text-muted-foreground">{description}</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </span>
      <p className="text-[13px] leading-relaxed text-foreground">{children}</p>
    </div>
  );
}

function ManifestStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 bg-surface px-4 py-4">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
        {label}
      </span>
      <span className="text-[18px] font-semibold tabular-nums text-foreground">
        {value}
      </span>
    </div>
  );
}
