import Image from 'next/image';
import type { ProjectEntry } from '@/data/projects';

const HERO_DIMENSIONS: Record<string, { width: number; height: number }> = {
  codehat: { width: 1920, height: 1080 },
  heydoc: { width: 627, height: 1080 },
  nexttutor: { width: 2894, height: 1427 },
  prism: { width: 2936, height: 1662 },
  'sumnote-ai': { width: 1920, height: 1080 },
  'transform-crypt': { width: 1920, height: 1080 },
  'youtube-trends': { width: 2918, height: 1832 },
};

// PageContainer is max-w-2xl (672px) with px-6 (48px total horizontal padding) -> 624px inner width.
const HERO_SIZES = '(max-width: 672px) calc(100vw - 48px), 624px';

export function ProjectHero({ project }: { project: ProjectEntry }) {
  if (!project.images || project.images.length === 0) return null;

  const dims = HERO_DIMENSIONS[project.slug] ?? { width: 1200, height: 630 };
  const alt = project.heroAlt ?? `${project.title}: ${project.description}`;

  return (
    <figure className="animate-fade-up" style={{ animationDelay: '180ms' }}>
      <div className="relative w-full max-h-[480px] overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
        <Image
          src={project.images[0]}
          alt={alt}
          width={dims.width}
          height={dims.height}
          sizes={HERO_SIZES}
          className="w-full h-auto object-cover object-top"
          priority
        />
      </div>
      {project.heroCaption && (
        <figcaption className="mt-2 text-xs text-muted">
          {project.heroCaption}
        </figcaption>
      )}
    </figure>
  );
}
