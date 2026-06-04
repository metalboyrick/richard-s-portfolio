"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UI, getExperiences, type Lang } from "@/content/i18n";

function CompanyLogo({ company, logo }: { company: string; logo?: string }) {
  const [broken, setBroken] = useState(false);
  if (!logo || broken) {
    return (
      <span className="glass-badge grid h-11 w-11 shrink-0 place-items-center rounded-xl">
        <span className="text-gradient font-display text-lg font-extrabold">
          {company.charAt(0)}
        </span>
      </span>
    );
  }
  return (
    <span className="glass-badge grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl p-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt={`${company} logo`}
        loading="lazy"
        onError={() => setBroken(true)}
        className="h-full w-full rounded object-contain"
      />
    </span>
  );
}

export function Experience({ lang }: { lang: Lang }) {
  const reduced = useReducedMotion();
  const t = UI[lang];
  const experiences = getExperiences(lang);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 80%"],
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative mx-auto max-w-[1200px] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div id="experience-heading">
        <SectionHeading index={t.experience.index}>{t.experience.title}</SectionHeading>
      </div>

      <div ref={ref} className="relative mt-8">
        <div className="absolute left-4 top-0 h-full w-px bg-[var(--color-muted)]/20 md:left-1/2 md:-translate-x-1/2">
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 origin-top bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-accent)]"
            style={{ scaleY: reduced ? 1 : scrollYProgress, height: "100%" }}
          />
        </div>

        <ul className="space-y-12">
          {experiences.map((exp, i) => {
            const left = i % 2 === 0;
            return (
              <li key={exp.company} className="relative">
                <motion.span
                  aria-hidden
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
                  className="absolute left-4 top-2 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full bg-[var(--color-accent)] ring-4 ring-[var(--color-bg)] md:left-1/2"
                >
                  {exp.current && <span className="h-2 w-2 animate-ping rounded-full bg-[var(--color-accent)]" />}
                </motion.span>

                <motion.div
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: left ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 80, damping: 16 }}
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2.5rem)] ${left ? "md:mr-auto md:text-right" : "md:ml-auto"}`}
                >
                  <div className="glass rounded-2xl p-6 transition-shadow hover:shadow-[0_0_28px_rgba(209,20,97,0.22)]">
                    <div className={`flex items-center gap-2 ${left ? "md:justify-end" : ""}`}>
                      <p className="font-sans text-xs uppercase tracking-widest text-[var(--color-muted)]">
                        {exp.startDate} — {exp.endDate}
                      </p>
                      {exp.current && (
                        <span className="glass-badge rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-dim)]">
                          {t.experience.now}
                        </span>
                      )}
                    </div>
                    <div className={`mt-3 flex items-center gap-3 ${left ? "md:flex-row-reverse" : ""}`}>
                      <CompanyLogo company={exp.company} logo={exp.logo} />
                      <div>
                        <h3 className="font-display text-lg font-bold leading-tight">{exp.role}</h3>
                        <p className="text-[var(--color-primary)] dark:text-[var(--color-primary-light)]">
                          {exp.company}
                          <span className="text-[var(--color-muted)]"> · {exp.location}</span>
                        </p>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-[var(--color-muted)]">
                      {exp.description.map((d, j) => (
                        <li key={j}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
