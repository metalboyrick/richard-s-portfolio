import { notFound } from "next/navigation";
import { isLang } from "@/content/i18n";
import { Nav } from "@/components/layout/Nav";
import { Sidebar } from "@/components/layout/Sidebar";
import { Footer } from "@/components/layout/Footer";
import { BannerMarquee } from "@/components/layout/BannerMarquee";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ScrollProgress } from "@/components/anim/ScrollProgress";
import { CustomCursor } from "@/components/anim/CustomCursor";
import { SiteBackground } from "@/components/anim/SiteBackground";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <SiteBackground />
      <ScrollProgress />
      <CustomCursor />
      <Nav lang={lang} />
      <Sidebar />

      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Experience lang={lang} />
        <Projects lang={lang} />
        <BannerMarquee lang={lang} />
        <Contact lang={lang} />
      </main>

      <Footer lang={lang} />
      <ThemeToggle />
    </>
  );
}
