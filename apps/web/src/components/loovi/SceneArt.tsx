/**
 * SceneArt — bioluminescent ocean frames for the sample project.
 * Dark elegant nights, electric cyan living light — not flat hue gradients.
 */
import type { DemoScene } from "@/lib/mock/workspace";
import { cn } from "@/lib/utils";

type ArtSize = "xs" | "sm" | "md";

export function SceneArt({
  scene,
  size = "sm",
  className,
}: {
  scene: DemoScene;
  size?: ArtSize;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden", className)}>
      <SceneFrame index={scene.index} size={size} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.5)_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay [background-image:repeating-linear-gradient(0deg,transparent,transparent_1px,rgba(255,255,255,0.35)_1px,rgba(255,255,255,0.35)_2px)]" />
    </div>
  );
}

function SceneFrame({ index, size }: { index: number; size: ArtSize }) {
  const compact = size === "xs";
  switch (index) {
    case 1:
      return <NightShore compact={compact} />;
    case 2:
      return <TheGuess compact={compact} />;
    case 3:
      return <TheReveal compact={compact} />;
    case 4:
      return <LivingLight compact={compact} />;
    case 5:
      return <FromAbove compact={compact} />;
    case 6:
      return <TheClose compact={compact} />;
    default:
      return <div className="absolute inset-0 bg-[#020814]" />;
  }
}

/** 01 — Quiet dark shore */
function NightShore({ compact }: { compact: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#020814]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_15%,rgba(148,163,184,0.18),transparent_40%)]" />
      {/* Stars */}
      {[
        ["18%", "18%"],
        ["32%", "12%"],
        ["55%", "20%"],
        ["72%", "14%"],
        ["84%", "22%"],
      ].map(([x, y], i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/70"
          style={{ left: x, top: y, width: compact ? 1.5 : 2, height: compact ? 1.5 : 2 }}
        />
      ))}
      {/* Water */}
      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#031525] via-[#0a1f33] to-transparent" />
      <div className="absolute inset-x-[10%] bottom-[38%] h-px bg-slate-400/25" />
      {/* Soft sand */}
      <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#1a2330] to-transparent" />
    </div>
  );
}

/** 02 — Pier guesses */
function TheGuess({ compact }: { compact: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#120e0c]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(251,191,36,0.2),transparent_50%)]" />
      <div className="absolute bottom-[20%] left-[10%] flex items-end gap-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <div
              className={cn("rounded-full bg-[#e7c9a0]", compact ? "h-2 w-2" : "h-3.5 w-3.5")}
            />
            <div
              className={cn("rounded-t-md bg-[#5c4638]", compact ? "h-3.5 w-3" : "h-6 w-4")}
            />
          </div>
        ))}
      </div>
      <div
        className={cn(
          "absolute right-[8%] top-[20%] rounded-md border border-white/15 bg-black/45 font-sans font-bold uppercase tracking-wide text-amber-100/90 backdrop-blur-sm",
          compact ? "px-1 py-0.5 text-[6px]" : "px-2 py-1 text-[9px]",
        )}
      >
        Pollution?
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#0a1520] to-transparent" />
    </div>
  );
}

/** 03 — Footprint ignites cyan */
function TheReveal({ compact }: { compact: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#020c14]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_45%_65%,rgba(34,211,238,0.4),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-[#023047] via-[#0e7490]/25 to-transparent" />
      {/* Footprint blooms */}
      <div className="absolute bottom-[30%] left-[28%] flex gap-2.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={cn(
              "rounded-[42%] bg-cyan-200",
              compact ? "h-3 w-2" : "h-6 w-4",
            )}
            style={{
              opacity: 1 - i * 0.18,
              transform: `rotate(${-8 + i * 6}deg)`,
              boxShadow: `0 0 ${compact ? 8 : 16}px rgba(34,211,238,0.9)`,
            }}
          />
        ))}
      </div>
      {/* Ripple rings */}
      <div
        className={cn(
          "absolute left-[42%] rounded-full border border-cyan-200/50",
          compact ? "bottom-[26%] h-8 w-8" : "bottom-[22%] h-16 w-16",
        )}
      />
      <div
        className={cn(
          "absolute left-[38%] rounded-full border border-cyan-300/30",
          compact ? "bottom-[22%] h-12 w-12" : "bottom-[16%] h-24 w-24",
        )}
      />
    </div>
  );
}

/** 04 — Plankton stars */
function LivingLight({ compact }: { compact: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#021018]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(6,182,212,0.22),transparent_60%)]" />
      {[
        [12, 20],
        [22, 55],
        [30, 35],
        [38, 70],
        [48, 28],
        [55, 60],
        [62, 40],
        [70, 72],
        [78, 25],
        [85, 50],
        [18, 78],
        [42, 48],
        [66, 18],
        [90, 68],
      ].map(([x, y], i) => (
        <div
          key={i}
          className="absolute rounded-full bg-cyan-200"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: compact ? 2 + (i % 3) : 3 + (i % 4),
            height: compact ? 2 + (i % 3) : 3 + (i % 4),
            opacity: 0.45 + (i % 5) * 0.1,
            boxShadow: "0 0 6px rgba(165,243,252,0.85)",
          }}
        />
      ))}
    </div>
  );
}

/** 05 — Aerial glowing coast */
function FromAbove({ compact }: { compact: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#020610]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(14,165,233,0.2),transparent_55%)]" />
      {/* Land mass */}
      <div className="absolute inset-y-[18%] left-0 w-[38%] bg-gradient-to-r from-[#0f172a] to-[#0f172a]/40" />
      {/* Glowing coast ribbon */}
      <div
        className={cn(
          "absolute top-[22%] bottom-[22%] w-[3%] -rotate-6 rounded-full bg-cyan-300/90",
          compact ? "left-[34%]" : "left-[36%]",
          "shadow-[0_0_20px_rgba(34,211,238,0.85),0_0_40px_rgba(34,211,238,0.4)]",
        )}
      />
      {/* Ocean */}
      <div className="absolute inset-y-0 right-0 w-[55%] bg-gradient-to-l from-[#020814] via-[#031525] to-transparent" />
    </div>
  );
}

/** 06 — Fading wave */
function TheClose({ compact }: { compact: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#01060c]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(34,211,238,0.2),transparent_50%)]" />
      <div
        className={cn(
          "absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent",
          compact ? "bottom-[32%] h-2 w-[55%]" : "bottom-[30%] h-3 w-[60%]",
          "shadow-[0_0_28px_rgba(34,211,238,0.55)]",
        )}
      />
      <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
