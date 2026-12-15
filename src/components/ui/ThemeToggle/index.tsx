"use client";

import { useEffect, useSyncExternalStore } from "react";

// The theme lives in one place: the `dark` class on <html>, set by the
// theme script before the first paint. React reads it from there instead of
// keeping its own copy, and a MutationObserver reports every change.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function getIsDark() {
  return document.documentElement.classList.contains("dark");
}

// The server can't know the theme. React uses this while hydrating, then
// re-renders at once with the real value from getIsDark.
function getServerIsDark() {
  return false;
}

function readStoredTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null; // Storage blocked: same as no choice saved.
  }
}

// The same switch as SK Supplement's, with the label passed in so it can be
// translated.
export default function ThemeToggle({ label }: { label: string }) {
  const isDark = useSyncExternalStore(subscribe, getIsDark, getServerIsDark);

  // Keeps the page in step with the outside world: a theme picked in another
  // tab (the `storage` event), and the system's light/dark setting while the
  // visitor hasn't picked one here.
  useEffect(() => {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
    function applyTheme() {
      const stored = readStoredTheme();
      const dark = stored ? stored === "dark" : systemDark.matches;
      document.documentElement.classList.toggle("dark", dark);
    }
    function handleStorage(event: StorageEvent) {
      if (event.key === "theme") applyTheme();
    }
    window.addEventListener("storage", handleStorage);
    systemDark.addEventListener("change", applyTheme);
    return () => {
      window.removeEventListener("storage", handleStorage);
      systemDark.removeEventListener("change", applyTheme);
    };
  }, []);

  function toggleTheme() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage unavailable: the theme still switches, it just isn't remembered.
    }
  }

  // The look comes from `dark:` variants, not from `isDark`: the script in
  // layout.tsx sets the class before the first paint, so the knob is drawn in
  // the right place from the start. `isDark` only drives aria-checked.
  return (
    // dir="ltr" keeps the knob's movement the same in both languages.
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      dir="ltr"
      onClick={toggleTheme}
      // Light mode: a `muted` track, so the switch and its white knob stand
      // out from the page (WCAG asks for 3:1; this is about 7:1). The
      // `before:` layer widens the click/tap area to 44px tall.
      className="relative h-7 w-12 shrink-0 cursor-pointer rounded-full bg-muted transition-colors duration-300 before:absolute before:-inset-2 before:content-[''] dark:bg-accent"
    >
      <span className="absolute top-0.5 left-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-stone-800 shadow-md transition-transform duration-300 dark:translate-x-5">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="absolute h-4 w-4 text-amber-600 transition-all duration-300 dark:scale-0 dark:-rotate-90 dark:opacity-0"
        >
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
          <path
            strokeLinecap="round"
            d="M12 2.5v2M12 19.5v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2.5 12h2M19.5 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="absolute h-4 w-4 scale-0 rotate-90 opacity-0 transition-all duration-300 dark:scale-100 dark:rotate-0 dark:opacity-100"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.5 14.2A8.5 8.5 0 019.8 3.5a8.5 8.5 0 1010.7 10.7z"
          />
        </svg>
      </span>
    </button>
  );
}
