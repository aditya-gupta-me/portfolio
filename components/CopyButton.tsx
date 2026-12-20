"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      trackEvent("email_copied", { location: "hero" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // copy failed silently
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? "Copied" : "Copy email address"}
      aria-label="Copy email address"
      className="inline-flex items-center justify-center gap-1 min-w-[40px] h-10 px-3 border-l border-black/15 dark:border-white/15 text-xs font-medium text-muted hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black dark:focus-visible:ring-white transition-colors"
    >
      <i
        className={`bx ${copied ? "bx-check text-green-700 dark:text-green-400" : "bx-copy"} text-base`}
        aria-hidden="true"
      ></i>
      {copied && (
        <span className="text-green-700 dark:text-green-400">Copied</span>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}
