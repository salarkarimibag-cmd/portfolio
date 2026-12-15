# Salar Karimi — Portfolio

My personal portfolio site, in Persian (right-to-left) and English.

## Features

- **Two languages:** `/fa` and `/en`. `/` redirects to the language of the last page visited, or else to the browser's language (`src/proxy.ts`)
- **Static pages:** both languages are prerendered at build time
- **Light and dark themes** with no flash of the wrong theme on load, kept in step across tabs
- **Accessible:** skip link, keyboard focus styles, screen-reader labels, language marked on English text inside Persian pages, reduced-motion support
- **SEO:** per-language metadata, `hreflang` alternates, sitemap and robots.txt
- **Security headers** on every response (`next.config.ts`)

## Tech

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, deployed on Vercel.

## Editing the content

All text lives in `src/content/`:

- `fa.ts` / `en.ts`: the text for each language (TypeScript checks that both have every field)
- `projects.ts`: project links, tech stacks and screenshots
- `profile.ts`: contact links and the résumé files

The name, role and tagline also appear in `scripts/og-image.mjs` and `scripts/resume.mjs`. After changing them, update those scripts too and rerun them (see below).

## Running locally

Needs Node.js 20.9 or newer (`.nvmrc`).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Checks (the same ones CI runs on every push):

```bash
npm run lint
npm run typecheck
npm run build
```

## Settings

- `NEXT_PUBLIC_SITE_URL` (optional): the site's public address, used in metadata, the sitemap and robots.txt. Defaults to `https://salarkarimi.vercel.app` in production and `http://localhost:3000` in development. Set it once the site has its own domain.

## Link previews and résumés

The link-preview images (`public/og-*.png`) and the résumé PDFs (`public/resume-*.pdf`) are made by scripts that run a real browser through Playwright. Playwright is not a dependency of the site; install it only when you need it:

```bash
npx -y playwright@1.62.1 install chromium   # once
npm i --no-save playwright@1.62.1
node scripts/og-image.mjs
node scripts/resume.mjs
```

`scripts/resume.mjs` also makes copies with phone numbers in `resume-private/` when `scripts/resume.private.json` exists. Both are gitignored.

## Credits

Layout inspired by [Brittany Chiang](https://brittanychiang.com).

## License

The code is [MIT-licensed](LICENSE). The personal content is not: the text in `src/content/`, the résumés, the screenshots and preview images in `public/`, and the name and likeness of Salar Karimi. All rights reserved. The Vazirmatn font keeps its own license (SIL OFL).
