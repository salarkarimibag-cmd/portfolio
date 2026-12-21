@AGENTS.md

# Portfolio: notes for Claude

Personal portfolio in Persian (`/fa`, right-to-left) and English (`/en`). Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, deployed on Vercel. See README.md for the full picture.

## Checks

Run these before saying a change is done (CI runs the same three):

```bash
npm run lint
npm run typecheck
npm run build
```

There is no test suite and no Prettier.

## Where things live

- `src/content/fa.ts` and `src/content/en.ts`: all page text. Both follow `src/content/types.ts`, so a field added to one must be added to the other.
- `src/content/projects.ts` and `src/content/profile.ts`: project links and contact links.
- `src/app/[lang]/`: the pages. `src/proxy.ts` sends `/` to a language.
- `src/lib/i18n.ts` and `src/lib/site.ts`: languages and the site URL.
- `scripts/og-image.mjs` and `scripts/resume.mjs` repeat the name, role and tagline. Update them when those change.

## Rules

- Every text change goes into both languages. Mark English text inside Persian pages with `lang="en" dir="ltr"`.
- Prefer logical CSS (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`) over `left`/`right`, so layouts work in both directions. Use physical sides only for things that must not flip.
- Keep the accessibility features working: skip link, focus styles, screen-reader labels, reduced motion.
- `resume-private/` and `scripts/resume.private.json` hold phone numbers. Never edit, commit or publish them. A hook in `.claude/settings.json` blocks edits to them.
- The text in `src/content/` and the résumés are personal content, not MIT-licensed (see LICENSE).
