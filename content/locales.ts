// Image-free locale primitives — safe to import from middleware (edge runtime).
export type Lang = "en" | "id" | "zh";
export const LOCALES: Lang[] = ["en", "id", "zh"];
export const DEFAULT_LANG: Lang = "en";

export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "id", label: "ID", name: "Bahasa Indonesia" },
  { code: "zh", label: "中", name: "中文" },
];

export function isLang(x: string | undefined): x is Lang {
  return !!x && (LOCALES as string[]).includes(x);
}
