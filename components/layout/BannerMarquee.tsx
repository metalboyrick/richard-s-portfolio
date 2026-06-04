import { Marquee } from "@/components/anim/Marquee";
import { UI, type Lang } from "@/content/i18n";

/**
 * Full-bleed "police-tape" style scrolling banner. The band is wider than the
 * viewport (its tilted ends fall off-screen) and the wrapper adds vertical
 * room so the rotation never gets clipped. Continuously looping.
 */
export function BannerMarquee({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const phrase = t.footer.words.join(" ");

  return (
    <div className="relative my-20 overflow-hidden py-10 sm:my-28" aria-hidden>
      <div className="w-[110%] -translate-x-[5%] -rotate-2 border-y-2 border-[var(--color-fg)]/70 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary-strong)] to-[var(--color-accent)] py-4 shadow-xl">
        <Marquee speed={26}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="flex items-center gap-6 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl"
            >
              {phrase}
              <span className="text-[var(--color-fg)]">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
