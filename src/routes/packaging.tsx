import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronRight, RotateCcw } from "lucide-react";
import { AppShell } from "@/components/loovi/AppShell";
import { PackageCard } from "@/components/loovi/PackageCard";
import { YouTubePreview } from "@/components/loovi/YouTubePreview";
import { TitlePicker } from "@/components/loovi/TitlePicker";
import { ThumbnailStrip } from "@/components/loovi/ThumbnailStrip";
import { DescriptionEditor } from "@/components/loovi/DescriptionEditor";
import { ABTestPlanSummary } from "@/components/loovi/ABTestPlanSummary";
import { LineageBreadcrumb } from "@/components/loovi/LineageBreadcrumb";
import {
  abPlanFor,
  abTestHint,
  packageFor,
  predictedCtrFor,
  titleById,
  thumbnailById,
  CHANNEL_BASELINE_CTR,
  DEMO_DESCRIPTION,
  DEMO_PACKAGES,
  DEMO_THUMBNAILS,
  DEMO_TITLES,
} from "@/lib/mock/packaging";
import { DEMO_CHANNEL } from "@/lib/mock/intake";
import { cn } from "@/lib/utils";

const PACKAGING_HARNESS = {
  promptVersion: "package.v4.1",
  model: "gpt-5.1-pro",
  costUsd: 0.052,
  latencyMs: 5_980,
  humanEditCount: 1,
  lineage: [
    { kind: "brief", label: "v3.2" },
    { kind: "scenes", label: "v2.7" },
    { kind: "package", label: "v4.1" },
  ],
};

type RefineMode = "title" | "thumbnail";

export const Route = createFileRoute("/packaging")({
  head: () => ({
    meta: [
      { title: "Loovi · Titles & thumbs" },
      {
        name: "description",
        content:
          "Pick one title-and-thumbnail package, see it the way a viewer will, and let the runner-up become the A/B test.",
      },
      { property: "og:title", content: "Loovi · Titles & thumbs" },
    ],
  }),
  component: PackagingRoute,
});

