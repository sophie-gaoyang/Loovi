import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";

export const Route = createFileRoute("/insight")({
  head: () => ({
    meta: [
      { title: "Loovi · Reaction Lab" },
      {
        name: "description",
        content:
          "Viewer reaction analysis, AI-led interview, and frame-precise recommended edits.",
      },
      { property: "og:title", content: "Loovi · Reaction Lab" },
    ],
  }),
  component: InsightRoute,
});

function InsightRoute() {
  return (
    <AppShell
      nextMove={{
        label: "Start reaction session",
        hint: "Sample viewers · cautious framing throughout",
        shortcut: "⌘↵",
      }}
    >
      <StageScaffold
        stageId="reaction-lab"
        title="Reaction lab"
        description="Capture viewer reactions, run an AI-led interview grounded in timestamps, and surface anchored frame-precise edits — each one applies back to a scene with a single click."
      />
    </AppShell>
  );
}
