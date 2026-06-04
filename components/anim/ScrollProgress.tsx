"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Top scroll-progress bar (purple→lime). Decorative, aria-hidden. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[90] h-1 w-full origin-left bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]"
    />
  );
}
