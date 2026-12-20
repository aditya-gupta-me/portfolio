import type { Metadata } from 'next';
import PageContainer from '@/components/PageContainer';
import ProjectRow from '@/components/ProjectRow';
import { projects } from '@/data/projects';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Projects',
  description: "A showcase of things I've built — web apps, tools, and experiments.",
  path: '/projects',
});

export default function ProjectsPage() {
  const sortedProjects = [...projects].sort((a, b) => b.year - a.year);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Projects',
    itemListElement: sortedProjects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      description: p.description,
      url: `/projects/${p.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageContainer>
        <div className="space-y-8 pb-12">
          <div className="animate-fade-up" style={{ animationDelay: '0ms' }}>
            <h1 className="text-lg font-semibold mb-2">Projects</h1>
            <p className="text-muted text-sm">
              A showcase of things I&apos;ve built: web apps, tools, and experiments.
            </p>
          </div>

          <div className="flex flex-col">
            {sortedProjects.map((project, index) => (
              <div key={project.slug} className="animate-fade-up" style={{ animationDelay: `${(index + 1) * 80}ms` }}>
                <ProjectRow project={project} headingLevel={2} source="projects_list" />
                {index < sortedProjects.length - 1 && (
                  <hr className="border-black/10 dark:border-white/10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
