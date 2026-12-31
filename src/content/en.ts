import type { Content } from "./types";

const en: Content = {
  meta: {
    title: "Salar Karimi | Front-End Developer",
    description:
      "Salar Karimi, front-end developer with React and Next.js. Built the SK Supplement store and a 3D watch, Anatomy of Time. Open to full-time and freelance work.",
  },
  name: "Salar Karimi",
  role: "Mid-Level Front-End Developer",
  tagline: "I build fast, accessible and friendly web interfaces, connected to APIs and online payments.",
  availability: "Available for full-time work (Tehran, Karaj or remote; open to relocation) and freelance projects",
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
    copyFailed: "Couldn't copy. The address is selected, so copy it yourself",
    newTab: "opens in a new tab",
    live: "Live",
    resume: "Download résumé",
    footer: "Designed and coded with Next.js and Tailwind CSS, hosted on Vercel.",
    creditPrefix: "Layout inspired by",
  },
  about: [
    "I grew up in a small village, far from the tech world, and studied software engineering: first an associate degree in Kermanshah, then a B.Sc. in Sanandaj. University gave me the theory; I learned the craft by building, with one rule: everything I learn has to become a real product.",
    "My first serious project was NovaShop, a complete online store with a Next.js front end and a separate Express and MongoDB API backed by more than 200 automated tests. Then I built SK Supplement: over 680 commits and 240 pull requests took it from an empty page to a live store with real payments, an admin panel and more than 500 automated tests. My latest project is Anatomy of Time, a 3D mechanical watch that opens layer by layer as you scroll.",
    "On the front end, I care about the details users feel: fast pages, clean right-to-left layouts, accessible forms, and prices that are always calculated on the server, never in the browser. I write code the next developer can read easily, and I cover the sensitive parts, like carts and orders, with automated tests.",
    "I'm looking for a mid-level front-end role where I can own features from design to release, or a freelance project I can take from idea to launch.",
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
        "500+ automated tests with Vitest, plus lint and test checks in GitHub Actions",
      ],
      badges: ["500+ tests", "240+ PRs"],
      imageAlt: "The SK Supplement store's home page",
    },
    "anatomy-of-time": {
      title: "Anatomy of Time",
      description:
        "A 3D mechanical watch that opens layer by layer as you scroll. An unofficial concept project, not affiliated with Fossil.",
      highlights: [
        "Five scenes tied to scroll, with turning gears and hands that show the local time",
        "Metal, leather and shadows drawn with custom GLSL shaders",
        "In Persian and English, with its own camera views for phones and support for reduced motion",
        "Based on a 3D model by Roberto Domínguez (CC BY 4.0)",
      ],
      badges: ["Concept project", "3D"],
      imageAlt: "A 3D watch with an open dial that shows its gears, on a dark red background",
    },
    novashop: {
      title: "NovaShop",
      description: "An online store with a Next.js frontend and a separate Express + MongoDB API.",
      highlights: [
        "Sign-up and login with JWT, passwords hashed with bcrypt",
        "Cart state with Zustand and validated forms with Formik and Yup",
        "API hardened with helmet, rate limiting and input sanitizing",
        "200+ automated API tests with Vitest, including simultaneous purchases, run in GitHub Actions",
      ],
      badges: ["200+ tests"],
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