function PackagingRoute() {
  const navigate = useNavigate();
  const recommended = DEMO_PACKAGES.find((p) => p.recommended) ?? DEMO_PACKAGES[0];
  const [titleId, setTitleId] = useState(recommended.titleId);
  const [thumbId, setThumbId] = useState(recommended.thumbnailId);
  const [refineOpen, setRefineOpen] = useState(false);
  const [refineMode, setRefineMode] = useState<RefineMode>("title");

  const title = titleById(titleId);
  const thumbnail = thumbnailById(thumbId);
  const activePackage = packageFor(titleId, thumbId);
  const isCustom = !activePackage;
  const ctr = predictedCtrFor(titleId, thumbId);
  const lift = ctr - CHANNEL_BASELINE_CTR;
  const plan = abPlanFor(titleId);

  function resetToRecommended() {
    setTitleId(recommended.titleId);
    setThumbId(recommended.thumbnailId);
  }

  function pickPackage(titleNext: string, thumbNext: string) {
    setTitleId(titleNext);
    setThumbId(thumbNext);
  }

  return (
    <AppShell
      nextMove={{
        label: "Approve title & thumbnail",
        hint: "Locks the package, schedules the A/B test, opens Viewer test",
        shortcut: "⌘↵",
        onClick: () => navigate({ to: "/insight" }),
      }}
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-[1fr_380px]">
        <section className="flex min-w-0 flex-col overflow-y-auto px-6 pb-28 pt-8 lg:px-10">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
            <header className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                Titles &amp; thumbs
              </span>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                  Pick the package that goes live
                </h1>
                {isCustom && (
                  <button
                    type="button"
                    onClick={resetToRecommended}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
                  >
                    <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
                    Reset to recommended
                  </button>
                )}
              </div>
              <p className="text-[14px] text-muted-foreground">
                {activePackage ? (
                  <>
                    <span className="text-foreground">{activePackage.label}</span> selected —{" "}
                  </>
                ) : (
                  <>
                    <span className="text-foreground">Custom mix</span> selected —{" "}
                  </>
                )}
                predicted{" "}
                <span className="font-mono tabular-nums text-foreground">
                  {(ctr * 100).toFixed(1)}%
                </span>{" "}
                click-through against your{" "}
                <span className="font-mono tabular-nums">
                  {(CHANNEL_BASELINE_CTR * 100).toFixed(1)}%
                </span>{" "}
                baseline ({lift >= 0 ? "+" : ""}
                {(lift * 100).toFixed(1)}pt). The runner-up becomes the A/B test after publish.
              </p>
            </header>

            <div
              role="radiogroup"
              aria-label="Title and thumbnail packages"
              className="grid gap-3 sm:grid-cols-3"
            >
              {DEMO_PACKAGES.map((option) => (
                <PackageCard
                  key={option.id}
                  option={option}
                  selected={activePackage?.id === option.id}
                  onSelect={(picked) => pickPackage(picked.titleId, picked.thumbnailId)}
                />
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <RefinePanel
                open={refineOpen}
                onOpenChange={setRefineOpen}
                mode={refineMode}
                onModeChange={setRefineMode}
                titleId={titleId}
                thumbId={thumbId}
                onTitleSelect={setTitleId}
                onThumbSelect={setThumbId}
                isCustom={isCustom}
              />

              <Disclosure
                label="Description & chapters"
                hint={`${DEMO_DESCRIPTION.chapters.length} chapters · drafted`}
              >
                <DescriptionEditor description={DEMO_DESCRIPTION} />
              </Disclosure>

              <Disclosure label="A/B after publish" hint={abTestHint(plan)}>
                <ABTestPlanSummary plan={plan} />
              </Disclosure>
            </div>
          </div>
        </section>

        <aside className="hidden border-l border-border bg-surface/40 lg:flex lg:flex-col lg:overflow-y-auto">
          <div className="flex flex-col gap-5 p-5 pb-28">
            <YouTubePreview
              title={title.text}
              thumbnail={thumbnail}
              channelName={DEMO_CHANNEL.name}
              subscribers={DEMO_CHANNEL.subscribers}
              duration="1:12"
            />

            <div className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                Why this one
              </span>
              {refineMode === "thumbnail" && refineOpen ? (
                <>
                  <p className="text-[13px] leading-relaxed text-foreground">
                    {thumbnail.reasoning}
                  </p>
                  <p className="text-[12px] leading-relaxed text-muted-foreground">
                    {title.reasoning}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[13px] leading-relaxed text-foreground">{title.reasoning}</p>
                  <p className="text-[12px] leading-relaxed text-muted-foreground">
                    {thumbnail.reasoning}
                  </p>
                </>
              )}
            </div>

            <details className="group/details rounded-md border border-border bg-background/40">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground transition-colors hover:text-foreground">
                <ChevronRight
                  className="h-3 w-3 transition-transform group-open/details:rotate-90"
                  strokeWidth={2}
                />
                AI details
              </summary>
              <div className="flex flex-col gap-3 border-t border-border px-3 py-3">
                <dl className="divide-y divide-border/60">
                  <MetaRow label="Prompt" value={PACKAGING_HARNESS.promptVersion} />
                  <MetaRow label="Model" value={PACKAGING_HARNESS.model} />
                  <MetaRow label="Cost" value={`$${PACKAGING_HARNESS.costUsd.toFixed(3)}`} />
                  <MetaRow
                    label="Latency"
                    value={`${PACKAGING_HARNESS.latencyMs.toLocaleString()} ms`}
                  />
                  <MetaRow label="Human edits" value={String(PACKAGING_HARNESS.humanEditCount)} />
                </dl>
                <LineageBreadcrumb nodes={PACKAGING_HARNESS.lineage} />
              </div>
            </details>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

/**
 * One refine job at a time. Title list or thumbnail strip — never both —
 * so the accordion doesn't turn into a second packaging page.
 */
function RefinePanel({
  open,
  onOpenChange,
  mode,
  onModeChange,
  titleId,
  thumbId,
  onTitleSelect,
  onThumbSelect,
  isCustom,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: RefineMode;
  onModeChange: (mode: RefineMode) => void;
  titleId: string;
  thumbId: string;
  onTitleSelect: (id: string) => void;
  onThumbSelect: (id: string) => void;
  isCustom: boolean;
}) {
  const hint = isCustom
    ? "Custom mix"
    : mode === "title"
      ? `${DEMO_TITLES.length} titles`
      : `${DEMO_THUMBNAILS.length} thumbnails`;

  return (
    <div className="rounded-lg border border-border bg-surface/60">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-hover"
      >
        <ChevronRight
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-subtle-foreground transition-transform",
            open && "rotate-90",
          )}
          strokeWidth={2}
        />
        <span className="flex-1 text-[13px] text-foreground">Fine-tune title or thumbnail</span>
        <span className="font-mono text-[10px] text-subtle-foreground">{hint}</span>
      </button>

      {open && (
        <div className="flex flex-col gap-4 border-t border-border px-4 py-4">
          <div
            role="tablist"
            aria-label="What to change"
            className="inline-flex w-fit items-center gap-0.5 rounded-md border border-border bg-background p-0.5"
          >
            <ModeTab
              active={mode === "title"}
              label="Title"
              onClick={() => onModeChange("title")}
            />
            <ModeTab
              active={mode === "thumbnail"}
              label="Thumbnail"
              onClick={() => onModeChange("thumbnail")}
            />
          </div>

          <p className="text-[12px] text-muted-foreground">
            {mode === "title"
              ? "Keep the thumbnail. Watch the preview update as you try each title."
              : "Keep the title. Size and readability live in the preview — home feed or phone."}
          </p>

          {mode === "title" ? (
            <TitlePicker titles={DEMO_TITLES} selectedId={titleId} onSelect={onTitleSelect} />
          ) : (
            <ThumbnailStrip
              thumbnails={DEMO_THUMBNAILS}
              selectedId={thumbId}
              onSelect={onThumbSelect}
            />
          )}
        </div>
      )}
    </div>
  );
}

function ModeTab({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded px-3 py-1.5 text-[12px] font-medium transition-colors",
        active ? "bg-surface text-foreground" : "text-subtle-foreground hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}

function Disclosure({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group/row rounded-lg border border-border bg-surface/60">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-hover">
        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 text-subtle-foreground transition-transform group-open/row:rotate-90"
          strokeWidth={2}
        />
        <span className="flex-1 text-[13px] text-foreground">{label}</span>
        <span className="font-mono text-[10px] text-subtle-foreground">{hint}</span>
      </summary>
      <div className="border-t border-border px-4 py-4">{children}</div>
    </details>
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
