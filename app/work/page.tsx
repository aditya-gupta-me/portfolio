import Link from "next/link";
import type { Metadata } from "next";
import PageContainer from "@/components/PageContainer";
import WorkEntryCard from "@/components/WorkEntryCard";
import { AnimatedSection } from "@/components/AnimatedSection";
import { formatRole, workExperiences } from "@/data/work";

export const metadata: Metadata = {
  title: "Work Experience",
  description:
    "A full overview of my professional work experience, roles, and the technologies I have worked with.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work Experience",
    description:
      "A full overview of my professional work experience, roles, and the technologies I have worked with.",
    url: "https://adityaguptadev.me/work",
    type: "profile",
  },
};

export default function WorkPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Work Experience",
    itemListElement: workExperiences.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${formatRole(entry)} at ${entry.company}`,
      description: entry.accomplishments[0] || "",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageContainer>
        <div className="space-y-6 pb-12">
          {/* Header */}
          {/* Previous intro wording kept for revisit: "My work experiences across different companies and roles." */}
          <div
            className="flex flex-wrap items-baseline justify-between gap-4 animate-fade-up"
            style={{ animationDelay: "0ms" }}
          >
            <h1 className="text-2xl font-bold tracking-tight text-black dark:text-white">
              Work Experience
            </h1>
            <Link
              href="/resume"
              className="text-sm text-muted hover:text-black dark:hover:text-white underline underline-offset-4 decoration-black/20 dark:decoration-white/20 hover:decoration-black/50 dark:hover:decoration-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm transition-colors whitespace-nowrap"
              data-umami-event="nav_clicked"
              data-umami-event-destination="resume"
              data-umami-event-location="work_page"
            >
              View resume →
            </Link>
          </div>

          {/* Entries list */}
          <div className="flex flex-col">
            {workExperiences.map((entry, index) => (
              <AnimatedSection key={entry.id}>
                <WorkEntryCard entry={entry} headingLevel={2} />
                {index < workExperiences.length - 1 && (
                  <hr className="border-black/10 dark:border-white/10" />
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
