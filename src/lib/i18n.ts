// The languages the site is available in. The first one is the default,
// used when a visitor's browser prefers neither.
export const locales = ["fa", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fa";

// `lang` comes from the URL (`/fa`, `/en`), so it is just a string until
// checked. This "type guard" narrows it to `Locale` for TypeScript.
export function hasLocale(lang: string): lang is Locale {
  return (locales as readonly string[]).includes(lang);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "fa" ? "en" : "fa";
}

export function directionOf(locale: Locale): "rtl" | "ltr" {
  return locale === "fa" ? "rtl" : "ltr";
}

// Picks the best supported language from an `Accept-Language` header, e.g.
// "en-US,en;q=0.9,fa;q=0.8" → "en". Each entry may carry a quality `q`
// (1 when missing); the highest one we support wins.
export function preferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;

  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const quality = qParam ? Number(qParam.trim().slice(2)) : 1;
      return { language: tag.split("-")[0].toLowerCase(), quality };
    })
    .filter(({ quality }) => quality > 0)
    .sort((a, b) => b.quality - a.quality);

  const match = ranked.find(({ language }) => hasLocale(language));
  return match ? (match.language as Locale) : defaultLocale;
}
