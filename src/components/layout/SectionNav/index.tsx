"use client";

import { useEffect, useState } from "react";

type NavItem = { id: string; label: string };

// The sidebar's table of contents. It highlights the section currently in
// the middle of the screen, using IntersectionObserver (the browser reports
// when a section enters that band, instead of us measuring on every scroll).
export default function SectionNav({ items, label }: { items: NavItem[]; label: string }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      // Only a thin band around the middle of the viewport counts.
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const item of items) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="mt-16 flex w-max flex-col gap-4">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                // "location": the current spot within this page.
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center gap-4 py-1"
              >
                <span
                  className={`h-px transition-all duration-300 group-hover:w-16 group-hover:bg-foreground ${
                    isActive ? "w-16 bg-accent" : "w-8 bg-muted"
                  }`}
                />
                <span
                  className={`text-sm font-semibold tracking-wide transition-colors group-hover:text-foreground ${
                    isActive ? "text-foreground" : "text-muted"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
