import { NextRequest, NextResponse } from "next/server";
import { LOCALES, DEFAULT_LANG } from "@/content/locales";

// Redirect any path missing a locale prefix to one. Default English, but honor
// the visitor's Accept-Language (id / zh) on the bare root.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const hasLocale = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  );
  if (hasLocale) return NextResponse.next();

  // pick locale from Accept-Language for the root, else default
  let target: string = DEFAULT_LANG;
  if (pathname === "/") {
    const accept = req.headers.get("accept-language")?.toLowerCase() ?? "";
    const match = LOCALES.find((l) => accept.includes(l) || (l === "zh" && accept.includes("zh")));
    if (match) target = match;
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${target}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // skip next internals, api, and any file with an extension (assets)
  matcher: ["/((?!_next|api|.*\\.).*)"],
};
