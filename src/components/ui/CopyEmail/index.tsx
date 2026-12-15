"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";

type CopyEmailProps = {
  email: string;
  copyLabel: string;
  copiedLabel: string;
};

// Shows the email address; a click copies it to the clipboard. Unlike a
// plain `mailto:` link, this also works for visitors with no email app.
export default function CopyEmail({ email, copyLabel, copiedLabel }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  // Goes back to the normal state two seconds after a copy. The cleanup
  // cancels the timer if the button is clicked again or leaves the page.
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleClick() {
    try {
      // The Clipboard API only works on HTTPS (and localhost) and can be
      // refused by the browser, so it may throw.
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      title={copyLabel}
      // Technical text, so it always reads left to right, even in Persian.
      dir="ltr"
      className="group inline-flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
    >
      <span lang="en" className="font-medium">
        {email}
      </span>
      {copied ? (
        <CheckIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
      ) : (
        <CopyIcon className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" />
      )}
      {/* aria-live: screen readers announce "Copied" when it appears. */}
      <span aria-live="polite" className="text-xs text-green-700 dark:text-green-400">
        {copied ? copiedLabel : ""}
      </span>
      <span className="sr-only">{copyLabel}</span>
    </button>
  );
}
