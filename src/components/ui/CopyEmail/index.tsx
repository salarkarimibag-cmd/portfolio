"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";

type CopyEmailProps = {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
};

type Status = "idle" | "copied" | "failed";

// Shows the email address; a click copies it to the clipboard. Unlike a
// plain `mailto:` link, this also works for visitors with no email app.
export default function CopyEmail({ email, copyLabel, copiedLabel, failedLabel }: CopyEmailProps) {
  const [status, setStatus] = useState<Status>("idle");
  const addressRef = useRef<HTMLSpanElement>(null);

  // "Copied" goes away after two seconds. The cleanup cancels the timer if
  // the button is clicked again or leaves the page. The failure message
  // stays, since the visitor still has to copy the address themselves.
  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleClick() {
    try {
      // The Clipboard API only works on HTTPS (and localhost) and can be
      // refused by the browser, so it may throw.
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // Select the address, so Ctrl+C (or the phone's Copy button) is one
      // step away, and say so below.
      const address = addressRef.current;
      const selection = window.getSelection();
      if (address && selection) {
        const range = document.createRange();
        range.selectNodeContents(address);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <button
        type="button"
        onClick={handleClick}
        title={copyLabel}
        // Technical text, so it always reads left to right, even in Persian.
        dir="ltr"
        className="group inline-flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <span ref={addressRef} lang="en" className="font-medium">
          {email}
        </span>
        {status === "copied" ? (
          <CheckIcon className="h-4 w-4 text-success" />
        ) : (
          <CopyIcon className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" />
        )}
        <span className="sr-only">{copyLabel}</span>
      </button>

      {/* Outside the button, so the button's name stays the same. role="status"
          (a polite live region): screen readers announce the message when it
          appears. It is always in the page, so the first message is heard. */}
      <span role="status" className={`text-xs ${status === "failed" ? "text-muted" : "text-success"}`}>
        {status === "copied" ? copiedLabel : status === "failed" ? failedLabel : ""}
      </span>
    </div>
  );
}
