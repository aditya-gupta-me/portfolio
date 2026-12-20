import { TrackedLink } from "@/components/TrackedLink";

interface SectionHeadingProps {
  id: string;
  title: string;
  href?: string;
  linkLabel?: string;
  trackingEvent?: string;
  trackingData?: Record<string, string | number | boolean>;
}

export default function SectionHeading({
  id,
  title,
  href,
  linkLabel,
  trackingEvent,
  trackingData,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-4">
      <h2 id={id} className="text-lg font-semibold text-black dark:text-white">
        {title}
      </h2>
      {href && linkLabel && trackingEvent ? (
        <TrackedLink
          href={href}
          eventName={trackingEvent}
          eventData={trackingData}
          className="text-meta text-muted hover:text-black dark:hover:text-white underline underline-offset-4 decoration-black/20 dark:decoration-white/20 hover:decoration-black/50 dark:hover:decoration-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm transition-colors whitespace-nowrap"
        >
          {linkLabel}
        </TrackedLink>
      ) : null}
    </div>
  );
}
