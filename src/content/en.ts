import type { Content } from "./types";

const en: Content = {
  meta: {
    title: "Salar Karimi | Web Developer",
    description:
      "Portfolio of Salar Karimi, a full-stack web developer working with Next.js, React, TypeScript and MongoDB.",
  },
  name: "Salar Karimi",
  role: "Full-Stack Web Developer",
  tagline: "I build fast, secure and friendly websites, from the interface down to the server and online payments.",
  availability: "Available for full-time and freelance work",
  nav: {
    label: "Page sections",
    about: "About",
    skills: "Skills",
    projects: "Projects",
  },
  ui: {
    skipToContent: "Skip to content",
    themeToggle: "Dark mode",
    switchLanguage: "فارسی",
    socialLabel: "Contact links",
    email: "Email",
    liveSite: "Live site",
    sourceCode: "Source",
    frontend: "Frontend code",
    backend: "Backend code",
    techStack: "Tech stack",
    copyEmail: "Copy email address",
    emailCopied: "Copied",
    live: "Live",
    resume: "Download résumé",
    footer: "Designed and coded with Next.js and Tailwind CSS, hosted on Vercel.",
    creditPrefix: "Layout inspired by",
  },
  about: [
    "I grew up in a small village with no programming classes and no road to university. I started with an online HTML and CSS course, and from day one I built everything I learned with my own hands.",
    "A few years later my desktop is full of folders: dozens of practice projects, from to-do lists and login forms to my first shops, and step by step Sass, Tailwind, JavaScript, React, Redux, TypeScript and Next.js. Each folder is something I couldn't do the day before.",
    "Then it was time to build something real. First came NovaShop, a complete store with a Next.js frontend and an Express and MongoDB backend. Then SK Supplement: in about two months, over 600 commits and 200 pull requests took it from an empty page to a live site with real payments, an admin panel and more than 400 automated tests.",
    "This path taught me that you can learn without classes or a university, as long as you build something every day. Now I'm ready to bring that same persistence to a team or to freelance projects.",
  ],
  skills: [
    {
      title: "Frontend",
      items: ["HTML", "CSS", "Sass", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Redux", "Zustand", "SWR", "Formik"],
    },
    {
      title: "Backend",
      items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST API", "JWT", "Zod", "Yup"],
    },
    {
      title: "Tools",
      items: ["Git", "GitHub", "Vercel", "Vitest", "ESLint"],
    },
  ],
  projects: {
    "sk-supplement": {
      title: "SK Supplement",
      description:
        "An online sports-supplement store in Persian (right-to-left), with around 200 products from well-known brands.",
      highlights: [
        "ZarinPal gateway and card-to-card payments; the final price is always computed on the server",
        "Admin panel for products, orders, discount codes and combo packs",
        "400+ automated tests with Vitest, plus lint and test checks in GitHub Actions",
      ],
      badges: ["400+ tests", "200+ PRs"],
      imageAlt: "The SK Supplement store's home page",
    },
    novashop: {
      title: "NovaShop",
      description: "An online store with a Next.js frontend and a separate Express + MongoDB API.",
      highlights: [
        "Sign-up and login with JWT, passwords hashed with bcrypt",
        "Cart state with Zustand and validated forms with Formik and Yup",
        "API hardened with helmet and rate limiting, image uploads with multer",
      ],
      imageAlt: "The NovaShop store's home page",
    },
  },
};

export default en;
