"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function CopyButton({
  text,
  iconOnly = false,
}: {
  text: string;
  iconOnly?: boolean;
}) {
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
      className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full text-muted hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] transition-colors relative group/copy"
      aria-label={copied ? "Email address copied" : "Copy email address"}
    >
      {!iconOnly && <span className="mr-1">Email</span>}
      <i
        className={`bx ${copied ? "bx-check text-green-600 dark:text-green-400" : "bx-copy"} text-base`}
        aria-hidden="true"
      ></i>
      <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 bg-black text-white dark:bg-white dark:text-black text-[10px] font-medium rounded opacity-0 group-hover/copy:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {copied ? "Copied!" : "Copy email"}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black dark:border-t-white"></span>
      </span>
    </button>
  );
}
