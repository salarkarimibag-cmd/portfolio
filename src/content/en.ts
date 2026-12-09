import type { Content } from "./types";

const en: Content = {
  meta: {
    title: "Salar Karimi | Front-End Developer",
    description:
      "Portfolio of Salar Karimi, a mid-level front-end developer working with Next.js, React, TypeScript and Tailwind CSS.",
  },
  name: "Salar Karimi",
  role: "Mid-Level Front-End Developer",
  tagline: "I build fast, accessible and friendly web interfaces, connected to APIs and online payments.",
  availability: "Available for full-time work (Tehran or remote) and freelance projects",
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
    liveDemo: "Live demo",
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
    "I grew up in a small village, far from the tech world. I studied software engineering, first an associate degree in Kermanshah, then a B.Sc. in Sanandaj. University gave me the theory; the craft came later. I picked up an online HTML and CSS course and made myself one rule: everything I learn becomes something I build.",
    "Today my desktop is full of folders: dozens of practice projects, from to-do lists and login forms to my first online shops. Each folder is something I couldn't do the day before.",
    "Then it was time to build something real. First came NovaShop, a complete store with a Next.js front end and an Express and MongoDB back end. Then SK Supplement: in about two months, over 600 commits and 200 pull requests took it from an empty page to a live site with real payments, an admin panel and more than 400 automated tests.",
    "What I enjoy most is building a feature end to end, from the interface to the server and the database, with code that's tested and easy for the next person to read. Now I'm looking for a team where I can grow alongside more experienced developers, or a freelance project I can take from idea to launch.",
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
        "API hardened with helmet, rate limiting and input sanitizing",
      ],
      imageAlt: "The NovaShop store's home page",
    },
  },
  practice: {
    title: "Some practice projects",
    allOnGithub: "All projects on GitHub",
    items: {
      "modern-food-store": {
        title: "Modern Food Store",
        description: "A food shop with category filters, product pages, a cart, dark mode and animations.",
      },
      "image-gallery": {
        title: "Image Gallery Swiper",
        description: "A responsive image gallery with autoplay, thumbnail navigation and pagination.",
      },
    },
  },
};

export default en;
