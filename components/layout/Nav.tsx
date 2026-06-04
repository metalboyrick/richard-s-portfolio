"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "@/components/anim/MagneticButton";
import { Logo } from "@/components/ui/Logo";
import { UI, LANGS, type Lang } from "@/content/i18n";
import { cn } from "@/lib/utils";

export function Nav({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const t = UI[lang];

  const sections = [
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.experience },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setHidden(y > lastY.current && y > 120);
        lastY.current = y;
        raf = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <motion.nav
      aria-label="Primary"
      animate={{ y: hidden && !open ? "-110%" : "0%" }}
      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
      className="fixed inset-x-0 top-0 z-[80] mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-5 py-4 sm:px-8"
    >
      <div className="flex items-center rounded-full border border-[var(--color-muted)]/20 bg-[var(--color-surface)]/80 px-3 py-2 backdrop-blur-md">
        <Link href="#cover" aria-label="Home — Richard Sulisthio">
          <Logo />
        </Link>
      </div>

      <ul className="hidden items-center gap-1 rounded-full border border-[var(--color-muted)]/20 bg-[var(--color-surface)]/80 px-2 py-2 backdrop-blur-md md:flex">
        {sections.map((s) => (
          <li key={s.id}>
            <MagneticButton>
              <Link
                href={`#${s.id}`}
                className="rounded-full px-4 py-2 font-sans text-sm lowercase text-[var(--color-fg)] transition-colors hover:text-[var(--color-primary)] dark:hover:text-[var(--color-primary-light)]"
              >
                {s.label}
              </Link>
            </MagneticButton>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3">
        {/* language switcher */}
        <div
          role="group"
          aria-label="Language"
          className="hidden items-center gap-0.5 rounded-full border border-[var(--color-muted)]/20 bg-[var(--color-surface)]/80 p-1 backdrop-blur-md sm:flex"
        >
          {LANGS.map((l) => (
            <Link
              key={l.code}
              href={`/${l.code}`}
              aria-label={l.name}
              aria-current={l.code === lang ? "true" : undefined}
              className={cn(
                "rounded-full px-2.5 py-1 font-sans text-xs transition-colors",
                l.code === lang
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--color-muted)] hover:text-[var(--color-fg)]"
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="grid h-12 w-12 place-items-center rounded-full border border-[var(--color-muted)]/20 bg-[var(--color-surface)]/80 backdrop-blur-md md:hidden"
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "absolute inset-x-5 top-20 origin-top rounded-2xl border border-[var(--color-muted)]/20 bg-[var(--color-surface)]/95 p-4 backdrop-blur-md transition-all md:hidden",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        )}
      >
        <ul className="flex flex-col gap-1">
          {sections.map((s) => (
            <li key={s.id}>
              <Link
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-sans text-base lowercase hover:bg-[var(--color-primary)]/10"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-1 border-t border-[var(--color-muted)]/15 pt-3">
          {LANGS.map((l) => (
            <Link
              key={l.code}
              href={`/${l.code}`}
              aria-current={l.code === lang ? "true" : undefined}
              className={cn(
                "rounded-full px-3 py-1.5 font-sans text-xs",
                l.code === lang ? "bg-[var(--color-primary)] text-white" : "text-[var(--color-muted)]"
              )}
            >
              {l.name}
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
