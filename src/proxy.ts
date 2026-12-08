import { NextResponse, type NextRequest } from "next/server";
import { locales, preferredLocale } from "@/lib/i18n";

// Every page lives under a language prefix (/fa, /en). A visit without one,
// like "/", is redirected to the language the browser asks for.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (pathnameHasLocale) return;

  const locale = preferredLocale(request.headers.get("accept-language"));
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals (/_next), Vercel's own routes (/_vercel, where
  // Analytics sends its visits) and files with an extension (favicon.ico,
  // images in /public), which have no language.
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};
