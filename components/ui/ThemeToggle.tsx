"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/** Accessible theme switch — real <button>, aria-label + aria-pressed. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";
  // Until mounted, the resolved theme is unknown on the server — keep all
  // theme-dependent attributes neutral to avoid a hydration mismatch.
  const label = !mounted ? "Toggle theme" : isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={mounted ? isDark : undefined}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="glass fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full text-[var(--color-fg)] shadow-lg transition-transform hover:scale-110 active:scale-95"
    >
      {/* Avoid hydration mismatch: render a neutral icon until mounted */}
      {mounted ? (
        isDark ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />
      ) : (
        <Sun size={20} aria-hidden />
      )}
    </button>
  );
}
