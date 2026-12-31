import { notFound } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import PracticeProjects from "@/components/sections/PracticeProjects";
import ProjectCard from "@/components/sections/ProjectCard";
import Section from "@/components/sections/Section";
import ExternalLink from "@/components/ui/ExternalLink";
import { getContent } from "@/content";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { hasLocale, otherLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const content = getContent(lang);
  const { nav, ui } = content;

  // Structured data (JSON-LD) for search engines: says this page is the
  // profile of one person, with their job and their profiles elsewhere.
  const pageUrl = `${SITE_URL}/${lang}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: pageUrl,
    inLanguage: lang,
    name: content.meta.title,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: content.name,
      // The name as the other language writes it, so a search for either
      // spelling leads to the same person.
      alternateName: getContent(otherLocale(lang)).name,
      jobTitle: content.role,
      description: content.meta.description,
      url: pageUrl,
      sameAs: [profile.github, profile.linkedin, profile.telegram].filter(Boolean),
      knowsAbout: content.skills.flatMap((group) => group.items),
    },
  };

  return (
    <>
      {/* `<` escaped, as the Next.js JSON-LD guide advises, so no text in
          the data can close the script tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Invisible until focused: keyboard users can jump past the sidebar. */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:inset-s-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
      >
        {ui.skipToContent}
      </a>

      {/* `relative z-10` keeps the content above the Spotlight glow. */}
      <div className="relative z-10 mx-auto min-h-screen max-w-7xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Sidebar locale={lang} content={content} />

          {/* The footer sits beside <main>, not inside it, so screen readers
              list it as the page's footer (contentinfo landmark). */}
          <div className="pt-24 lg:w-[52%] lg:py-24">
            {/* tabIndex={-1}: the skip link moves keyboard focus here in
                every browser; `outline-none` because <main> isn't a control. */}
            <main id="content" tabIndex={-1} className="outline-none">
              <Section id="about" title={nav.about}>
                <div className="space-y-4 text-muted">
                  {content.about.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Section>

              <Section id="skills" title={nav.skills}>
                <div className="space-y-8">
                  {content.skills.map((group) => (
                    <div key={group.title}>
                      <h3 className="mb-3 font-semibold">{group.title}</h3>
                      {/* Skill names are English in both languages. */}
                      <ul lang="en" dir="ltr" className="flex flex-wrap gap-2 rtl:justify-end">
                        {group.items.map((skill) => (
                          <li
                            key={skill}
                            // No hover effect: these are labels, not buttons.
                            className="rounded-md border border-subtle px-3 py-1 text-sm text-muted"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Section>

              <Section id="projects" title={nav.projects}>
                <ol className="group/list space-y-12">
                  {projects.map((project) => (
                    <li key={project.id}>
                      <ProjectCard
                        project={project}
                        text={content.projects[project.id]}
                        ui={ui}
                      />
                    </li>
                  ))}
                </ol>

                <PracticeProjects text={content.practice} ui={ui} />
              </Section>
            </main>

            <footer className="max-w-md space-y-1 pb-16 text-sm text-muted sm:pb-0">
              <p>{ui.footer}</p>
              <p>
                {ui.creditPrefix}{" "}
                <ExternalLink
                  href="https://brittanychiang.com"
                  newTabLabel={ui.newTab}
                  className="font-medium text-foreground transition-colors hover:text-accent"
                >
                  <span lang="en">Brittany Chiang</span>
                </ExternalLink>
              </p>
            </footer>
          </div>
        </div>
      </div>
    </>
  );
}
