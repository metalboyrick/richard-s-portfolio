"use client";

import { motion, useReducedMotion } from "motion/react";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { Reveal } from "@/components/anim/Reveal";
import { ClickSpark } from "@/components/anim/ClickSpark";
import { MagneticButton } from "@/components/anim/MagneticButton";
import { CountUp } from "@/components/anim/CountUp";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UI, LINKS, getProfile, type Lang } from "@/content/i18n";

export function Contact({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion();
  const t = UI[lang];
  const p = getProfile(lang);

  const socials = [
    { icon: FaGithub, url: LINKS.github, label: "GitHub" },
    { icon: FaLinkedin, url: LINKS.linkedin, label: "LinkedIn" },
    { icon: FaWhatsapp, url: LINKS.whatsapp, label: "WhatsApp" },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mx-auto max-w-[1200px] scroll-mt-24 px-5 py-24 text-center sm:px-8 sm:py-32"
    >
      <div id="contact-heading" className="flex flex-col items-center">
        <SectionHeading index={t.contact.index}>{t.contact.title}</SectionHeading>
      </div>

      <Reveal>
        <dl className="mx-auto mb-14 flex max-w-xl flex-wrap justify-center gap-x-12 gap-y-6">
          {p.stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dd className="font-display text-4xl font-extrabold text-[var(--color-primary)] dark:text-[var(--color-primary-light)] sm:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <dt className="font-sans text-xs uppercase tracking-widest text-[var(--color-muted)]">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal>
        <p className="mx-auto mb-8 max-w-md text-balance text-xl text-[var(--color-fg)]">{t.contact.prompt}</p>
      </Reveal>

      <Reveal delay={0.05}>
        <MagneticButton strength={0.5}>
          <ClickSpark>
            <Button href={LINKS.mail} external size="lg" data-cursor="hover">
              <Mail size={18} aria-hidden /> {t.contact.talk}
            </Button>
          </ClickSpark>
        </MagneticButton>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-12 font-sans text-xs uppercase tracking-widest text-[var(--color-muted)]">{t.contact.findMe}</p>
        <div className="mt-5 flex items-center justify-center gap-4">
          {socials.map((s) => (
            <MagneticButton key={s.label}>
              <motion.a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                data-cursor="hover"
                whileHover={reduced ? {} : { scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="grid h-14 w-14 place-items-center rounded-full border-2 border-[var(--color-muted)]/25 text-[var(--color-fg)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:shadow-[0_0_20px_rgba(209,20,97,0.4)] dark:hover:text-[var(--color-primary-light)]"
              >
                <s.icon size={22} aria-hidden />
              </motion.a>
            </MagneticButton>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
