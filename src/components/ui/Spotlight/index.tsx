"use client";

import { useEffect, useRef } from "react";

// A soft glow that follows the mouse on large screens. It only updates two
// CSS variables, so React never re-renders while the pointer moves.
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // An arrow function (not a hoisted `function`), so TypeScript keeps
    // knowing `element` isn't null inside it.
    const handleMove = (event: PointerEvent) => {
      element.style.setProperty("--x", `${event.clientX}px`);
      element.style.setProperty("--y", `${event.clientY}px`);
      element.style.opacity = "1";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden opacity-0 transition-opacity duration-700 lg:block"
      style={{
        background: "radial-gradient(600px circle at var(--x) var(--y), var(--spotlight), transparent 80%)",
      }}
    />
  );
}
