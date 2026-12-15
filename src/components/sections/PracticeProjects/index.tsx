import ExternalLink from "@/components/ui/ExternalLink";
import { ArrowIcon } from "@/components/ui/Icons";
import { profile } from "@/content/profile";
import { practiceProjects } from "@/content/projects";
import type { Content } from "@/content/types";

type PracticeProjectsProps = {
  text: Content["practice"];
  ui: Content["ui"];
};

// A short list of smaller projects under the main project cards: one line
// of text each, no screenshot, so they don't compete with the main work.
export default function PracticeProjects({ text, ui }: PracticeProjectsProps) {
  return (
    <div className="mt-16">
      <h3 className="mb-6 font-semibold">{text.title}</h3>

      <ul className="space-y-6">
        {practiceProjects.map((project) => {
          const item = text.items[project.id];

          return (
            <li key={project.id}>
              <ExternalLink
                href={project.demo}
                newTabLabel={ui.newTab}
                className="inline-flex items-baseline gap-1 font-medium transition-colors hover:text-accent"
              >
                {item.title}
                <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
              </ExternalLink>
              <p className="mt-1 text-sm text-muted">{item.description}</p>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <ExternalLink
                  href={project.source}
                  newTabLabel={ui.newTab}
                  className="inline-flex items-center gap-1 font-medium transition-colors hover:text-accent"
                >
                  {ui.sourceCode}
                  <ArrowIcon className="h-3.5 w-3.5" />
                </ExternalLink>
                {/* Same as the main cards: tech names stay left-to-right.
                    The dots keep two-word names like "Tailwind CSS" apart. */}
                <p dir="ltr" className="text-xs text-muted">
                  <span className="sr-only">{ui.techStack}: </span>
                  {/* English names: read with an English voice. */}
                  <span lang="en">{project.tech.join(" · ")}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <ExternalLink
        href={`${profile.github}?tab=repositories`}
        newTabLabel={ui.newTab}
        className="mt-8 inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-accent"
      >
        {text.allOnGithub}
        <ArrowIcon className="h-3.5 w-3.5" />
      </ExternalLink>
    </div>
  );
}
