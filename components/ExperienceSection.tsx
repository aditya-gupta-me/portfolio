import { featuredWork } from "@/data/work";
import WorkEntryCard from "./WorkEntryCard";
import SectionHeading from "@/components/SectionHeading";

export default function ExperienceSection() {
  if (featuredWork.length === 0) return null;

  return (
    <section className="mt-12" aria-labelledby="experience-heading">
      <SectionHeading
        id="experience-heading"
        title="Experience"
        href="/work"
        linkLabel="View full work history →"
        trackingEvent="cta_clicked"
        trackingData={{
          cta_id: "view_work_history",
          source_page: "home",
        }}
      />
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
    </section>
  );
}
