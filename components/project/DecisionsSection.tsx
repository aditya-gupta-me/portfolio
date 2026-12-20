import Image from 'next/image';
import type { ProjectImage, TechnicalDecision } from '@/data/projects';
import { ProjectSection } from '@/components/project/ProjectSection';

const FIGURE_SIZES = '(max-width: 672px) calc(100vw - 48px), 624px';

function DecisionFigure({ image }: { image: ProjectImage }) {
  return (
    <figure className="pt-1">
      <div className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10">
        {image.srcDark ? (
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

export function DecisionsSection({ decisions }: { decisions: TechnicalDecision[] }) {
  if (decisions.length === 0) return null;

  return (
    <ProjectSection title="Technical decisions">
      <div className="space-y-6">
        {decisions.map((decision, i) => (
          <article key={i} className="space-y-2 max-w-[68ch]">
            <h3 className="text-sm font-medium text-black dark:text-white leading-snug text-pretty">
              {decision.title}
            </h3>
            <dl className="space-y-1.5 text-sm text-muted leading-relaxed text-pretty">
              {decision.considered && (
                <div>
                  <dt className="inline font-medium text-black dark:text-white">Considered: </dt>
                  <dd className="inline">{decision.considered}</dd>
                </div>
              )}
              <div>
                <dt className="inline font-medium text-black dark:text-white">Why: </dt>
                <dd className="inline">{decision.why}</dd>
              </div>
              {decision.tradeoff && (
                <div>
                  <dt className="inline font-medium text-black dark:text-white">Trade-off: </dt>
                  <dd className="inline">{decision.tradeoff}</dd>
                </div>
              )}
            </dl>
            {decision.images && decision.images.length > 0 && (
              <div className="space-y-3 pt-1">
                {decision.images.map((image, imgIndex) => (
                  <DecisionFigure key={imgIndex} image={image} />
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </ProjectSection>
  );
}
