import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";

export const Route = createFileRoute("/memory")({
  head: () => ({
    meta: [
      { title: "Loovi · Channel memory" },
      {
        name: "description",
        content:
          "The full channel memory ledger — every learning with its source, weight, and decay.",
      },
      { property: "og:title", content: "Loovi · Channel memory" },
    ],
  }),
  component: MemoryRoute,
});

function MemoryRoute() {
  return (
    <AppShell>
      <StageScaffold
        stageId="learning-update"
        eyebrow="Channel memory ledger"
        title="What Loovi has learned about your channel"
        description="A serious epistemic record — sources, weights, decay. Not a gamified counter."
      />
    </AppShell>
  );
}
