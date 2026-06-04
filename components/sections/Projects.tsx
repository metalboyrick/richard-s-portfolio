"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub, FaFigma } from "react-icons/fa6";
import { Marquee } from "@/components/anim/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UI, getProjects, type Lang, type Project } from "@/content/i18n";

const KIND_ICON = { github: FaGithub, figma: FaFigma, link: ExternalLink } as const;

function primaryLink(p: Project) {
  return (
    p.links.find((l) => l.kind === "link") ??
    p.links.find((l) => l.kind === "github") ??
    p.links[0]
  );
}

function GalleryCard({ p }: { p: Project }) {
  const link = primaryLink(p);
  const Icon = KIND_ICON[link.kind];
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="hover"
      aria-label={`${p.title} — open project`}
      className="group/card relative block aspect-[16/10] w-[78vw] shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-xl sm:w-[460px]"
    >
      <Image
        src={p.cover}
        alt={p.alt}
        fill
        placeholder={typeof p.cover === "string" ? "empty" : "blur"}
        sizes="(max-width: 640px) 78vw, 460px"
        className="object-cover object-top transition-transform duration-700 group-hover/card:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/0" />

      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
        {p.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-full bg-black/45 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {tag}
          </span>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold leading-tight">{p.title}</h3>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur transition-colors group-hover/card:bg-white/25">
            <Icon size={15} aria-hidden />
          </span>
        </div>
        <p className="mt-1.5 line-clamp-2 max-w-[36ch] text-sm text-white/80">{p.description}</p>
      </div>
    </a>
  );
}

export function Projects({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const projects = getProjects(lang);
  const half = Math.ceil(projects.length / 2);
  const rowA = projects.slice(0, half);
  const rowB = projects.slice(half);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto mb-10 max-w-[1200px] px-5 sm:px-8">
        <div id="projects-heading">
          <SectionHeading index={t.projects.index}>{t.projects.title}</SectionHeading>
        </div>
      </div>

      {/* full-bleed continuous gallery — two rows drifting opposite ways */}
      <div className="flex flex-col gap-5">
        <Marquee speed={48} className="[--gap:1.25rem]">
          <div className="flex gap-5 pr-5">
            {rowA.map((p) => (
              <GalleryCard key={p.title} p={p} />
            ))}
          </div>
        </Marquee>
        <Marquee speed={56} reverse className="[--gap:1.25rem]">
          <div className="flex gap-5 pr-5">
            {rowB.map((p) => (
              <GalleryCard key={p.title} p={p} />
            ))}
          </div>
        </Marquee>
      </div>
    </section>
  );
}
