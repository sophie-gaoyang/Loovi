/**
 * DescriptionEditor — body text + chapter list + links.
 */
import { Link2 } from "lucide-react";
import type { DemoDescription } from "@/lib/mock/packaging";

export function DescriptionEditor({ description }: { description: DemoDescription }) {
  return (
    <article className="loovi-elevation overflow-hidden rounded-xl border border-border bg-surface">
      <header className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
          Description
        </span>
        <span className="font-mono text-[10px] tabular-nums text-subtle-foreground">
          {description.body.length} chars · {description.chapters.length} chapters
        </span>
      </header>
      <div className="flex flex-col gap-5 px-5 py-4">
        <textarea
          defaultValue={description.body}
          rows={6}
          className="resize-none rounded-md border border-border bg-background p-3 text-[13px] leading-relaxed text-foreground focus:border-border-strong focus:outline-none"
        />
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Chapters
          </span>
          <ul className="flex flex-col">
            {description.chapters.map((c) => (
              <li
                key={`${c.at}-${c.label}`}
                className="flex items-center gap-3 border-b border-border/60 py-2 last:border-b-0"
              >
                <span className="w-12 font-mono text-[11px] tabular-nums text-muted-foreground">
                  {c.at}
                </span>
                <span className="text-[13px] text-foreground">{c.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
            Links
          </span>
          <ul className="flex flex-col gap-1.5">
            {description.links.map((l) => (
              <li key={l.url} className="flex items-center gap-2 text-[12px]">
                <Link2 className="h-3 w-3 text-subtle-foreground" strokeWidth={1.5} />
                <span className="text-foreground">{l.label}</span>
                <span className="font-mono text-subtle-foreground">— {l.url}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
