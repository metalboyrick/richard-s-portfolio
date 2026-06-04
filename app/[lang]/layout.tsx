import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import { Providers } from "../providers";
import { LOCALES, isLang, getProfile, getExperiences, LINKS, type Lang } from "@/content/i18n";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });

const SITE_URL = "https://rsulisthio.dev";
const HTML_LANG: Record<Lang, string> = { en: "en", id: "id", zh: "zh-CN" };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const p = getProfile(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${p.name} — ${p.headline}`, template: `%s · ${p.name}` },
    description: p.bio,
    keywords: [
      "Richard Sulisthio",
      "software engineer",
      "web3 developer",
      "Solidity",
      "NestJS",
      "React",
      "Next.js",
      "portfolio",
    ],
    authors: [{ name: p.name }],
    alternates: {
      canonical: `${SITE_URL}/${lang}`,
      languages: { en: `${SITE_URL}/en`, id: `${SITE_URL}/id`, "zh-CN": `${SITE_URL}/zh` },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${lang}`,
      title: `${p.name} — ${p.headline}`,
      description: p.tagline,
      siteName: p.name,
      locale: HTML_LANG[lang].replace("-", "_"),
    },
    twitter: { card: "summary_large_image", title: `${p.name} — ${p.headline}`, description: p.tagline },
    icons: { icon: "/favicon.ico" },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

/** Schema.org Person — read by search engines and AI agents. */
function personSchema(lang: Lang) {
  const p = getProfile(lang);
  const exp = getExperiences(lang);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    alternateName: "metalboyrick",
    url: `${SITE_URL}/${lang}`,
    jobTitle: "Software Engineer",
    description: p.bio,
    email: "rsulisthio@gmail.com",
    knowsLanguage: ["English", "Indonesian", "Mandarin Chinese"],
    knowsAbout: [
      "Software Engineering",
      "Web3",
      "Smart Contracts",
      "Solidity",
      "NestJS",
      "React",
      "Next.js",
      "TypeScript",
      "Frontend Development",
      "Blockchain",
    ],
    sameAs: [LINKS.github, LINKS.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Tsinghua University" },
    worksFor: { "@type": "Organization", name: "Solder", url: "https://solder.build" },
    address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
    hasOccupation: exp.slice(0, 5).map((e) => ({
      "@type": "Occupation",
      name: e.role,
      occupationLocation: { "@type": "Place", name: e.company },
    })),
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
  ],
};

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html
      lang={HTML_LANG[lang]}
      suppressHydrationWarning
      className={`${inter.variable} ${bricolage.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema(lang)) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
