"use client";

// Runs before the first paint, so a visitor who chose dark mode never sees
// a flash of the light theme. localStorage can throw (blocked site data),
// so a failed read falls back to the system setting.
const themeInitScript = `
  (function () {
    var stored = null;
    try {
      stored = localStorage.getItem("theme");
    } catch (error) {}
    var isDark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", isDark);
  })();
`;

// The server HTML carries a real script, which the browser runs before
// paint. If React ever creates this tag on the client (a re-render or
// navigation), it gets type="text/plain": React 19 logs "Encountered a script
// tag" for client-created scripts, and by then the theme is already set.
export default function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? undefined : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeInitScript }}
    />
  );
}
