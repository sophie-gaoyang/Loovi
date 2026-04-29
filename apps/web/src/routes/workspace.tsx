import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";

export const Route = createFileRoute("/workspace")({
  head: () => ({
    meta: [
      { title: "Loovi · Workspace" },
      {
        name: "description",
        content:
          "Edit the brief, scene graph, assets, and timeline. Inspect every AI run.",
      },
      { property: "og:title", content: "Loovi · Workspace" },
    ],
  }),
  component: WorkspaceRoute,
});

function WorkspaceRoute() {
  return (
    <AppShell
      nextMove={{
        label: "Approve scene 4",
        hint: "1 scene awaiting review",
        shortcut: "⌘↵",
      }}
    >
      <StageScaffold
        stageId="scene-graph"
        title="Mystery-first science short"
        description="Three columns land in Phase 2: the stage sidebar, the artifact editor (brief, scenes, assets), and the harness panel showing prompt, model, cost, latency, and lineage for every AI run."
        status="REVIEW"
      />
    </AppShell>
  );
}
