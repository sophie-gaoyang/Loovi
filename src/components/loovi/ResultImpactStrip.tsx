/**
 * ResultImpactStrip — quantitative proof of Loovi’s value add.
 * Three numbers max: goal lift · packaging win · fixes that stuck.
 */
import type { ResultImpact } from "@/lib/mock/analytics";

interface ResultImpactStripProps {
  items: ResultImpact[];
  footnote?: string;
}

export function ResultImpactStrip({ items, footnote }: ResultImpactStripProps) {
  return (
    <section className="flex flex-col gap-3" aria-labelledby="impact-heading">
      <div className="flex flex-col gap-1">
        <h2
          id="impact-heading"
          className="text-[15px] font-semibold tracking-tight text-foreground"
        >
          What this loop delivered
        </h2>
        <p className="text-[13px] text-muted-foreground">
          The packaging test, viewer fixes you shipped, and how you scored vs your own baseline —
          so the next video starts ahead, not from zero.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex flex-col gap-1 rounded-lg border border-border bg-surface/60 px-4 py-3"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
              {item.label}
            </span>
            <span className="font-mono text-[22px] font-medium tabular-nums tracking-tight text-foreground">
              {item.value}
            </span>
            <span className="text-[12px] text-muted-foreground">{item.detail}</span>
          </li>
        ))}
      </ul>
      {footnote && (
        <p className="font-mono text-[10px] text-subtle-foreground">{footnote}</p>
      )}
    </section>
  );
}
