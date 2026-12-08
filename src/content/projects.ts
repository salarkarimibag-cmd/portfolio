import type { Locale } from "@/lib/i18n";

// The parts of each project that are the same in every language: links,
// technologies and the screenshot. The translated text lives in fa.ts / en.ts,
// keyed by the same id.

// Every project id. fa.ts and en.ts must have text for each one.
export const projectIds = ["sk-supplement", "novashop"] as const;

export type ProjectId = (typeof projectIds)[number];

export type ProjectLink = {
  // Which label to show: a key of `ui` in the content files.
  kind: "liveSite" | "liveDemo" | "sourceCode" | "frontend" | "backend";
  href: string;
};

export type Project = {
  id: ProjectId;
  tech: string[];
  links: ProjectLink[];
  // A real site people can use today: shows a "Live" badge.
  live?: boolean;
  image?: { src: string; width: number; height: number };
};

// The order here is the order on the page.
export const projects: Project[] = [
  {
    id: "sk-supplement",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "Zod", "Vitest", "Vercel"],
    links: [
      { kind: "liveSite", href: "https://sksupplement.shop" },
      { kind: "sourceCode", href: "https://github.com/salarkarimibag-cmd/sk-supplement" },
    ],
    live: true,
    image: { src: "/projects/sk-supplement.jpg", width: 1280, height: 800 },
  },
  {
    id: "novashop",
    tech: ["Next.js 16", "React 19", "Tailwind CSS", "Zustand", "Formik", "Yup", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    links: [
      { kind: "liveDemo", href: "https://novashop-chi.vercel.app" },
      { kind: "frontend", href: "https://github.com/salarkarimibag-cmd/novashop" },
      { kind: "backend", href: "https://github.com/salarkarimibag-cmd/novashop-backend" },
    ],
    image: { src: "/projects/novashop.jpg", width: 1280, height: 800 },
  },
];

// Smaller practice projects, listed briefly under the main ones. Only
// projects with a working live demo belong here: the list is proof of the
// "dozens of practice projects" in the About text.
export const practiceProjectIds = ["modern-food-store", "image-gallery"] as const;

export type PracticeProjectId = (typeof practiceProjectIds)[number];

export type PracticeProject = {
  id: PracticeProjectId;
  demo: string;
  source: string;
  tech: string[];
};

export const practiceProjects: PracticeProject[] = [
  {
    id: "modern-food-store",
    demo: "https://salarkarimibag-cmd.github.io/modern-food-store/",
    source: "https://github.com/salarkarimibag-cmd/modern-food-store",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "image-gallery",
    demo: "https://salarkarimibag-cmd.github.io/Image-Gallery-Swiper/",
    source: "https://github.com/salarkarimibag-cmd/Image-Gallery-Swiper",
    tech: ["React", "Swiper", "Tailwind CSS"],
  },
];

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
