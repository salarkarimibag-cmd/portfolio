// The public address of the site, used for absolute links in metadata,
// the sitemap and robots.txt. Order of preference:
// 1. NEXT_PUBLIC_SITE_URL, set by hand once the site has its own domain.
// 2. The production address Vercel provides on every deployment, so links
//    are right even before a custom domain exists.
// 3. localhost, for development.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");
