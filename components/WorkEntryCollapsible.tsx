"use client";

import { useState, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

interface WorkEntryCollapsibleProps {
  detailsId: string;
  company: string;
  analyticsLocation: "home" | "work_page";
  defaultExpanded?: boolean;
  headerLeft: ReactNode;
  headerRight: ReactNode;
  summary?: ReactNode;
  children: ReactNode;
}

export default function WorkEntryCollapsible({
  detailsId,
  company,
  analyticsLocation,
  defaultExpanded = false,
  headerLeft,
  headerRight,
  summary,
  children,
}: WorkEntryCollapsibleProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const handleToggle = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    trackEvent(newState ? "work_entry_expanded" : "work_entry_collapsed", {
      company,
      location: analyticsLocation,
    });
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-y-1.5 sm:gap-x-6 items-start">
        <div className="min-w-0 flex items-start justify-between gap-2 sm:justify-start">
          <div className="min-w-0">{headerLeft}</div>
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={isExpanded}
            aria-controls={detailsId}
            aria-label={`${isExpanded ? "Collapse" : "Expand"} details for ${company}`}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -my-2 -mr-2 sm:mr-0 rounded-md text-muted hover:text-black dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] transition-colors flex-shrink-0"
          >
            <i
              className={`bx bx-chevron-right text-xl transition-transform duration-200 ${
                isExpanded ? "rotate-90" : "rotate-0"
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
        <div className="sm:text-right">{headerRight}</div>
      </div>

      {summary}

      <div
        id={detailsId}
        aria-hidden={!isExpanded}
        className={`grid transition-all duration-300 ease-in-out ${
          isExpanded
            ? "grid-rows-[1fr] opacity-100 mt-4 visible"
            : "grid-rows-[0fr] opacity-0 mt-0 invisible"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </>
  );
}
