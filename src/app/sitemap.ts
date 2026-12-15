import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

// /sitemap.xml: lists both language versions for search engines, each
// pointing at the other as its translation. x-default, as in the pages'
// metadata, is "/", which redirects each visitor to their language.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(locales.map((locale) => [locale, `${SITE_URL}/${locale}`])),
    "x-default": `${SITE_URL}/`,
  };

  return locales.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    alternates: { languages },
  }));
}
