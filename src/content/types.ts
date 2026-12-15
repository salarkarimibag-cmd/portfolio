import type { PracticeProjectId, ProjectId } from "./projects";

// Everything on the page that changes with the language. Both `fa.ts` and
// `en.ts` must match this shape, so TypeScript reports a missing translation
// at build time instead of a blank spot on the live site.
export type Content = {
  meta: {
    title: string;
    description: string;
  };
  name: string;
  role: string;
  tagline: string;
  // The "open to work" line under the tagline.
  availability: string;
  nav: {
    label: string;
    about: string;
    skills: string;
    projects: string;
  };
  ui: {
    skipToContent: string;
    themeToggle: string;
    switchLanguage: string;
    socialLabel: string;
    email: string;
    liveSite: string;
    liveDemo: string;
    sourceCode: string;
    frontend: string;
    backend: string;
    techStack: string;
    copyEmail: string;
    emailCopied: string;
    // Shown when the browser refuses to copy; the address is selected instead.
    copyFailed: string;
    // Read by screen readers after links that open a new tab.
    newTab: string;
    live: string;
    resume: string;
    footer: string;
    // Followed by a link to Brittany Chiang's site.
    creditPrefix: string;
  };
  // One string per paragraph.
  about: string[];
  skills: { title: string; items: string[] }[];
  projects: Record<ProjectId, ProjectText>;
  practice: {
    title: string;
    // The link to every repository on GitHub, under the list.
    allOnGithub: string;
    items: Record<PracticeProjectId, { title: string; description: string }>;
  };
};

export type ProjectText = {
  title: string;
  description: string;
  highlights: string[];
  // Short facts shown as badges beside the title, e.g. "400+ tests".
  badges?: string[];
  imageAlt?: string;
};
