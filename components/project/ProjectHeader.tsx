import type { ProjectEntry } from '@/data/projects';

const isPackageUrl = (url: string) =>
  ['pypi.org', 'npmjs.com', 'crates.io', 'pkg.go.dev'].some((d) => url.includes(d));

function StatusBadge({ status }: { status: ProjectEntry['status'] }) {
  const statusConfig = {
    live: {
      dot: 'bg-green-500 animate-pulse',
      text: 'text-green-700 dark:text-green-400',
      border: 'border-green-500/25',
      bg: 'bg-green-500/5',
      label: 'Live',
    },
    'in-progress': {
      dot: 'bg-amber-400',
      text: 'text-amber-700 dark:text-amber-400',
      border: 'border-amber-400/25',
      bg: 'bg-amber-400/5',
      label: 'In Progress',
    },
    archived: {
      dot: 'bg-black/30 dark:bg-white/30',
      text: 'text-muted',
      border: 'border-black/10 dark:border-white/10',
      bg: 'bg-black/[0.02] dark:bg-white/[0.02]',
      label: 'Archived',
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs w-fit ${config.border} ${config.bg} ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  );
}

export function ProjectHeader({ project }: { project: ProjectEntry }) {
  const metaParts = [project.year, project.team, project.role].filter(Boolean);
  const hasLiveLink = Boolean(project.liveUrl && project.liveUrl !== project.repoUrl);
  const hasLinks = hasLiveLink || Boolean(project.repoUrl);

  return (
    <header className="space-y-3 animate-fade-up" style={{ animationDelay: '80ms' }}>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight">{project.title}</h1>
        <StatusBadge status={project.status} />
      </div>

      <p className="text-base leading-normal text-body max-w-[68ch] text-pretty">
        {project.description}
      </p>

      {metaParts.length > 0 && (
        <p className="text-meta text-muted">
          {metaParts.join(' · ')}
        </p>
      )}

      {hasLinks && (
        <div className="flex flex-wrap gap-2.5 pt-1">
          {hasLiveLink && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 h-9 px-3.5 text-xs font-medium rounded-full bg-black text-white dark:bg-white dark:text-black hover:bg-black/85 dark:hover:bg-white/85 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a]"
              data-umami-event="project_cta_clicked"
              data-umami-event-slug={project.slug}
              data-umami-event-cta_type={isPackageUrl(project.liveUrl) ? 'view_package' : 'view_live'}
              data-umami-event-status={project.status}
            >
              {isPackageUrl(project.liveUrl) ? 'View package ↗' : 'View live ↗'}
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 h-9 px-3.5 text-xs font-medium rounded-full border border-black/15 dark:border-white/15 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a]"
              data-umami-event="project_cta_clicked"
              data-umami-event-slug={project.slug}
              data-umami-event-cta_type="github"
              data-umami-event-status={project.status}
            >
              GitHub ↗
            </a>
          )}
        </div>
      )}
    </header>
  );
}
