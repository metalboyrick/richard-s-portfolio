"use client";

import { motion, useReducedMotion } from "motion/react";

/** Section <h2> with a lime underline that draws in on scroll. */
export function SectionHeading({
  children,
  index,
}: {
  children: string;
  index?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div className="mb-12 flex flex-col gap-2">
      {index && (
        <span className="font-sans text-sm text-[var(--color-primary)] dark:text-[var(--color-primary-light)]">
          {index}
        </span>
      )}
      <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
        {children}
      </h2>
      <motion.span
        aria-hidden
        className="block h-1.5 origin-left rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={reduced ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: "5.5rem" }}
      />
    </div>
  );
}
