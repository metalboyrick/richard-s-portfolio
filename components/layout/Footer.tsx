import { Logo } from "@/components/ui/Logo";
import { UI, type Lang } from "@/content/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = UI[lang];
  return (
    <footer className="relative border-t border-[var(--color-muted)]/15 py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-5 text-center sm:px-8">
        <Logo />
        <p className="text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()} Richard Sulisthio · {t.footer.credit}
        </p>
      </div>
    </footer>
  );
}
