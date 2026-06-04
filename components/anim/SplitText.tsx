"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Word-by-word reveal for headlines (React Bits "SplitText" style).
 * a11y: the full string is rendered as an accessible label on the wrapper and
 * the animated word spans are aria-hidden, so screen readers read it once.
 * Reduced motion: renders the final state instantly.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  as: Tag = "span",
  trigger = "view",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "span" | "h1" | "h2" | "p";
  /** "mount" always plays on load (for above-the-fold headlines); "view" waits for scroll. */
  trigger?: "view" | "mount";
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  const MotionTag = motion[Tag];
  const playProps =
    trigger === "mount"
      ? { animate: "show" as const }
      : { whileInView: "show" as const, viewport: { once: true } };

  return (
    <MotionTag
      className={className}
      aria-label={text}
      initial="hidden"
      {...playProps}
      transition={{ staggerChildren: reduced ? 0 : stagger, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}
        >
          <motion.span
            style={{ display: "inline-block", willChange: "transform" }}
            variants={{
              hidden: reduced ? { opacity: 0 } : { y: "115%", opacity: 0 },
              show: {
                y: 0,
                opacity: 1,
                transition: reduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 200, damping: 24 },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
