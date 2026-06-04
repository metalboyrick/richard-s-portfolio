"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/anim/Reveal";
import { TiltCard } from "@/components/anim/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UI, getProfile, type Lang } from "@/content/i18n";
import { STACKS } from "@/content/stack";
import rsProfile from "@/sections/About/assets/rs-profile.png";

export function About({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion();
  const t = UI[lang];
  const p = getProfile(lang);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto max-w-[1200px] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div id="about-heading">
        <SectionHeading index={t.about.index}>{t.about.title}</SectionHeading>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1fr]">
        <Reveal direction="right">
          <TiltCard max={8} className="relative mx-auto aspect-square w-full max-w-sm">
            {/* soft gradient glow → keeps a hint of the brand gradient around the avatar */}
            <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-tr from-[var(--color-primary-strong)] to-[var(--color-accent)] opacity-45 blur-3xl" />
            {/* clean circular, theme-tinted (duotone) portrait */}
            <div className="portrait relative h-full w-full overflow-hidden rounded-full ring-2 ring-[var(--color-primary)]/30">
              <Image
                src={rsProfile}
                alt={p.name}
                fill
                placeholder="blur"
                sizes="(max-width: 1024px) 80vw, 380px"
                className="object-cover"
                priority
              />
            </div>
          </TiltCard>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-[var(--color-fg)] sm:text-xl">{p.bio}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 font-sans text-sm uppercase tracking-widest text-[var(--color-muted)]">
              {t.about.toolbox}
            </p>
          </Reveal>

          <motion.ul
            className="mt-4 flex flex-wrap gap-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            transition={{ staggerChildren: reduced ? 0 : 0.05 }}
          >
            {STACKS.map((s) => (
              <motion.li
                key={s.name}
                variants={{
                  hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0 },
                }}
                whileHover={reduced ? {} : { y: -4, scale: 1.06 }}
                data-cursor="hover"
                className="glass-badge flex items-center gap-2 rounded-full px-4 py-2.5 transition-shadow hover:shadow-[0_0_18px_rgba(255,122,24,0.35)]"
              >
                <s.Icon size={18} aria-hidden className="text-[var(--color-primary)] dark:text-[var(--color-primary-light)]" />
                <span className="text-sm font-medium">{s.name}</span>
              </motion.li>
            ))}
          </motion.ul>

          <Reveal delay={0.15}>
            <p className="mt-8 text-sm">
              <span className="font-sans uppercase tracking-widest text-[var(--color-muted)]">
                {t.about.languagesLabel} ·{" "}
              </span>
              <span className="font-medium">{p.languages.join(" / ")}</span>
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.awards.map((a) => (
                <li
                  key={a}
                  className="glass-badge rounded-full px-3 py-1 text-xs text-[var(--color-fg)]"
                >
                  🏆 {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
