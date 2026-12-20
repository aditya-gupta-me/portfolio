import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import type { ArchitectureInfo, ProjectImage } from '@/data/projects';
import { ProjectSection } from '@/components/project/ProjectSection';

const FIGURE_SIZES = '(max-width: 672px) calc(100vw - 48px), 624px';

function publicFileExists(src: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', src));
}

function ProjectFigure({ image }: { image: ProjectImage }) {
  if (!publicFileExists(image.src)) return null;
  const hasDarkVariant = Boolean(image.srcDark && publicFileExists(image.srcDark));

  return (
    <figure className="pt-1">
      <div className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
        {hasDarkVariant && image.srcDark ? (
          <>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={FIGURE_SIZES}
              className="w-full h-auto dark:hidden"
            />
            <Image
              src={image.srcDark}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={FIGURE_SIZES}
              className="w-full h-auto hidden dark:block"
            />
          </>
        ) : (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={FIGURE_SIZES}
            className="w-full h-auto"
          />
        )}
      </div>
      {image.caption && (
        <figcaption className="mt-2 text-xs text-muted">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function ArchitectureSection({ architecture }: { architecture: ArchitectureInfo }) {
  const hasSummary = architecture.summary.length > 0;
  const hasComponents = Boolean(architecture.components && architecture.components.length > 0);
  const hasDiagram = Boolean(architecture.diagram);

  if (!hasSummary && !hasComponents && !hasDiagram) return null;

  return (
    <ProjectSection title="Architecture">
      <div className="space-y-4">
        {hasSummary && (
          <div className="space-y-4 text-sm text-body leading-relaxed max-w-[68ch] text-pretty">
            {architecture.summary.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        )}

        {architecture.diagram && <ProjectFigure image={architecture.diagram} />}

        {hasComponents && architecture.components && (
          <ul className="list-disc pl-5 space-y-2 text-sm text-body leading-relaxed max-w-[68ch] text-pretty">
            {architecture.components.map((component, i) => (
              <li key={i}>
                <span className="font-medium text-black dark:text-white">{component.name}:</span>{' '}
                {component.description}
              </li>
            ))}
          </ul>
        )}
      </div>
    </ProjectSection>
  );
}
