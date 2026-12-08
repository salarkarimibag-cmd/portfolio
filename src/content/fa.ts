import type { Content } from "./types";

const fa: Content = {
  meta: {
    title: "سالار کریمی | توسعه‌دهنده‌ی فرانت‌اند",
    description:
      "پورتفولیوی سالار کریمی، توسعه‌دهنده‌ی فرانت‌اند (مید‌لول) با Next.js، React، TypeScript و Tailwind CSS.",
  },
  name: "سالار کریمی",
  role: "توسعه‌دهنده‌ی فرانت‌اند (مید‌لول)",
  tagline: "وب‌سایت‌های سریع، امن و کاربرپسند می‌سازم: از طراحی رابط کاربری تا اتصال به API و پرداخت آنلاین.",
  availability: "آماده‌ی همکاری تمام‌وقت (تهران یا دورکاری) و پروژه‌های فریلنسری",
  nav: {
    label: "بخش‌های صفحه",
    about: "درباره من",
    skills: "مهارت‌ها",
    projects: "پروژه‌ها",
  },
  ui: {
    skipToContent: "رفتن به محتوای اصلی",
    themeToggle: "حالت شب",
    switchLanguage: "English",
    socialLabel: "راه‌های ارتباطی",
    email: "ایمیل",
    liveSite: "سایت",
    liveDemo: "دموی آنلاین",
    sourceCode: "کد",
    frontend: "کد فرانت‌اند",
    backend: "کد بک‌اند",
    techStack: "تکنولوژی‌ها",
    copyEmail: "کپی آدرس ایمیل",
    emailCopied: "کپی شد",
    live: "آنلاین",
    resume: "دانلود رزومه",
    footer: "طراحی و کدنویسی با Next.js و Tailwind CSS، میزبانی روی Vercel.",
    creditPrefix: "چیدمان با الهام از",
  },
  about: [
    "در یک روستای کوچک بزرگ شدم؛ جایی که نه کلاس برنامه‌نویسی بود و نه راهی به دانشگاه. با یک دوره‌ی آنلاین HTML و CSS شروع کردم و از همان روز اول، هر چیزی را که یاد می‌گرفتم به یک پروژه تبدیل می‌کردم.",
    "امروز دسکتاپم پر از پوشه است: ده‌ها پروژه‌ی تمرینی، از لیست کارها و فرم ورود تا اولین فروشگاه‌هایم. هر پوشه چیزی است که روز قبلش بلد نبودم.",
    "بعد نوبت ساختن چیزی واقعی شد. اول NovaShop را ساختم، فروشگاهی کامل با فرانت‌اند Next.js و بک‌اند Express و MongoDB. بعد SK Supplement را: در حدود دو ماه، با بیش از ۶۰۰ کامیت و ۲۰۰ Pull Request، از یک صفحه‌ی خالی به سایتی آنلاین با پرداخت واقعی، پنل مدیریت و بیش از ۴۰۰ تست خودکار رسید.",
    "بیشتر از همه دوست دارم یک قابلیت را از اول تا آخر بسازم، از رابط کاربری تا سرور و پایگاه داده، با کدی که تست دارد و نفر بعدی راحت می‌فهمدش. حالا دنبال تیمی هستم که کنار برنامه‌نویس‌های باتجربه‌تر در آن رشد کنم، یا پروژه‌ای فریلنسری که از ایده تا انتشار بسازمش.",
  ],
  skills: [
    {
      title: "فرانت‌اند",
      items: ["HTML", "CSS", "Sass", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Redux", "Zustand", "SWR", "Formik"],
    },
    {
      title: "بک‌اند",
      items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST API", "JWT", "Zod", "Yup"],
    },
    {
      title: "ابزارها",
      items: ["Git", "GitHub", "Vercel", "Vitest", "ESLint"],
    },
  ],
  projects: {
    "sk-supplement": {
      title: "SK Supplement",
      description:
        "فروشگاه آنلاین مکمل‌های ورزشی، کاملاً فارسی و راست‌چین، با حدود ۲۰۰ محصول از برندهای معتبر.",
      highlights: [
        "پرداخت با درگاه زرین‌پال و کارت‌به‌کارت؛ قیمت نهایی همیشه روی سرور حساب می‌شود",
        "پنل مدیریت برای محصولات، سفارش‌ها، کدهای تخفیف و پک‌های ترکیبی",
        "بیش از ۴۰۰ تست خودکار با Vitest و بررسی خودکار کد در GitHub Actions",
      ],
      badges: ["بیش از ۴۰۰ تست", "بیش از ۲۰۰ PR"],
      imageAlt: "صفحه‌ی اصلی فروشگاه SK Supplement",
    },
    novashop: {
      title: "NovaShop",
      description:
        "فروشگاه آنلاین با فرانت‌اند Next.js و یک API جداگانه با Express و MongoDB.",
      highlights: [
        "ثبت‌نام و ورود با JWT و رمزهای هش‌شده با bcrypt",
        "سبد خرید با Zustand و فرم‌های اعتبارسنجی‌شده با Formik و Yup",
        "امنیت API با helmet، محدودیت تعداد درخواست و پاک‌سازی ورودی‌ها",
      ],
      imageAlt: "صفحه‌ی اصلی فروشگاه NovaShop",
    },
  },
  practice: {
    title: "چند پروژه‌ی تمرینی",
    allOnGithub: "همه‌ی پروژه‌ها در گیت‌هاب",
    items: {
      "modern-food-store": {
        title: "Modern Food Store",
        description: "فروشگاه مواد غذایی با فیلتر دسته‌بندی، صفحه‌ی جزئیات محصول، سبد خرید، حالت تاریک و انیمیشن.",
      },
      "image-gallery": {
        title: "Image Gallery Swiper",
        description: "گالری تصاویر واکنش‌گرا با پخش خودکار، پیمایش با تصاویر کوچک و صفحه‌بندی.",
      },
    },
  },
};

export default fa;
