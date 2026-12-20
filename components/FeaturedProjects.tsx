import { projects } from "@/data/projects";
import SectionHeading from "@/components/SectionHeading";
import ProjectRow from "@/components/ProjectRow";

export default function FeaturedProjects() {
  const featured = projects
    .filter((p) => p.featured)
    .sort((a, b) => b.year - a.year)
    .slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section aria-labelledby="projects-heading" className="mt-12">
      <SectionHeading
        id="projects-heading"
        title="Projects"
        href="/projects"
        linkLabel="View all projects →"
        trackingEvent="cta_clicked"
        trackingData={{ cta_id: "view_all_projects", source_page: "home" }}
      />
      <div className="flex flex-col">
        {featured.map((project, index) => (
          <div key={project.slug}>
            <ProjectRow project={project} headingLevel={3} source="home_featured" />
            {index < featured.length - 1 && (
              <hr className="border-black/10 dark:border-white/10" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
