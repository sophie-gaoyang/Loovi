import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Loovi · Analytics" },
      {
        name: "description",
        content:
          "Performance metrics, variant comparison, learning updates, and model health.",
      },
      { property: "og:title", content: "Loovi · Analytics" },
    ],
  }),
  component: AnalyticsRoute,
});

function AnalyticsRoute() {
  return (
    <AppShell
      nextMove={{
        label: "Apply learnings to next project",
        hint: "Seeds the next intake automatically",
        shortcut: "⌘↵",
      }}
    >
      <StageScaffold
        stageId="learning-update"
        title="Close the loop"
        description="Performance cards, variant comparison, and channel memory updates. The bottom CTA seeds the next experiment with what this one taught you."
      />
    </AppShell>
  );
}
