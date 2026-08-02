/**
 * LookShapeFlow — Quick tour explainer.
 *
 * 3-second job: Look = channel, Shape = this video. Not a theme.
 * Architecture / write-back stays a footnote — not a 9-node diagram.
 */
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_CHANNEL_LOOK, shapeById, RECOMMENDED_SHAPE_ID } from "@/lib/look-shape";

const PATH = ["Suggested", "You confirm in Set up", "Locked on Brief", "Scenes inherit"] as const;

export function LookShapeFlow({ className }: { className?: string }) {
  const shape = shapeById(RECOMMENDED_SHAPE_ID);

  return (
    <figure
      aria-label="Look versus Shape"
      className={cn("flex flex-col gap-5", className)}
    >
      <p className="text-[14px] leading-snug text-foreground">
        Two choices, not a theme:{" "}
        <strong className="font-medium">Look</strong> stays with your channel.{" "}
        <strong className="font-medium">Shape</strong> is for this video only.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <ConceptCard
          title="Look"
          scope="Channel"
          means="Visual · voice · do-nots"
          when="Confirm in Set up · edit rarely in Memory"
          example={`${DEMO_CHANNEL_LOOK.channelName}: ${DEMO_CHANNEL_LOOK.summary}`}
        />
        <ConceptCard
          title="Shape"
          scope="This video"
          means="Angle · length · tone"
          when="Pick once in Set up"
          example={`${shape.label} · ${shape.lengthBand} — ${shape.hint}`}
          emphasize
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          Where it goes
        </span>
        <ol className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-1">
          {PATH.map((step, i) => (
            <li key={step} className="flex items-center gap-1.5">
              <span
                className={cn(
                  "rounded-md border px-2.5 py-1.5 text-[12px]",
                  i === 1 || i === 2
                    ? "border-primary/40 bg-primary/10 font-medium text-foreground"
                    : "border-border bg-background text-muted-foreground",
                )}
              >
                {step}
              </span>
              {i < PATH.length - 1 && (
                <ArrowRight
                  className="hidden h-3.5 w-3.5 shrink-0 text-subtle-foreground sm:block"
                  strokeWidth={1.75}
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="text-[12px] leading-relaxed text-muted-foreground">
        Results feed Channel memory so the next Look suggestion starts smarter — that’s the loop,
        not part of the Look vs Shape choice itself.
      </figcaption>

      <ol className="sr-only">
        <li>Look is channel style: visual, voice, and do-nots.</li>
        <li>Shape is this video’s structure: angle, length, and tone.</li>
        <li>You confirm both in Set up; they lock on the Brief; scenes inherit them.</li>
      </ol>
    </figure>
  );
}

function ConceptCard({
  title,
  scope,
  means,
  when,
  example,
  emphasize,
}: {
  title: string;
  scope: string;
  means: string;
  when: string;
  example: string;
  emphasize?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border p-4",
        emphasize ? "border-primary/40 bg-primary/5" : "border-border bg-background/60",
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-serif text-[18px] font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
          {scope}
        </span>
      </div>
      <dl className="flex flex-col gap-2 text-[13px]">
        <div className="flex flex-col gap-0.5">
          <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
            Means
          </dt>
          <dd className="text-foreground">{means}</dd>
        </div>
        <div className="flex flex-col gap-0.5">
          <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
            When
          </dt>
          <dd className="text-muted-foreground">{when}</dd>
        </div>
        <div className="flex flex-col gap-0.5 border-t border-border/60 pt-2">
          <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle-foreground">
            Sample example
          </dt>
          <dd className="leading-snug text-foreground">{example}</dd>
        </div>
      </dl>
    </div>
  );
}
