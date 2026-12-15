import type { Locale } from "@/lib/i18n";

// Contact links shown in the sidebar. Leave a value empty ("") to hide it.
export const profile = {
  github: "https://github.com/salarkarimibag-cmd",
  linkedin: "https://www.linkedin.com/in/salarkarimi",
  telegram: "https://t.me/salarkarimi021",
  email: "salarkarimi.bag@gmail.com",
  // A résumé PDF per language, as a path inside /public (e.g.
  // "/resume-fa.pdf"). Empty hides the download link for that language.
  resume: { fa: "/resume-fa.pdf", en: "/resume-en.pdf" } satisfies Record<Locale, string>,
};
