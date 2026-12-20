import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageContainer from '@/components/PageContainer';
import { AnimatedSection } from '@/components/AnimatedSection';
import { ScrollDepthTracker } from '@/components/ScrollDepthTracker';
import { ProjectHeader } from '@/components/project/ProjectHeader';
import { ProjectStack } from '@/components/project/ProjectStack';
import { ProjectHero } from '@/components/project/ProjectHero';
import { ProjectSection } from '@/components/project/ProjectSection';
import { ArchitectureSection } from '@/components/project/ArchitectureSection';
import { DecisionsSection } from '@/components/project/DecisionsSection';
import { ProjectCta } from '@/components/project/ProjectCta';
import { projects } from '@/data/projects';
import { SITE_AUTHOR, SITE_URL } from '@/lib/site';

// Pre-render all slugs at build time
export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Per-project SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const canonicalPath = `/projects/${project.slug}`;
  const heroImage = project.images?.[0];
  const heroExists = Boolean(
    heroImage && fs.existsSync(path.join(process.cwd(), 'public', heroImage))
  );
  const heroAlt = project.heroAlt ?? `${project.title}: ${project.description}`;
  const ogImageUrl = heroExists && heroImage ? heroImage : '/opengraph-image';
  const twImageUrl = heroExists && heroImage ? heroImage : '/twitter-image';

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url: canonicalPath,
      type: 'article',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: heroAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: [twImageUrl],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.description,
    url: `${SITE_URL}/projects/${project.slug}`,
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
    author: {
      '@type': 'Person',
      name: SITE_AUTHOR,
      url: SITE_URL,
    },
    dateCreated: String(project.year),
  };

  const jsonLdHtml = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

  return (
    <PageContainer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml }}
      />
      <div className="space-y-8 pb-12">
        {/* 1. Back nav */}
        <div className="animate-fade-up" style={{ animationDelay: '0ms' }}>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-black dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm"
            data-umami-event="cta_clicked"
            data-umami-event-cta_id="back_to_projects"
            data-umami-event-source_page={`project_${project.slug}`}
          >
            ← Projects
          </Link>
        </div>

        {/* 2. Header (title, status, pitch, meta, links) + Stack chips — all above the hero */}
        <div className="space-y-4">
          <ProjectHeader project={project} />
          <ProjectStack technologies={project.tech} />
        </div>

        {/* 3. Hero image */}
        <ProjectHero project={project} />

        {/* 4. Overview */}
        <ProjectSection title="Overview">
          <div className="space-y-4 text-sm text-body leading-relaxed max-w-[68ch] text-pretty">
            {project.fullDescription.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </ProjectSection>

        {/* 5. What I built */}
        {project.highlights.length > 0 && (
          <ProjectSection title="What I built">
            <ul className="list-disc pl-5 space-y-2 text-sm text-body leading-relaxed max-w-[68ch] text-pretty">
              {project.highlights.map((highlight, i) => (
                <li key={i}>{highlight}</li>
              ))}
            </ul>
          </ProjectSection>
        )}

        {/* 6. Architecture (renders only when present) */}
        {project.architecture && (
          <ArchitectureSection architecture={project.architecture} />
        )}

        {/* 7. Technical decisions (renders only when present) */}
        {project.decisions && project.decisions.length > 0 && (
          <DecisionsSection decisions={project.decisions} />
        )}

        {/* 8. Results (renders only when present) */}
        {project.results && project.results.length > 0 && (
          <ProjectSection title="Results">
            <ul className="list-disc pl-5 space-y-2 text-sm text-body leading-relaxed max-w-[68ch] text-pretty">
              {project.results.map((result, i) => (
                <li key={i}>{result}</li>
              ))}
            </ul>
          </ProjectSection>
        )}

        {/* 9. Closing CTA & Prev/Next navigation */}
        <AnimatedSection>
          <div className="space-y-6">
            <hr className="border-black/10 dark:border-white/10" />
            <ProjectCta />
            <nav aria-label="Project pagination" className="flex justify-between items-center">
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="text-xs text-muted hover:text-black dark:hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm"
                  data-umami-event="project_navigated"
                  data-umami-event-direction="previous"
                  data-umami-event-from_slug={project.slug}
                  data-umami-event-to_slug={prevProject.slug}
                >
                  ← {prevProject.title}
                </Link>
              ) : (
                <span />
              )}
              {nextProject ? (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="text-xs text-muted hover:text-black dark:hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm"
                  data-umami-event="project_navigated"
                  data-umami-event-direction="next"
                  data-umami-event-from_slug={project.slug}
                  data-umami-event-to_slug={nextProject.slug}
                >
                  {nextProject.title} →
                </Link>
              ) : (
                <Link
                  href="/projects"
                  className="text-xs text-muted hover:text-black dark:hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm"
                  data-umami-event="cta_clicked"
                  data-umami-event-cta_id="all_projects"
                  data-umami-event-source_page={`project_${project.slug}`}
                >
                  All projects →
                </Link>
              )}
            </nav>
          </div>
        </AnimatedSection>

        <ScrollDepthTracker pageType="project_detail" slug={project.slug} />
      </div>
    </PageContainer>
  );
}
