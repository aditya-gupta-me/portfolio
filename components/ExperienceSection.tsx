import { featuredWork } from "@/data/work";
import WorkEntryCard from "./WorkEntryCard";
import { TrackedLink } from "./TrackedLink";

export default function ExperienceSection() {
  if (featuredWork.length === 0) return null;

  return (
    <section className="mt-12" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="text-lg font-semibold mb-2">
        Experience
      </h2>
      <div className="flex flex-col">
        {featuredWork.map((entry, index) => (
          <div key={entry.id}>
            <WorkEntryCard entry={entry} headingLevel={3} />
            {index < featuredWork.length - 1 && (
              <hr className="border-black/10 dark:border-white/10" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <TrackedLink
          href="/work"
          eventName="cta_clicked"
          eventData={{
            cta_id: "view_work_history",
            source_page: "home",
          }}
          className="inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-full border border-black/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] transition-colors"
        >
          View full work history →
        </TrackedLink>
      </div>
    </section>
  );
}
