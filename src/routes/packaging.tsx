import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/loovi/AppShell";
import { HarnessMetadataPanel } from "@/components/loovi/HarnessMetadataPanel";
import { TitleVariantCard } from "@/components/loovi/TitleVariantCard";
import { DescriptionEditor } from "@/components/loovi/DescriptionEditor";
import { ThumbnailConceptCard } from "@/components/loovi/ThumbnailConceptCard";
import { ABTestPlanCard } from "@/components/loovi/ABTestPlanCard";
import {
  DEMO_TITLES,
  DEMO_DESCRIPTION,
  DEMO_THUMBNAILS,
  DEMO_AB_PLAN,
} from "@/lib/mock/packaging";

const PACKAGING_HARNESS = {
  promptVersion: "package.v4.1",
  provider: "openai",
  model: "gpt-5.1-pro",
  evalStatus: "REVIEW" as const,
  costUsd: 0.052,
  latencyMs: 5_980,
  humanEditCount: 1,
  lineage: [
    { kind: "brief", label: "v3.2" },
    { kind: "scenes", label: "v2.7" },
    { kind: "package", label: "v4.1" },
  ],
};

export const Route = createFileRoute("/packaging")({
  head: () => ({
    meta: [
      { title: "Loovi · Packaging" },
      {
        name: "description",
        content:
          "Title variants with predicted CTR, description with chapters, thumbnail concepts at mobile and desktop scale, and an A/B test plan with a plain-English decision rule.",
      },
      { property: "og:title", content: "Loovi · Packaging" },
    ],
  }),
  component: PackagingRoute,
});

function PackagingRoute() {
  const [selectedTitle, setSelectedTitle] = useState(
    DEMO_TITLES.find((t) => t.selected)?.id ?? DEMO_TITLES[0].id
  );
  const [selectedThumb, setSelectedThumb] = useState(DEMO_THUMBNAILS[0].id);

  return (
    <AppShell
      nextMove={{
        label: "Approve packaging",
        hint: "Locks title, thumbnail, and A/B plan",
        shortcut: "⌘↵",
      }}
    >
      <div className="grid h-full grid-cols-1 lg:grid-cols-[1fr_320px]">
        <section className="flex min-w-0 flex-col overflow-y-auto px-6 py-8 lg:px-10">
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-10">
            <header className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                Stage 7 · Packaging
              </span>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Package for YouTube
              </h1>
              <p className="max-w-2xl text-[14px] text-muted-foreground">
                Title variants with predicted CTR vs. your channel baseline, a
                description with chapters, thumbnail concepts at the two sizes
                YouTube actually shows, and a plain-English A/B plan.
              </p>
            </header>

            <Section
              eyebrow="3 candidates"
              title="Title variants"
              description="Bars compare predicted CTR to your channel baseline. The marker is your baseline; the gradient is the prediction."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {DEMO_TITLES.map((v) => (
                  <TitleVariantCard
                    key={v.id}
                    variant={v}
                    selected={selectedTitle === v.id}
                    onSelect={setSelectedTitle}
                  />
                ))}
              </div>
            </Section>

            <Section
              eyebrow="Body + chapters"
              title="Description"
              description="Chapters are auto-generated from the scene graph. Edit timestamps inline."
            >
              <DescriptionEditor description={DEMO_DESCRIPTION} />
            </Section>

            <Section
              eyebrow="3 concepts"
              title="Thumbnail concepts"
              description="Each concept previewed at desktop and mobile scale — what your audience actually sees on the watch screen vs. the home feed."
            >
              <div className="grid gap-3 lg:grid-cols-2">
                {DEMO_THUMBNAILS.map((t) => (
                  <ThumbnailConceptCard
                    key={t.id}
                    concept={t}
                    selected={selectedThumb === t.id}
                    onSelect={setSelectedThumb}
                  />
                ))}
              </div>
            </Section>

            <Section
              eyebrow="Experiment design"
              title="A/B test plan"
              description="The decision rule is plain English on purpose. You should know exactly when each variant wins before the test runs."
            >
              <ABTestPlanCard plan={DEMO_AB_PLAN} />
            </Section>
          </div>
        </section>
        <div className="hidden lg:block">
          <HarnessMetadataPanel metadata={PACKAGING_HARNESS} />
        </div>
      </div>
    </AppShell>
  );
}

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <header className="flex flex-col gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          {eyebrow}
        </span>
        <h2 className="text-[18px] font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="max-w-2xl text-[13px] text-muted-foreground">{description}</p>
      </header>
      {children}
    </section>
  );
}
