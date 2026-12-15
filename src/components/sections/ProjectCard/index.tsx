import Image from "next/image";
import ExternalLink from "@/components/ui/ExternalLink";
import { ArrowIcon } from "@/components/ui/Icons";
import type { Project } from "@/content/projects";
import type { Content, ProjectText } from "@/content/types";

type ProjectCardProps = {
  project: Project;
  text: ProjectText;
  ui: Content["ui"];
};

export default function ProjectCard({ project, text, ui }: ProjectCardProps) {
  // The title links to the first link (the live site, when there is one).
  const [primaryLink] = project.links;

  return (
    // `group/list` is on the parent <ol>: hovering one card dims the others
    // (to 70%, so their text stays fairly readable).
    <article className="group relative grid gap-4 pb-1 transition-opacity sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-70 lg:hover:opacity-100!">
      {/* The card's hover background, drawn a little outside the content.
          `group-focus-within` shows it to keyboard users too. */}
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition-colors lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-focus-within:bg-card" />

      {project.image && (
        <Image
          src={project.image.src}
          alt={text.imageAlt ?? text.title}
          width={project.image.width}
          height={project.image.height}
          // Tells the browser how wide the image is drawn, so it downloads
          // a small copy instead of the full screenshot.
          sizes="(min-width: 640px) 200px, 100vw"
          className="z-10 rounded-md border-2 border-subtle transition-colors group-hover:border-accent/40 sm:col-span-2 sm:translate-y-1"
        />
      )}

      <div className={`z-10 ${project.image ? "sm:col-span-6" : "sm:col-span-8"}`}>
        <h3 className="font-semibold leading-snug">
          <ExternalLink
            href={primaryLink.href}
            newTabLabel={ui.newTab}
            className="inline-flex items-baseline gap-1 transition-colors hover:text-accent focus-visible:text-accent"
          >
            {/* Stretches the title link over the whole card, so the card
                is clickable but screen readers still hear one link. */}
            <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
            {text.title}
            <ArrowIcon className="h-4 w-4 shrink-0 translate-y-0.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
          </ExternalLink>
        </h3>

        {(project.live || text.badges) && (
          <ul className="mt-2 flex flex-wrap gap-2 text-xs font-medium">
            {project.live && (
              <li className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-0.5 text-success">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                {ui.live}
              </li>
            )}
            {text.badges?.map((badge) => (
              <li key={badge} className="rounded-full border border-subtle px-2.5 py-0.5 text-muted">
                {badge}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-2 text-sm text-muted">{text.description}</p>

        <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-muted marker:text-accent">
          {text.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {/* All links, named, since on phones the card itself isn't a link.
            `relative z-20` lifts them above the stretched title link. */}
        <ul className="relative z-20 mt-3 flex flex-wrap gap-4 text-sm font-medium">
          {project.links.map((link) => (
            <li key={link.href}>
              <ExternalLink
                href={link.href}
                newTabLabel={ui.newTab}
                className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent"
              >
                {ui[link.kind]}
                <ArrowIcon className="h-3.5 w-3.5" />
              </ExternalLink>
            </li>
          ))}
        </ul>

        {/* Technology names stay in English in both languages, so dir="ltr"
            keeps their order and punctuation correct inside Persian text,
            and lang="en" lets screen readers pronounce them in English. */}
        <ul aria-label={ui.techStack} lang="en" dir="ltr" className="mt-4 flex flex-wrap gap-2 rtl:justify-end">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
