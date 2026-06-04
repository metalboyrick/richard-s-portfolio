import { cn } from "@/lib/utils";

/** Sparkle path (four concave points), drawn on a 0–100 viewBox. */
const SPARK =
  "M50 3 C 53 33, 67 47, 97 50 C 67 53, 53 67, 50 97 C 47 67, 33 53, 3 50 C 33 47, 47 33, 50 3 Z";

/**
 * Richard Sulisthio logomark — a custom gradient "spark" (no initials). Echoes
 * the ✦ accent used across the site. A big spark + a small companion give it
 * personality; scales crisply anywhere.
 */
export function Logo({
  className,
  withWordmark = false,
  size = "md",
}: {
  className?: string;
  withWordmark?: boolean;
  size?: "md" | "lg";
}) {
  const dim = size === "lg" ? "h-10 w-10" : "h-8 w-8";
  return (
    <span className={cn("inline-flex select-none items-center gap-2.5", className)}>
      <svg viewBox="0 0 100 100" className={dim} role="img" aria-label="Richard Sulisthio">
        <defs>
          <linearGradient id="rs-spark" x1="6" y1="6" x2="94" y2="94" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--color-primary-strong)" />
            <stop offset="100%" stopColor="var(--color-accent)" />
          </linearGradient>
        </defs>
        <path d={SPARK} fill="url(#rs-spark)" />
        {/* small companion spark, top-right */}
        <path d={SPARK} fill="var(--color-accent)" transform="translate(70 2) scale(0.3)" />
      </svg>
      {withWordmark && (
        <span className="font-display text-base font-extrabold tracking-tight text-[var(--color-fg)]">
          richard<span className="text-[var(--color-primary)] dark:text-[var(--color-primary-light)]">.</span>
        </span>
      )}
    </span>
  );
}
