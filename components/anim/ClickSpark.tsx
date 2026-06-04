"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

type Spark = { id: number; x: number; y: number };
let counter = 0;

/**
 * Lime spark burst on click (React Bits "ClickSpark" style). Purely decorative
 * (aria-hidden sparks); no-op under reduced motion. Wraps interactive children.
 */
export function ClickSpark({
  children,
  className,
  color = "var(--color-accent)",
}: {
  children: ReactNode;
  className?: string;
  color?: string;
}) {
  const reduced = useReducedMotion();
  const [sparks, setSparks] = useState<Spark[]>([]);

  return (
    <span
      className={className}
      style={{ position: "relative", display: "inline-flex" }}
      onPointerDown={(e) => {
        if (reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        const id = counter++;
        setSparks((s) => [...s, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
        setTimeout(() => setSparks((s) => s.filter((sp) => sp.id !== id)), 500);
      }}
    >
      {children}
      <AnimatePresence>
        {sparks.map((spark) => (
          <span
            key={spark.id}
            aria-hidden
            style={{ position: "absolute", left: spark.x, top: spark.y, pointerEvents: "none" }}
          >
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * 18,
                    y: Math.sin(angle) * 18,
                    opacity: 0,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    width: 4,
                    height: 4,
                    borderRadius: 9999,
                    background: color,
                  }}
                />
              );
            })}
          </span>
        ))}
      </AnimatePresence>
    </span>
  );
}
