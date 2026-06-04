import type { MetadataRoute } from "next";
import { LOCALES } from "@/content/locales";

const BASE = "https://rsulisthio.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    en: `${BASE}/en`,
    id: `${BASE}/id`,
    "zh-CN": `${BASE}/zh`,
  };
  return LOCALES.map((l) => ({
    url: `${BASE}/${l}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.8,
    alternates: { languages },
  }));
}
