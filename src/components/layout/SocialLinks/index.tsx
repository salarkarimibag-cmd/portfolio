import type { ReactNode } from "react";
import { GitHubIcon, LinkedInIcon, MailIcon, TelegramIcon } from "@/components/ui/Icons";
import { profile } from "@/content/profile";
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
        .map((link) => {
          const isMail = link.href.startsWith("mailto:");
          return (
            <li key={link.label}>
              <a
                href={link.href}
                // External profiles open in a new tab; `noreferrer` keeps that
                // tab from reaching back into this page.
                target={isMail ? undefined : "_blank"}
                rel="noreferrer"
                // aria-label replaces the link's content for screen readers,
                // so the "opens in a new tab" note goes in here.
                aria-label={isMail ? link.label : `${link.label} (${ui.newTab})`}
                title={link.label}
                // `p-2 -m-2`: a 40px click/tap area around the 24px icon,
                // without changing the layout.
                className="-m-2 block p-2 text-muted transition-colors hover:text-foreground"
              >
                {link.icon}
              </a>
            </li>
          );
        })}
    </ul>
  );
}
