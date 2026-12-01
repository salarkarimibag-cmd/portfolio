import type { ReactNode } from "react";

// A page section the sidebar links to (`#id`). On phones, where there is no
// sidebar, its heading sticks to the top while the section scrolls by; on
// large screens the heading is only kept for screen readers (`sr-only`).
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only">
        <h2 id={`${id}-heading`} className="text-sm font-bold tracking-wide">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
