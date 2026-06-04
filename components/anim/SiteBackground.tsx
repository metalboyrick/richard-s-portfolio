"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

/**
 * Continuous page background: an ABSOLUTE layer that scrolls with the document
 * (not fixed). Brightest behind the hero (top), then fades gradually to a faint
 * wash for the rest of the page. A glow springs toward the pointer wherever the
 * cursor goes — the interactive "hover response". Transform-only; frozen under
 * reduced motion. Sits at -z-10 over the opaque body background, under content.
 */
export function SiteBackground() {
  const reduced = useReducedMotion();
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const x = useSpring(gx, { stiffness: 80, damping: 20 });
  const y = useSpring(gy, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (reduced) return;
    // track the pointer in DOCUMENT coordinates so the glow stays put as you scroll
    const onMove = (e: PointerEvent) => {
      gx.set(e.clientX);
      gy.set(e.clientY + window.scrollY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [gx, gy, reduced]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* ambient blobs — anchored to the top (hero) in vh, then masked to fade
          gradually to a faint wash further down the page */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0, rgba(0,0,0,1) 65vh, rgba(0,0,0,0.16) 115vh, rgba(0,0,0,0.16) 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0, rgba(0,0,0,1) 65vh, rgba(0,0,0,0.16) 115vh, rgba(0,0,0,0.16) 100%)",
        }}
      >
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>

      {/* pointer-response glow (not masked — responds everywhere) */}
      <motion.div
        className="absolute h-[44vw] w-[44vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: x,
          top: y,
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-primary-strong) 55%, transparent), transparent 65%)",
          filter: "blur(70px)",
          opacity: 0.35,
        }}
      />

      <style jsx>{`
        .blob {
          position: absolute;
          border-radius: 9999px;
          filter: blur(80px);
          will-change: transform;
        }
        .blob-1 {
          top: -8vh;
          left: 2%;
          width: 44vw;
          height: 44vw;
          background: var(--color-primary-strong);
          opacity: 0.5;
          animation: d1 22s ease-in-out infinite alternate;
        }
        .blob-2 {
          top: 12vh;
          right: -4%;
          width: 40vw;
          height: 40vw;
          background: var(--color-accent);
          opacity: 0.4;
          animation: d2 26s ease-in-out infinite alternate;
        }
        .blob-3 {
          top: 46vh;
          left: 28%;
          width: 38vw;
          height: 38vw;
          background: var(--color-primary-light);
          opacity: 0.4;
          animation: d3 30s ease-in-out infinite alternate;
        }
        .blob-4 {
          top: 84vh;
          right: 14%;
          width: 32vw;
          height: 32vw;
          background: var(--color-accent);
          opacity: 0.3;
          animation: d4 24s ease-in-out infinite alternate;
        }
        @keyframes d1 {
          to {
            transform: translate3d(12%, 14%, 0) scale(1.15);
          }
        }
        @keyframes d2 {
          to {
            transform: translate3d(-14%, 10%, 0) scale(1.12);
          }
        }
        @keyframes d3 {
          to {
            transform: translate3d(10%, -12%, 0) scale(1.18);
          }
        }
        @keyframes d4 {
          to {
            transform: translate3d(-10%, -8%, 0) scale(1.1);
          }
        }
      `}</style>
    </div>
  );
}
