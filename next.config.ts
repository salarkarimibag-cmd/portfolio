import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The root layout lives under [lang], so there is no single layout to
  // build a 404 page from: app/global-not-found.tsx is that page instead.
  experimental: {
    globalNotFound: true,
  },
  // Basic security headers for every response. (No Content-Security-Policy:
  // the inline theme script in ThemeScript would then need a nonce or hash.)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Browsers must trust the declared file type, not guess it.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Other sites get only the domain as the referrer, not the full URL.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // No other site may show these pages in a frame (clickjacking).
          { key: "X-Frame-Options", value: "DENY" },
          // The site uses none of these, so no page script may ask for them.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // This folder is the project root. Without these, Next picks up an
  // unrelated package-lock.json in the user's home folder and warns.
  outputFileTracingRoot: __dirname,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
