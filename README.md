# Salar Karimi — Portfolio

My personal portfolio site, in Persian (right-to-left) and English.

## Features

- **Two languages:** `/fa` and `/en`, with a redirect from `/` based on the browser's language (`src/proxy.ts`)
- **Static pages:** both languages are prerendered at build time
- **Light and dark themes** with no flash of the wrong theme on load
- **Accessible:** skip link, keyboard focus styles, screen-reader labels, reduced-motion support
- **SEO:** per-language metadata, `hreflang` alternates, sitemap and robots.txt

## Tech

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, deployed on Vercel.

## Editing the content

All text lives in `src/content/`:

- `fa.ts` / `en.ts`: the text for each language (TypeScript checks that both have every field)
- `projects.ts`: project links, tech stacks, screenshots, and contact links (`profile`)

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Credits

Layout inspired by [Brittany Chiang](https://brittanychiang.com).
