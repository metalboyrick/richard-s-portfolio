"use client";

import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Card with a brand-colored spotlight that tracks the cursor (CSS vars updated
 * on pointer move — no React re-render). The glow only shows on hover, giving
 * each card a live response. Decorative layer is pointer-events-none + aria
 * neutral. No-op glow under reduced motion (kept static via the global switch).
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div
      className={cn("group/spot relative overflow-hidden", className)}
      onPointerMove={(e) => {
        if (reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {/* cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--color-primary-strong) 28%, transparent), transparent 60%)",
        }}
      />
      {children}
    </div>
  );
}
