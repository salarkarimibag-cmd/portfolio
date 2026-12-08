import type { ReactNode } from "react";
import { GitHubIcon, LinkedInIcon, MailIcon, TelegramIcon } from "@/components/ui/Icons";
import { profile } from "@/content/projects";
import type { Content } from "@/content/types";

type SocialLink = { label: string; href: string; icon: ReactNode };

export default function SocialLinks({ ui }: { ui: Content["ui"] }) {
  const iconClass = "h-6 w-6";
  const links: SocialLink[] = [
    { label: "GitHub", href: profile.github, icon: <GitHubIcon className={iconClass} /> },
    { label: "LinkedIn", href: profile.linkedin, icon: <LinkedInIcon className={iconClass} /> },
    { label: "Telegram", href: profile.telegram, icon: <TelegramIcon className={iconClass} /> },
    { label: ui.email, href: profile.email && `mailto:${profile.email}`, icon: <MailIcon className={iconClass} /> },
  ];

  return (
    <ul aria-label={ui.socialLabel} className="flex items-center gap-5">
      {/* Links without an address in `profile` are left out. */}
      {links
        .filter((link) => link.href)
        .map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              // External profiles open in a new tab; `noreferrer` keeps that
              // tab from reaching back into this page.
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={link.label}
              title={link.label}
              className="block text-muted transition-colors hover:text-foreground"
            >
              {link.icon}
            </a>
          </li>
        ))}
    </ul>
  );
}
