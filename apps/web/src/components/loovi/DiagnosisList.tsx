/**
 * DiagnosisList — the patterns/opportunities/risks Loovi extracted.
 */
import { TrendingUp, Lightbulb, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DiagnosisInsight } from "@/lib/mock/intake";

const KIND = {
  pattern: { icon: TrendingUp, label: "Pattern", tone: "text-success border-success/40 bg-success/10" },
  opportunity: { icon: Lightbulb, label: "Opportunity", tone: "text-accent border-accent/40 bg-accent/10" },
  risk: { icon: AlertTriangle, label: "Risk", tone: "text-warning border-warning/40 bg-warning/10" },
} as const;

export function DiagnosisList({
  insights,
  className,
}: {
  insights: DiagnosisInsight[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {insights.map((ins) => {
        const cfg = KIND[ins.kind];
        const Icon = cfg.icon;
        return (
          <li
            key={ins.id}
            className="loovi-elevation flex gap-3 rounded-md border border-border bg-surface p-4"
          >
            <span
              className={cn(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border",
                cfg.tone
              )}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
            <div className="flex flex-1 flex-col gap-1">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "font-mono text-[9px] uppercase tracking-[0.14em]",
                    cfg.tone.split(" ")[0]
                  )}
                >
                  {cfg.label}
                </span>
              </div>
              <span className="text-[13px] font-medium text-foreground">
                {ins.title}
              </span>
              <p className="text-[12px] text-muted-foreground">{ins.evidence}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
