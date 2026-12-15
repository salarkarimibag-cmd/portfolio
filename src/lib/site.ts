// The public address of the site, used for absolute links in metadata,
// the sitemap and robots.txt. NEXT_PUBLIC_SITE_URL overrides it (for
// example once the site has its own domain); otherwise production builds
// use the site's Vercel domain and development uses localhost.
const productionUrl = "https://salarkarimi.vercel.app";

// `||`, not `??`: an empty NEXT_PUBLIC_SITE_URL="" also falls back, instead
// of breaking `new URL()` in the metadata.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production" ? productionUrl : "http://localhost:3000");
