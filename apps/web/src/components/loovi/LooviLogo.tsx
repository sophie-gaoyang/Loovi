/**
 * LooviLogo — brand mark from the app icon (ribbon play loop).
 * Prefer this over the old “L” tile so every surface shares one mark.
 */
import { cn } from "@/lib/utils";

/** Full mark for apple-touch / OG. UI uses the 256px icon. */
export const LOOVI_MARK_SRC = "/loovi-mark.png" as const;
export const LOOVI_ICON_SRC = "/loovi-icon.png" as const;

type MarkSize = "sm" | "md" | "lg" | "xl";

const SIZE_PX: Record<MarkSize, number> = {
  sm: 28,
  md: 32,
  lg: 40,
  xl: 56,
};

export function LooviMark({
  size = "sm",
  className,
  decorative = true,
}: {
  size?: MarkSize | number;
  className?: string;
  /** When true, alt is empty (parent link/label provides the name). */
  decorative?: boolean;
}) {
  const px = typeof size === "number" ? size : SIZE_PX[size];
  return (
    <img
      src={LOOVI_ICON_SRC}
      alt={decorative ? "" : "Loovi"}
      width={px}
      height={px}
      draggable={false}
      className={cn("shrink-0 rounded-[22%] object-cover shadow-sm", className)}
    />
  );
}

/** Mark + optional wordmark for nav / footer. */
export function LooviLogo({
  size = "sm",
  showWord = true,
  className,
  wordClassName,
}: {
  size?: MarkSize | number;
  showWord?: boolean;
  className?: string;
  wordClassName?: string;
}) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      <LooviMark size={size} />
      {showWord && (
        <span
          className={cn(
            "truncate font-serif font-semibold tracking-tight text-foreground",
            typeof size === "string" && size === "sm" && "text-[15px]",
            typeof size === "string" && size === "md" && "text-lg",
            typeof size === "string" && (size === "lg" || size === "xl") && "text-xl",
            wordClassName,
          )}
        >
          Loovi
        </span>
      )}
    </span>
  );
}
