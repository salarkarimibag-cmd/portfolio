// Builds the résumé PDFs from the text below.
//
//   public/resume-fa.pdf, public/resume-en.pdf   no phone numbers (linked from the site)
//   resume-private/resume-*.pdf                  with phone numbers, for job applications
//
// The private copies are made only when scripts/resume.private.json exists:
// { "fa": ["0918 …"], "en": ["+98 …"] }. It and resume-private/ are gitignored.
//
//   npx -y playwright@1.62.1 install chromium   (once)
//   npm i --no-save playwright@1.62.1 && node scripts/resume.mjs

import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
// Playwright isn't a dependency of the site, so it may be missing: say how
// to install it instead of failing with ERR_MODULE_NOT_FOUND.
const { chromium } = await import("playwright").catch(() => {
  console.error(
    "Playwright is not installed. Run:\n" +
      "  npx -y playwright@1.62.1 install chromium   (once)\n" +
      "  npm i --no-save playwright@1.62.1",
  );
  process.exit(1);
});

const root = path.join(import.meta.dirname, "..");
const vazirmatn =
  "data:font/woff2;base64," +
  readFileSync(path.join(root, "src/app/fonts/Vazirmatn-Variable.woff2")).toString("base64");

const gh = "github.com/salarkarimibag-cmd";
const link = (text, href = `https://${text}`) => ({ text, href });

