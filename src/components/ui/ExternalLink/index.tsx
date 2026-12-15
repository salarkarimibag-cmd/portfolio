import type { ComponentProps } from "react";

type ExternalLinkProps = Omit<ComponentProps<"a">, "target" | "rel"> & {
  // Translated "opens in a new tab" (`ui.newTab`).
  newTabLabel: string;
};

// A link that opens in a new tab. `noreferrer` keeps that tab from reaching
// back into this page. Sighted visitors see the arrow icon next to the link;
// the hidden note tells screen-reader users the same thing.
export default function ExternalLink({ newTabLabel, children, ...props }: ExternalLinkProps) {
  return (
    <a {...props} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> ({newTabLabel})</span>
    </a>
  );
}
