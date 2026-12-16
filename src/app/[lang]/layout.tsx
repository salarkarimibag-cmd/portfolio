import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { notFound } from "next/navigation";
import Spotlight from "@/components/ui/Spotlight";
import ThemeScript from "@/components/ui/ThemeScript";
import { getContent } from "@/content";
import { defaultLocale, directionOf, hasLocale, locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { geist, vazirmatn } from "../fonts";
import "../globals.css";

// Builds /fa and /en ahead of time, so both are static pages served from
// the CDN. Required with Cache Components for a dynamic root segment.
export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getContent(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    // Tells search engines that /fa and /en are the same page in two
    // languages, so each shows up for the right searchers.
    alternates: {
      canonical: `/${lang}`,
      // x-default: the page for searchers in any other language. It names
      // the default language's page itself, not "/", which only redirects.
      languages: { fa: "/fa", en: "/en", "x-default": `/${defaultLocale}` },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      type: "website",
      locale: lang === "fa" ? "fa_IR" : "en_US",
      // Made by scripts/og-image.mjs.
      images: [{ url: `/og-${lang}.png`, width: 1200, height: 630, alt: meta.title }],
    },
    // The large-image card on X; other sites read the openGraph fields.
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [`/og-${lang}.png`],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      dir={directionOf(lang)}
      className={`${vazirmatn.variable} ${geist.variable} antialiased`}
      // The theme script adds the `dark` class before React hydrates.
      suppressHydrationWarning
      // globals.css sets smooth scrolling; this lets Next turn it off during
      // route changes.
      data-scroll-behavior="smooth"
    >
      <head>
        <ThemeScript />
      </head>
      <body className="leading-relaxed">
        <Spotlight />
        {children}
        {/* Vercel Web Analytics: counts visits and where they came from,
            without cookies. Turn it on under the project's Analytics tab. */}
        <Analytics />
      </body>
    </html>
  );
}
