import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";

export const Route = createFileRoute("/intake")({
  head: () => ({
    meta: [
      { title: "Loovi · Intake" },
      {
        name: "description",
        content:
          "Define your experiment: channel context, idea, hypothesis, and primary metric.",
      },
      { property: "og:title", content: "Loovi · Intake" },
    ],
  }),
  component: IntakeRoute,
});

function IntakeRoute() {
  return (
    <AppShell
      nextMove={{
        label: "Run diagnosis",
        hint: "Loovi reads your channel and proposes briefs",
        shortcut: "⌘↵",
      }}
    >
      <StageScaffold
        stageId="intake"
        title="Set up the experiment"
        description="Channel context, the idea, and the hypothesis you're testing — Loovi turns this into a strategy diagnosis and a proposed brief."
      />
    </AppShell>
  );
}
