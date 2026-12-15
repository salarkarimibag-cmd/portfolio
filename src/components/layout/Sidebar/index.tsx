import Link from "next/link";
import SectionNav from "@/components/layout/SectionNav";
import SocialLinks from "@/components/layout/SocialLinks";
import CopyEmail from "@/components/ui/CopyEmail";
import ExternalLink from "@/components/ui/ExternalLink";
import { DownloadIcon } from "@/components/ui/Icons";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { profile } from "@/content/profile";
import type { Content } from "@/content/types";
import { otherLocale, type Locale } from "@/lib/i18n";

// The column with the name, the section links and the contact links. On
// large screens it stays in place (sticky) while the content beside it
// scrolls; on phones it is simply the top of the page.
export default function Sidebar({ locale, content }: { locale: Locale; content: Content }) {
  const { name, role, tagline, availability, nav, ui } = content;
  const other = otherLocale(locale);
  const resume = profile.resume[locale];

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          <Link href={`/${locale}`}>{name}</Link>
        </h1>
        {/* A <p>, not a heading: the h2s are the page's sections. */}
        <p className="mt-3 text-lg font-medium sm:text-xl">{role}</p>
        <p className="mt-4 max-w-sm text-muted">{tagline}</p>

        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-subtle px-3 py-1 text-sm font-medium">
          {/* A green dot with a ping ring; `motion-safe:` skips the animation
              for visitors who asked their system for less motion. */}
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-success-dot opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success-dot" />
          </span>
          {availability}
        </p>

        {profile.email && (
          <div className="mt-3">
            <CopyEmail
              email={profile.email}
              copyLabel={ui.copyEmail}
              copiedLabel={ui.emailCopied}
              failedLabel={ui.copyFailed}
            />
          </div>
        )}

        {resume && (
          // Opens the PDF in a new tab, where the browser shows it and
          // offers its own download button.
          <ExternalLink
            href={resume}
            newTabLabel={ui.newTab}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            <DownloadIcon className="h-4 w-4" />
            {ui.resume}
          </ExternalLink>
        )}

        <SectionNav
          label={nav.label}
          items={[
            { id: "about", label: nav.about },
            { id: "skills", label: nav.skills },
            { id: "projects", label: nav.projects },
          ]}
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <SocialLinks ui={ui} />
        <span aria-hidden="true" className="h-6 w-px bg-subtle" />
        {/* `lang`/`hrefLang` tell screen readers and search engines which
            language the label and the linked page are in. The `before:`
            layer widens the click/tap area to about 44px tall. */}
        <Link
          href={`/${other}`}
          lang={other}
          hrefLang={other}
          className="relative rounded-md border border-subtle px-3 py-1 text-sm before:absolute before:-inset-2 before:content-[''] font-medium text-muted transition-colors hover:border-accent hover:text-accent"
        >
          {ui.switchLanguage}
        </Link>
        <ThemeToggle label={ui.themeToggle} />
      </div>
    </header>
  );
}
