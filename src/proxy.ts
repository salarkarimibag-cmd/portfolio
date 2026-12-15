import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, locales, preferredLocale } from "@/lib/i18n";

// Remembers the language of the last page visited, so a visitor who
// switched to English lands on English when they open "/" again, whatever
// their browser's language. A plain preference: no tracking.
const LOCALE_COOKIE = "locale";
const ONE_YEAR = 60 * 60 * 24 * 365;

// Every page lives under a language prefix (/fa, /en). A visit without one,
// like "/", is redirected to the saved language, or else to the language
// the browser asks for.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;

  const pathLocale = locales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (pathLocale) {
    // Only touch the cookie when it changes, so most responses carry no
    // Set-Cookie header.
    if (saved === pathLocale) return;
    const response = NextResponse.next();
    response.cookies.set(LOCALE_COOKIE, pathLocale, { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
    return response;
  }

  const locale =
    saved && hasLocale(saved) ? saved : preferredLocale(request.headers.get("accept-language"));
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(request.nextUrl);
  // The target depends on these two request headers: tells any cache not to
  // reuse one visitor's redirect for another.
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  matcher: [
    {
      // Skip Next.js internals (/_next), Vercel's own routes (/_vercel,
      // where Analytics sends its visits) and files with an extension
      // (favicon.ico, images in /public), which have no language.
      source: "/((?!_next|_vercel|.*\\..*).*)",
      // Skip prefetches too: Next fetches linked pages in the background
      // (the language link prefetches the other language), and that must not
      // count as a visit and change the saved language.
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
