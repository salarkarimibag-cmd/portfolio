import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The root layout lives under [lang], so there is no single layout to
  // build a 404 page from: app/global-not-found.tsx is that page instead.
  experimental: {
    globalNotFound: true,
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
