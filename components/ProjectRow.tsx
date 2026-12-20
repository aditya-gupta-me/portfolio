import Link from "next/link";
import type { ProjectEntry } from "@/data/projects";

const STATUS_LABEL: Record<ProjectEntry["status"], string> = {
  live: "Live",
  "in-progress": "In Progress",
  archived: "Archived",
};

const STATUS_DOT: Record<ProjectEntry["status"], string> = {
  live: "bg-green-500",
  "in-progress": "bg-amber-400",
  archived: "bg-black/30 dark:bg-white/30",
};

export default function ProjectRow({
  project,
  headingLevel = 3,
  source,
}: {
  project: ProjectEntry;
  headingLevel?: 2 | 3;
  source: "home_featured" | "projects_list";
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block py-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] transition-colors"
      data-umami-event="project_viewed"
      data-umami-event-slug={project.slug}
      data-umami-event-status={project.status}
      data-umami-event-source={source}
    >
      <div className="flex flex-wrap justify-between items-baseline gap-x-4 gap-y-1 mb-1">
        <Heading className="text-[15px] font-semibold text-black dark:text-white leading-snug group-hover:underline underline-offset-4 decoration-black/30 dark:decoration-white/30">
          {project.title}
        </Heading>
        <span className="flex items-center gap-1.5 text-meta text-muted whitespace-nowrap flex-shrink-0">
          <span
            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${STATUS_DOT[project.status]}`}
            aria-hidden="true"
          />
          {project.year} · {STATUS_LABEL[project.status]}
        </span>
      </div>

      <p className="text-sm text-body leading-relaxed max-w-[68ch] text-pretty mb-2">
        {project.description}
      </p>

      {project.tech.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-meta text-muted">
          {project.tech.map((item, i) => (
            <span key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
              {item}
              {i < project.tech.length - 1 && (
                <span aria-hidden="true">·</span>
              )}
            </span>
          ))}
        </p>
      )}
    </Link>
  );
}
