"use client";

import { useEffect, useRef } from "react";

// A soft glow that follows the mouse on large screens. It only updates two
// CSS variables, so React never re-renders while the pointer moves.
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // The glow is hidden below the `lg` breakpoint (1024px), so there it
    // doesn't listen to the pointer at all; resizing the window turns it
    // on or off.
    const largeScreen = window.matchMedia("(min-width: 1024px)");
    let frame = 0;
    let x = 0;
    let y = 0;

    // Pointer events can fire more often than the screen redraws. Only the
    // last position is kept, and it is drawn once per frame.
    const draw = () => {
      frame = 0;
      element.style.setProperty("--x", `${x}px`);
      element.style.setProperty("--y", `${y}px`);
      element.style.opacity = "1";
    };

    // Arrow functions (not hoisted `function`s), so TypeScript keeps
    // knowing `element` isn't null inside them.
    const handleMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const stop = () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const update = () => {
      if (largeScreen.matches) {
        window.addEventListener("pointermove", handleMove, { passive: true });
      } else {
        stop();
      }
    };

    update();
    largeScreen.addEventListener("change", update);
    return () => {
      largeScreen.removeEventListener("change", update);
      stop();
    };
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
