import type { Metadata } from "next";
import Link from "next/link";
import ThemeScript from "@/components/ui/ThemeScript";
import { geist, vazirmatn } from "./fonts";
import "./globals.css";

// The 404 page for any address that doesn't exist. It skips the [lang]
// layout, so it brings its own styles, fonts and theme script, and since
// the visitor's language is unknown here, it speaks both.
export const metadata: Metadata = {
  title: "۴۰۴ | Page not found",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${geist.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-screen items-center justify-center px-6">
        <main className="max-w-md space-y-10 text-center">
          <p className="text-7xl font-bold text-accent">۴۰۴</p>

          <section className="space-y-3">
            <h1 className="text-xl font-semibold">این صفحه پیدا نشد</h1>
            <p className="text-muted">آدرسی که وارد کردید وجود ندارد.</p>
            <Link href="/fa" className="inline-block font-medium text-accent hover:underline">
              بازگشت به صفحه‌ی اصلی
            </Link>
          </section>

          <section lang="en" dir="ltr" className="space-y-3">
            <h2 className="text-xl font-semibold">Page not found</h2>
            <p className="text-muted">The address you entered doesn&apos;t exist.</p>
            <Link href="/en" className="inline-block font-medium text-accent hover:underline">
              Back to the home page
            </Link>
          </section>
        </main>
      </body>
    </html>
  );
}
