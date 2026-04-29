import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { StageScaffold } from "@/components/loovi/StageScaffold";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Loovi · Settings" },
      {
        name: "description",
        content: "Workspace, density, keyboard shortcuts, and integrations.",
      },
      { property: "og:title", content: "Loovi · Settings" },
    ],
  }),
  component: SettingsRoute,
});

function SettingsRoute() {
  return (
    <AppShell>
      <StageScaffold
        stageId="intake"
        eyebrow="Settings"
        title="Workspace settings"
        description="Density, keyboard shortcuts, integrations, and account."
      />
    </AppShell>
  );
}
