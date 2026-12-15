// Builds the link-preview images (public/og-fa.png, public/og-en.png) that
// Telegram, LinkedIn, X and others show next to a shared link.
//
// Rendered in a real browser rather than with next/og, because next/og does
// not join Persian letters. Rerun after changing the name, role or tagline:
//
//   npx -y playwright@1.62.1 install chromium   (once)
//   npm i --no-save playwright@1.62.1 && node scripts/og-image.mjs
//
// The text here mirrors src/content/fa.ts and en.ts.

import { readFileSync } from "node:fs";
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
// Inlined: a page made with setContent may not load file:// URLs.
const vazirmatn =
  "data:font/woff2;base64," +
  readFileSync(path.join(root, "src/app/fonts/Vazirmatn-Variable.woff2")).toString("base64");

const pages = {
  fa: {
    dir: "rtl",
    name: "سالار کریمی",
    role: "توسعه‌دهنده‌ی فرانت‌اند (مید‌لول)",
    tagline: "وب‌سایت‌های سریع، دسترس‌پذیر و کاربرپسند می‌سازم: از طراحی رابط کاربری تا اتصال به API و پرداخت آنلاین.",
  },
  en: {
    dir: "ltr",
    name: "Salar Karimi",
    role: "Mid-Level Front-End Developer",
    tagline: "I build fast, accessible and friendly web interfaces, connected to APIs and online payments.",
  },
};

const tech = ["Next.js", "React", "TypeScript", "Tailwind CSS"];

function html({ dir, name, role, tagline }, lang) {
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600;700&display=block" rel="stylesheet">
<style>
  @font-face { font-family: Vazirmatn; src: url("${vazirmatn}") format("woff2"); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    font-family: ${lang === "fa" ? "Vazirmatn" : "Geist"}, sans-serif;
    background: #0c0a09; color: #e7e5e4;
    padding: 72px 80px;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative;
  }
  /* The site's orange spotlight, in the corner where the text starts. */
  body::before {
    content: ""; position: absolute; inset: 0;
    background: radial-gradient(700px circle at ${dir === "rtl" ? "100%" : "0%"} 0%, rgb(251 146 60 / 0.18), transparent 70%);
  }
  body > * { position: relative; }
  .bar { width: 72px; height: 6px; border-radius: 3px; background: #fb923c; }
  h1 { font-size: ${lang === "fa" ? 92 : 96}px; font-weight: 800; letter-spacing: ${lang === "fa" ? 0 : "-0.03em"}; line-height: 1.15; margin-top: 36px; }
  .role { font-size: 40px; font-weight: 600; color: #fb923c; margin-top: 12px; }
  .tagline { font-size: 28px; color: #a8a29e; margin-top: 28px; max-width: 900px; line-height: 1.6; }
  .footer { display: flex; justify-content: space-between; align-items: center; }
  .tech { display: flex; gap: 12px; direction: ltr; font-family: Geist, sans-serif; }
  .tech span { font-size: 22px; padding: 8px 18px; border-radius: 999px; background: rgb(251 146 60 / 0.12); color: #fdba74; }
  .url { font-family: Geist, sans-serif; font-size: 26px; color: #a8a29e; direction: ltr; }
</style>
</head>
<body>
  <div>
    <div class="bar"></div>
    <h1>${name}</h1>
    <div class="role">${role}</div>
    <p class="tagline">${tagline}</p>
  </div>
  <div class="footer">
    <div class="tech">${tech.map((t) => `<span>${t}</span>`).join("")}</div>
    <div class="url">salarkarimi.vercel.app</div>
  </div>
</body>
</html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, text] of Object.entries(pages)) {
  await page.setContent(html(text, lang), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const out = path.join(root, "public", `og-${lang}.png`);
  await page.screenshot({ path: out });
  console.log("wrote", path.relative(root, out));
}
await browser.close();