const resumes = {
  en: {
    dir: "ltr",
    name: "Salar Karimi",
    title: "Front-End Developer · Next.js · React · TypeScript",
    contact: [
      "Karaj, Iran",
      "Military service completed",
      link("salarkarimi.bag@gmail.com", "mailto:salarkarimi.bag@gmail.com"),
      link("salarkarimi.vercel.app"),
      link(gh),
      link("linkedin.com/in/salarkarimi"),
    ],
    h: {
      summary: "Summary",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
    },
    summary:
      "Front-end developer with a B.Sc. in Software Engineering, working with Next.js, React, TypeScript and Tailwind CSS. After military service and a break from coding, I came back to web development and built two complete online stores. The second, SK Supplement, is live with real payments, an admin panel and 500+ automated tests; I built it alone with a pull-request workflow and more than 240 merged PRs. My latest project is an interactive 3D watch. I'm looking for a front-end role, or freelance projects.",
    experience: [
      {
        title: "Front-End Developer — SK Supplement (self-employed)",
        date: "Sep 2026 – present",
        meta: ["Online supplement store", link("sksupplement.shop"), link(`${gh}/sk-supplement`)],
        tech: "Next.js 16, React 19, TypeScript, Tailwind CSS v4, MongoDB/Mongoose, Zod, Vitest, GitHub Actions, Vercel",
        bullets: [
          "Built a complete right-to-left (Persian) storefront with about 200 products, search, cart, checkout, customer accounts and dark mode, plus an admin panel for products, orders, discount codes and customers.",
          "Integrated the ZarinPal payment gateway, plus card-to-card payment that an admin verifies. The server prices every order from product IDs, so a client can never change a price or a total.",
          "On the server: an order lifecycle where each status change is applied exactly once, JWT sessions, rate-limited public forms, transactional email (Resend), a daily reconciliation job and email alerts for server errors.",
          "Wrote 500+ unit tests (Vitest). CI runs them with ESLint on every pull request. 680+ commits and 240+ merged PRs, each checked on a Vercel preview deployment before going live.",
        ],
      },
    ],
    projects: [
      {
        title: "Anatomy of Time — Interactive 3D watch (concept project)",
        date: "Dec 2026",
        meta: [link("anatomy-of-time-chi.vercel.app"), link(`${gh}/anatomy-of-time`)],
        tech: "Next.js 16, React 19, TypeScript, Three.js, React Three Fiber, GLSL, GSAP, Tailwind CSS",
        bullets: [
          "A mechanical watch that opens over five scroll-driven scenes, with metal and leather drawn by custom GLSL shaders. Bilingual, with its own camera views for phones and a resolution that adapts to slow devices.",
        ],
      },
      {
        title: "NovaShop — E-commerce storefront and REST API",
        date: "Jul – Aug, Dec 2026",
        meta: [link("novashop-chi.vercel.app"), link(`${gh}/novashop`), link(`${gh}/novashop-backend`)],
        tech: "Next.js, React 19, Tailwind CSS, Zustand, Formik + Yup · Node.js, Express, MongoDB/Mongoose, JWT, Vitest",
        bullets: [
          "Storefront with product filtering by brand and category, sorting, cart, wishlist, checkout, saved addresses and order history, plus admin pages for products, orders and users.",
          "Express API in layers (routes → controllers → repositories) with JWT authentication, admin-only routes, request validation, input sanitizing, rate limiting and central error handling.",
          "200+ automated API tests (Vitest), including simultaneous purchases of the last item in stock, run in GitHub Actions.",
        ],
      },
    ],
    skills: [
      ["Front end", "TypeScript, JavaScript (ES6+), React, Next.js (App Router, Server Components), HTML, CSS, Tailwind CSS, Sass, Three.js, React Three Fiber, GSAP, Zustand, Redux, Formik, Yup, Zod"],
      ["Back end", "Node.js, Express, MongoDB, Mongoose, REST APIs, JWT authentication, payment-gateway integration"],
      ["Testing & tools", "Vitest, ESLint, Git, GitHub (pull requests, Actions CI), Vercel"],
      ["Practices", "responsive and right-to-left layouts, accessibility and SEO (Lighthouse 100 for both on my portfolio)"],
    ],
    education: [
      ["B.Sc. in Software Engineering", "Yazdanpanah Institute of Higher Education, Sanandaj", "2014 – 2016"],
      ["Associate Degree in Computer Software", "Technical and Vocational College No. 1, Kermanshah", "2012 – 2014"],
    ],
    languages: "Persian (native) · English (intermediate) · Spanish (beginner)",
  },

  fa: {
    dir: "rtl",
    name: "سالار کریمی",
    title: "توسعه‌دهنده‌ی فرانت‌اند · Next.js · React · TypeScript",
    contact: [
      "کرج، البرز",
      "پایان خدمت",
      link("salarkarimi.bag@gmail.com", "mailto:salarkarimi.bag@gmail.com"),
      link("salarkarimi.vercel.app"),
      link(gh),
      link("linkedin.com/in/salarkarimi"),
    ],
    h: {
      summary: "خلاصه",
      experience: "سوابق کاری",
      projects: "پروژه‌ها",
      skills: "مهارت‌ها",
      education: "تحصیلات",
      languages: "زبان‌ها",
    },
    summary:
      "توسعه‌دهنده‌ی فرانت‌اند با مدرک کارشناسی مهندسی نرم‌افزار هستم و با Next.js، React، TypeScript و Tailwind CSS کار می‌کنم. بعد از سربازی و مدتی دوری از برنامه‌نویسی، دوباره به توسعه‌ی وب برگشتم و دو فروشگاه آنلاین کامل ساختم. دومی، SK Supplement، سایتی زنده با پرداخت واقعی، پنل مدیریت و بیش از ۵۰۰ تست خودکار است که آن را به‌تنهایی و با روال Pull Request ساختم، با بیش از ۲۴۰ PR ادغام‌شده. تازه‌ترین پروژه‌ام یک ساعت سه‌بعدی تعاملی است. به دنبال موقعیت فرانت‌اند یا پروژه‌های فریلنسری هستم.",
    experience: [
      {
        title: "توسعه‌دهنده‌ی فرانت‌اند — SK Supplement (خویش‌فرما)",
        date: "از شهریور ۱۴۰۵ تا امروز",
        meta: ["فروشگاه آنلاین مکمل‌های ورزشی", link("sksupplement.shop"), link(`${gh}/sk-supplement`)],
        tech: "Next.js 16, React 19, TypeScript, Tailwind CSS v4, MongoDB/Mongoose, Zod, Vitest, GitHub Actions, Vercel",
        bullets: [
          "یک فروشگاه کامل راست‌چین (فارسی) با حدود ۲۰۰ محصول ساختم، با جست‌وجو، سبد خرید، تسویه‌حساب، حساب مشتری و حالت تاریک، به‌همراه پنل مدیریت محصولات، سفارش‌ها، کدهای تخفیف و مشتری‌ها.",
          "درگاه پرداخت زرین‌پال و پرداخت کارت‌به‌کارت با تأیید مدیر را راه‌اندازی کردم. سرور قیمت هر سفارش را خودش از روی شناسه‌ی محصولات حساب می‌کند، پس کاربر هیچ‌وقت نمی‌تواند قیمت یا مبلغ کل را تغییر دهد.",
          "در سمت سرور: چرخه‌ی سفارشی که هر تغییر وضعیت در آن فقط یک بار انجام می‌شود، احراز هویت با JWT، محدودیت درخواست روی فرم‌های عمومی، ایمیل‌های خودکار (Resend)، بررسی روزانه‌ی خودکار سفارش‌ها و هشدار ایمیلی برای خطاهای سرور.",
          "بیش از ۵۰۰ تست واحد (Vitest) نوشتم که CI آن‌ها را همراه ESLint روی هر Pull Request اجرا می‌کند. پروژه بیش از ۶۸۰ کامیت و ۲۴۰ PR ادغام‌شده دارد و هر تغییر پیش از انتشار روی نسخه‌ی پیش‌نمایش Vercel بررسی شده است.",
        ],
      },
    ],
    projects: [
      {
        title: "کالبدشکافی زمان — ساعت سه‌بعدی تعاملی (پروژه‌ی مفهومی)",
        date: "دی ۱۴۰۵",
        meta: [link("anatomy-of-time-chi.vercel.app"), link(`${gh}/anatomy-of-time`)],
        tech: "Next.js 16, React 19, TypeScript, Three.js, React Three Fiber, GLSL, GSAP, Tailwind CSS",
        bullets: [
          "ساعتی مکانیکی که با اسکرول در پنج صحنه باز می‌شود، با جنس فلز و چرمی که با شیدرهای GLSL ساخته‌ام. دوزبانه، با نماهای جداگانه‌ی دوربین برای گوشی و وضوحی که با دستگاه‌های کند تنظیم می‌شود.",
        ],
      },
      {
        title: "NovaShop — فروشگاه آنلاین و API",
        date: "تیر تا شهریور، آذر و دی ۱۴۰۵",
        meta: [link("novashop-chi.vercel.app"), link(`${gh}/novashop`), link(`${gh}/novashop-backend`)],
        tech: "Next.js, React 19, Tailwind CSS, Zustand, Formik + Yup · Node.js, Express, MongoDB/Mongoose, JWT, Vitest",
        bullets: [
          "فروشگاهی با فیلتر محصولات بر اساس برند و دسته‌بندی، مرتب‌سازی، سبد خرید، علاقه‌مندی‌ها، تسویه‌حساب، آدرس‌های ذخیره‌شده و تاریخچه‌ی سفارش‌ها، به‌همراه صفحه‌های مدیریت محصولات، سفارش‌ها و کاربران.",
          "API با Express و ساختار لایه‌ای (routes → controllers → repositories): احراز هویت JWT با مسیرهای مخصوص مدیر، اعتبارسنجی درخواست‌ها، پاک‌سازی ورودی‌ها، محدودیت درخواست و مدیریت متمرکز خطا.",
          "بیش از ۲۰۰ تست خودکار برای API (Vitest)، از جمله خرید هم‌زمان آخرین موجودی، با اجرای خودکار در GitHub Actions.",
        ],
      },
    ],
    skills: [
      ["فرانت‌اند", "TypeScript, JavaScript (ES6+), React, Next.js (App Router, Server Components), HTML, CSS, Tailwind CSS, Sass, Three.js, React Three Fiber, GSAP, Zustand, Redux, Formik, Yup, Zod"],
      ["بک‌اند", "Node.js, Express, MongoDB, Mongoose, REST API, JWT"],
      ["تست و ابزارها", "Vitest, ESLint, Git, GitHub (Pull Requests, Actions CI), Vercel"],
      ["مهارت‌های تکمیلی", "طراحی واکنش‌گرا و راست‌چین، دسترس‌پذیری و سئو (هر دو امتیاز ۱۰۰ در Lighthouse پورتفولیو)، اتصال به درگاه پرداخت"],
    ],
    education: [
      ["کارشناسی مهندسی نرم‌افزار", "مؤسسه آموزش عالی یزدان‌پناه، سنندج", "۱۳۹۳ تا ۱۳۹۵"],
      ["کاردانی نرم‌افزار کامپیوتر", "آموزشکده فنی شماره ۱، کرمانشاه", "۱۳۹۱ تا ۱۳۹۳"],
    ],
    languages: "فارسی (زبان مادری) · انگلیسی (متوسط) · اسپانیایی (مبتدی)",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Latin text inside Persian lines stays left-to-right as one piece.
const ltr = (s) => `<bdi dir="ltr">${esc(s)}</bdi>`;
const item = (x) => (typeof x === "string" ? esc(x) : `<a href="${x.href}">${ltr(x.text)}</a>`);
const dots = (items) => items.map(item).join(" · ");

function entry({ title, date, meta, tech, bullets }) {
  return `<div class="entry">
    <div class="row"><strong>${esc(title)}</strong><span class="date">${esc(date)}</span></div>
    ${
      // Short link lists share one line with the tech list.
      meta.length === 1
        ? `<div class="meta">${dots(meta)} · ${ltr(tech)}</div>`
        : `<div class="meta">${dots(meta)}</div><div class="meta">${ltr(tech)}</div>`
    }
    <ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
  </div>`;
}

function html(r, lang, phones) {
  const fa = lang === "fa";
  const contact = [...r.contact.slice(0, 2), ...phones.map((p) => ltr(p)), ...r.contact.slice(2).map(item)];
  return `<!doctype html>
<html lang="${lang}" dir="${r.dir}">
<head>
<meta charset="utf-8">
<title>${esc(r.name)}</title>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=block" rel="stylesheet">
<style>
  @font-face { font-family: Vazirmatn; src: url("${vazirmatn}") format("woff2"); font-weight: 100 900; }
  @page { size: A4; margin: 11mm 14mm; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: ${fa ? "Vazirmatn" : "Geist"}, sans-serif; font-size: ${fa ? 9.2 : 9.6}pt; line-height: ${fa ? 1.48 : 1.42}; color: #1c1917; }
  bdi { font-family: Geist, sans-serif; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 24pt; font-weight: 700; line-height: 1.2; letter-spacing: ${fa ? 0 : "-0.02em"}; }
  .title { font-size: 12pt; font-weight: 500; color: #c2410c; margin-top: 2px; }
  .contact { font-size: 8.6pt; color: #57534e; margin-top: 4px; }
  h2 { font-size: 10.5pt; font-weight: 700; color: #c2410c; ${fa ? "" : "text-transform: uppercase; letter-spacing: 0.04em;"} border-bottom: 1px solid #e7e5e4; padding-bottom: 2px; margin: 9px 0 4px; }
  .entry + .entry { margin-top: 6px; }
  .row { display: flex; justify-content: space-between; gap: 12px; }
  .date { color: #57534e; font-size: 8.8pt; white-space: nowrap; }
  .meta { font-size: 8.6pt; color: #57534e; }
  /* Real list markers, not positioned ::before: Chrome writes positioned
     elements at the end of the PDF's text, so ATS parsers would read every
     bullet after the last section. */
  ul { list-style: "${fa ? "•" : "▸"}  "; padding-inline-start: 12px; margin-top: 1px; }
  li::marker { color: #c2410c; }
  .skills p { margin-top: 1px; }
  .skills b, .edu b { font-weight: 600; }
</style>
</head>
<body>
  <h1>${esc(r.name)}</h1>
  <div class="title">${fa ? r.title.replace(/[A-Za-z][\w.]*/g, (m) => ltr(m)) : esc(r.title)}</div>
  <div class="contact">${contact.join(" · ")}</div>

  <h2>${r.h.summary}</h2>
  <p>${esc(r.summary)}</p>

  <h2>${r.h.experience}</h2>
  ${r.experience.map(entry).join("")}

  <h2>${r.h.projects}</h2>
  ${r.projects.map(entry).join("")}

  <h2>${r.h.skills}</h2>
  <div class="skills">${r.skills.map(([k, v]) => `<p><b>${esc(k)}:</b> ${/[؀-ۿ]/.test(v) ? esc(v) : ltr(v)}</p>`).join("")}</div>

  <h2>${r.h.education}</h2>
  <div class="edu">${r.education.map(([d, s, y]) => `<div class="row"><span><b>${esc(d)}</b> — ${esc(s)}</span><span class="date">${esc(y)}</span></div>`).join("")}</div>

  <h2>${r.h.languages}</h2>
  <p>${esc(r.languages)}</p>
</body>
</html>`;
}

const privatePath = path.join(import.meta.dirname, "resume.private.json");
const privatePhones = existsSync(privatePath) ? JSON.parse(readFileSync(privatePath, "utf8")) : null;
if (!privatePhones) console.log("no scripts/resume.private.json: skipping the copies with phone numbers");

const browser = await chromium.launch();
const page = await browser.newPage();
async function render(lang, phones, out) {
  await page.setContent(html(resumes[lang], lang, phones), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, format: "A4", preferCSSPageSize: true, printBackground: true });
  console.log("wrote", path.relative(root, out));
}

for (const lang of Object.keys(resumes)) {
  await render(lang, [], path.join(root, "public", `resume-${lang}.pdf`));
  if (privatePhones) {
    mkdirSync(path.join(root, "resume-private"), { recursive: true });
    await render(lang, privatePhones[lang] ?? [], path.join(root, "resume-private", `resume-${lang}.pdf`));
  }
}
await browser.close();
