/**
 * ThumbnailArt — bioluminescent ocean packaging.
 * Dark night shore, electric cyan glow, bold outlined CTR type.
 */
import type { ThumbnailConcept } from "@/lib/mock/packaging";
import { cn } from "@/lib/utils";

type ArtSize = "xs" | "sm" | "md" | "lg";

const HEAD: Record<ArtSize, string> = {
  xs: "text-[12px] leading-none",
  sm: "text-[16px] leading-none",
  md: "text-[22px] leading-[0.95] sm:text-[26px]",
  lg: "text-[34px] leading-[0.92] sm:text-[40px]",
};

const STROKE: Record<ArtSize, string> = {
  xs: "[text-shadow:0_0_2px_#000,0_1px_0_#000,0_-1px_0_#000,1px_0_0_#000,-1px_0_0_#000]",
  sm: "[text-shadow:0_0_3px_#000,0_1px_0_#000,0_-1px_0_#000,1px_0_0_#000,-1px_0_0_#000,2px_2px_0_#000]",
  md: "[text-shadow:0_0_4px_#000,0_2px_0_#000,0_-2px_0_#000,2px_0_0_#000,-2px_0_0_#000,3px_3px_0_#000]",
  lg: "[text-shadow:0_0_5px_#000,0_2px_0_#000,0_-2px_0_#000,2px_0_0_#000,-2px_0_0_#000,4px_4px_0_#000]",
};

export function ThumbnailArt({
  concept,
  size = "md",
  className,
}: {
  concept: ThumbnailConcept;
  size?: ArtSize;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${concept.label} thumbnail — “${concept.text}”`}
      className={cn("relative aspect-video w-full overflow-hidden", className)}
    >
      <Backdrop conceptId={concept.id} />
      <Motif conceptId={concept.id} size={size} />
      <Headline text={concept.text} position={concept.textPosition} size={size} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.5)_100%)]"
      />
    </div>
  );
}

function Backdrop({ conceptId }: { conceptId: string }) {
  if (conceptId === "th1") {
    return (
      <div aria-hidden className="absolute inset-0 bg-[#020814]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_75%,rgba(34,211,238,0.45),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(56,189,248,0.12),transparent_40%)]" />
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#0a1628]/80 to-transparent" />
      </div>
    );
  }
  if (conceptId === "th2") {
    return (
      <div aria-hidden className="absolute inset-0 bg-[#031018]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_55%,rgba(45,212,191,0.5),transparent_50%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
      </div>
    );
  }
  return (
    <div aria-hidden className="absolute inset-0 bg-[#020610]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(14,165,233,0.35),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#020814] to-transparent" />
    </div>
  );
}

function Headline({
  text,
  position,
  size,
}: {
  text: string;
  position: ThumbnailConcept["textPosition"];
  size: ArtSize;
}) {
  return (
    <p
      className={cn(
        "absolute z-[3] max-w-[92%] font-sans font-black uppercase tracking-tight text-[#E8FBFF]",
        HEAD[size],
        STROKE[size],
        position === "left" && "bottom-[10%] left-[5%] text-left",
        position === "right" && "bottom-[10%] right-[5%] text-right",
        position === "center" && "bottom-[8%] left-1/2 -translate-x-1/2 text-center",
      )}
    >
      {text}
    </p>
  );
}

function Motif({ conceptId, size }: { conceptId: string; size: ArtSize }) {
  const lg = size === "lg" || size === "md";

  if (conceptId === "th1") {
    return (
      <div aria-hidden className="absolute inset-0 z-[1]">
        {/* Horizon water band */}
        <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#022c3a] via-[#0e7490]/40 to-transparent" />
        {/* Glowing shoreline ribbon */}
        <div
          className={cn(
            "absolute left-[8%] right-[8%] rounded-full bg-cyan-300/80 blur-[2px]",
            lg ? "bottom-[36%] h-2 sm:h-2.5" : "bottom-[38%] h-1.5",
            "shadow-[0_0_24px_rgba(34,211,238,0.9),0_0_48px_rgba(34,211,238,0.45)]",
          )}
        />
        {/* Footprint glow trail */}
        <div className="absolute bottom-[28%] left-[22%] flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                "rounded-[40%] bg-cyan-200/90",
                lg ? "h-5 w-3.5 sm:h-7 sm:w-5" : "h-3 w-2",
              )}
              style={{
                opacity: 0.95 - i * 0.25,
                transform: `rotate(${-12 + i * 8}deg) translateY(${i * 2}px)`,
                boxShadow: "0 0 14px rgba(34,211,238,0.85)",
              }}
            />
          ))}
        </div>
        {/* Spark particles */}
        <Spark x="62%" y="42%" r={lg ? 3 : 2} />
        <Spark x="71%" y="48%" r={lg ? 2 : 1.5} />
        <Spark x="55%" y="52%" r={lg ? 2.5 : 1.5} />
        <Spark x="78%" y="55%" r={lg ? 2 : 1} />
      </div>
    );
  }

  if (conceptId === "th2") {
    return (
      <div aria-hidden className="absolute inset-0 z-[1] flex items-end justify-end pr-[6%] pb-[22%]">
        <div
          className={cn(
            "relative overflow-hidden rounded-[40%_50%_45%_55%] bg-gradient-to-br from-cyan-200 via-teal-400 to-cyan-700",
            lg ? "h-28 w-40 sm:h-36 sm:w-52" : "h-16 w-24",
            "shadow-[0_0_40px_rgba(45,212,191,0.55)]",
          )}
        >
          <div className="absolute inset-x-[10%] top-[18%] h-[18%] rounded-full bg-white/50 blur-[1px]" />
          <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-[#022c22]/70 to-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden className="absolute inset-0 z-[1]">
      <div className="absolute inset-x-[12%] bottom-[30%] h-[8%] rounded-full bg-cyan-400/70 blur-sm shadow-[0_0_30px_rgba(34,211,238,0.7)]" />
      <div className="absolute inset-x-[18%] bottom-[22%] h-[4%] rounded-full bg-sky-300/40 blur-[2px]" />
      <div className="absolute left-[20%] right-[20%] bottom-0 h-[28%] bg-gradient-to-t from-[#031525] to-transparent" />
    </div>
  );
}

function Spark({ x, y, r }: { x: string; y: string; r: number }) {
  return (
    <div
      className="absolute rounded-full bg-cyan-100"
      style={{
        left: x,
        top: y,
        width: r * 2,
        height: r * 2,
        boxShadow: "0 0 8px rgba(165,243,252,0.95)",
      }}
    />
  );
}
