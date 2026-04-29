import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";

export const Route = createFileRoute("/packaging")({
  head: () => ({
    meta: [
      { title: "Loovi · Packaging" },
      {
        name: "description",
        content:
          "Title variants, description, thumbnail concepts, chapters, and A/B test plan.",
      },
      { property: "og:title", content: "Loovi · Packaging" },
    ],
  }),
  component: PackagingRoute,
});

function PackagingRoute() {
  return (
    <AppShell
      nextMove={{
        label: "Generate title variants",
        hint: "3 candidates with predicted CTR",
        shortcut: "⌘↵",
      }}
    >
      <StageScaffold
        stageId="packaging"
        title="Package for YouTube"
        description="Title variants with predicted CTR bars, description with chapters, thumbnail concepts at mobile and desktop scale, and a plain-English A/B decision rule."
      />
    </AppShell>
  );
}
