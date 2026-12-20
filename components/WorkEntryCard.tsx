import {
  formatRole,
  formatWorkplace,
  formatYearMonth,
  type WorkEntry,
} from "@/data/work";
import StatusBadge from "./StatusBadge";
import TechChip from "./TechChip";

export interface WorkEntryCardProps {
  entry: WorkEntry;
  headingLevel: 2 | 3;
}

function isCurrentRole(endDate: WorkEntry["endDate"]): boolean {
  if (endDate === "Present") return true;
  const [year, month] = endDate.split("-").map(Number);
  if (!year || !month) return false;
  const end = new Date(year, month, 0, 23, 59, 59, 999);
  return end >= new Date();
}

export default function WorkEntryCard({
  entry,
  headingLevel,
}: WorkEntryCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const isCurrent = isCurrentRole(entry.endDate);

  const hasDetails =
    entry.accomplishments.length > 0 || entry.technologies.length > 0;

  return (
    <article id={entry.id} className="w-full py-6">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-y-1.5 sm:gap-x-6 items-start">
        <div className="min-w-0 flex flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Heading className="text-[15px] font-semibold text-black dark:text-white leading-snug">
              {entry.companyUrl ? (
                <a
                  href={entry.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4 decoration-black/30 dark:decoration-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm"
                  data-umami-event="work_company_clicked"
                  data-umami-event-company={entry.company}
                >
                  <span>{entry.company}</span>
                  <span className="text-sm text-muted" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                entry.company
              )}
            </Heading>
            {isCurrent && <StatusBadge />}
          </div>
          <p className="text-sm font-medium text-black/75 dark:text-white/75">
            {formatRole(entry)}
          </p>
          {entry.scope && (
            <p className="text-sm text-muted">{entry.scope}</p>
          )}
        </div>

        <div className="flex flex-col gap-0.5 text-sm text-muted sm:text-right">
          <p className="tabular-nums whitespace-nowrap">
            <time dateTime={entry.startDate}>
              {formatYearMonth(entry.startDate)}
            </time>
            {" – "}
            {entry.endDate === "Present" ? (
              "Present"
            ) : (
              <time dateTime={entry.endDate}>
                {formatYearMonth(entry.endDate)}
              </time>
            )}
          </p>
          <p>{formatWorkplace(entry)}</p>
        </div>
      </div>

      {entry.summary && (
        <p className="mt-3 text-sm text-black/80 dark:text-white/80 leading-relaxed max-w-[68ch] text-pretty">
          {entry.summary}
        </p>
      )}

      {hasDetails && (
        <div className="mt-4 flex flex-col gap-4">
          {entry.accomplishments.length > 0 && (
            <ul
              aria-label={`Accomplishments at ${entry.company}`}
              className="list-disc pl-5 space-y-2 text-sm text-black/75 dark:text-white/75 leading-relaxed max-w-[68ch]"
            >
              {entry.accomplishments.map((accomplishment, index) => (
                <li key={index} className="text-pretty">
                  {accomplishment}
                </li>
              ))}
            </ul>
          )}

          {entry.technologies.length > 0 && (
            <ul
              aria-label={`Technologies used at ${entry.company}`}
              className="flex flex-wrap gap-1.5 list-none p-0 m-0"
            >
              {entry.technologies.map((tech) => (
                <li key={tech.name}>
                  <TechChip technology={tech} />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}
