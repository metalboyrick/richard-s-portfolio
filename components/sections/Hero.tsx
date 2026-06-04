"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { SplitText } from "@/components/anim/SplitText";
import { ShinyText } from "@/components/anim/ShinyText";
import { MagneticButton } from "@/components/anim/MagneticButton";
import { Button } from "@/components/ui/Button";
import { UI, getProfile, type Lang } from "@/content/i18n";

export function Hero({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion();
  const t = UI[lang];
  const p = getProfile(lang);

  return (
    <section
      id="cover"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center"
    >
      {/* readability scrim behind the headline so the name pops over the gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(46% 40% at 50% 46%, color-mix(in srgb, var(--color-bg) 82%, transparent), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { delay: 0.1, duration: 0.6 }}
          className="mb-5 font-sans text-sm uppercase tracking-[0.3em] text-[var(--color-primary)] dark:text-[var(--color-primary-light)]"
        >
          {t.hero.greeting}
        </motion.p>

        <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
          <SplitText text="richard" trigger="mount" /> <ShinyText>sulisthio</ShinyText>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { delay: 0.5, duration: 0.6 }}
          className="mx-auto mt-7 max-w-lg text-balance text-lg text-[var(--color-muted)] sm:text-xl"
        >
          {p.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { delay: 0.7, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton>
            <Button href="#contact" size="lg" data-cursor="hover">
              {t.hero.talk}
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button href="#projects" variant="outline" size="lg" data-cursor="hover">
              {t.nav.projects}
            </Button>
          </MagneticButton>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label={t.hero.scroll}
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-[var(--color-muted)]"
        animate={reduced ? {} : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <span className="font-sans text-xs uppercase tracking-widest">{t.hero.scroll}</span>
        <ArrowDown size={18} aria-hidden />
      </motion.a>
    </section>
  );
}
