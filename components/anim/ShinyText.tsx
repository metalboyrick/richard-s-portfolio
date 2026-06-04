"use client";

/**
 * Pink→tangerine shimmer sweep across text (React Bits "ShinyText" style).
 * Uses the BRIGHT brand colors (primary-strong) so it stays high-contrast on
 * both the dark and light backgrounds. Pure CSS background-clip animation;
 * the reduced-motion kill-switch in globals.css freezes the sweep.
 */
export function ShinyText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(110deg, var(--color-primary-strong) 30%, #ffd24a 50%, var(--color-primary-strong) 70%)",
        backgroundSize: "200% 100%",
        animation: "shiny-sweep 4.5s linear infinite",
      }}
    >
      {children}
      <style jsx>{`
        @keyframes shiny-sweep {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
      `}</style>
    </span>
  );
}
