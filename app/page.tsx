import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  siFastapi,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siTypescript,
  siX,
} from "simple-icons";
import PageContainer from "@/components/PageContainer";
import ExperienceSection from "@/components/ExperienceSection";
import CopyButton from "@/components/CopyButton";
import FeaturedProjects from "@/components/FeaturedProjects";
import { AnimatedSection } from "@/components/AnimatedSection";
import { profile } from "@/data/profile";
import { workExperiences } from "@/data/work";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

const CORE_STACK_ICONS: Record<string, string> = {
  Python: siPython.path,
  FastAPI: siFastapi.path,
  TypeScript: siTypescript.path,
  "Node.js": siNodedotjs.path,
  "Next.js": siNextdotjs.path,
  PostgreSQL: siPostgresql.path,
  MongoDB: siMongodb.path,
  React: siReact.path,
};

export const metadata: Metadata = createPageMetadata({
  description: profile.metaDescription,
  path: "/",
});

const AVAILABLE = true;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.jobTitle,
  description: profile.metaDescription,
  image: `${SITE_URL}/avatar.webp`,
  url: `${SITE_URL}/`,
  sameAs: profile.socials.map((s) => s.href),
  hasOccupation:
    workExperiences.length > 0
      ? {
          "@type": "Role",
          roleName: workExperiences[0].role,
          worksFor: {
            "@type": "Organization",
            name: workExperiences[0].company,
          },
          startDate: workExperiences[0].startDate,
        }
      : undefined,
  knowsAbout: [...profile.coreStack],
};

const jsonLdHtml = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

const availabilityRoles = `Open to: ${profile.availability.roles.join(" · ")}`;
const availabilityDetails = `${profile.availability.arrangement} · ${profile.availability.start}`;

export default function About() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml }}
      />
      <PageContainer>
        <div className="flex flex-col">
          {/* Avatar, Name, and Availability Pill */}
          <div
            className="flex items-center gap-4 animate-fade-up"
            style={{ animationDelay: "0ms" }}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0">
              <Image
                src="/avatar.webp"
                alt={`${profile.name} avatar`}
                width={96}
                height={96}
                className="w-full h-full rounded-full object-cover"
                priority
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-black dark:text-white">
                {profile.name}
              </h1>
              {AVAILABLE && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-green-500/25 bg-green-500/5 text-xs text-green-700 dark:text-green-400 mt-2 w-fit">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse flex-shrink-0"
                    aria-hidden="true"
                  />
                  {profile.availability.label}
                </span>
              )}
            </div>
          </div>

          {/* Tagline, Summary, Availability */}
          <div
            className="mt-6 space-y-4 animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            <p className="text-base font-medium leading-normal text-black dark:text-white max-w-[68ch] text-pretty">
              {profile.tagline}
            </p>
            <p className="text-sm text-body leading-relaxed max-w-[68ch] text-pretty">
              {profile.summary}
            </p>
            <p className="text-meta text-muted max-w-[68ch] text-pretty">
              <span>{availabilityRoles}</span>
              <span className="sm:hidden"> · </span>
              <br className="hidden sm:inline" />
              <span>{availabilityDetails}</span>
            </p>
          </div>

          {/* Primary Actions & Social Icons */}
          <div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-6 animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/resume"
                className="inline-flex items-center justify-center h-10 px-4 text-xs font-medium rounded-full bg-black text-white dark:bg-white dark:text-black hover:bg-black/85 dark:hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] transition-colors whitespace-nowrap"
                data-umami-event="cta_clicked"
                data-umami-event-cta_id="hero_resume"
                data-umami-event-source_page="home"
              >
                Resume
              </Link>
              <div className="inline-flex items-center rounded-full border border-black/15 dark:border-white/15 overflow-hidden">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center h-10 pl-4 pr-3 text-xs font-medium text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black dark:focus-visible:ring-white transition-colors whitespace-nowrap"
                  data-umami-event="cta_clicked"
                  data-umami-event-cta_id="hero_email"
                  data-umami-event-source_page="home"
                >
                  Email
                </a>
                <CopyButton text={profile.email} />
              </div>
            </div>

            <div className="flex items-center gap-0.5 -ml-2 sm:ml-0 sm:-mr-2">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="relative group/social inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full text-muted hover:text-black dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] transition-colors"
                  data-umami-event="social_clicked"
                  data-umami-event-platform={social.platform}
                  data-umami-event-location="hero"
                >
                  {social.label === "X" ? (
                    <span className="inline-flex items-center justify-center w-5 h-5">
                      <svg
                        role="img"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-[14px] h-[14px]"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d={siX.path} />
                      </svg>
                    </span>
                  ) : (
                    <i className={`bx ${social.icon} text-xl`} aria-hidden="true"></i>
                  )}
                  <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-1 bg-black text-white dark:bg-white dark:text-black text-[10px] font-medium rounded opacity-0 group-hover/social:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {social.label}
                    <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black dark:border-t-white"></span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Core stack */}
          <div className="mt-8 animate-fade-up" style={{ animationDelay: "240ms" }}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2.5">
              <p className="text-meta text-muted">Core stack</p>
              <Link
                href="/skills"
                className="text-meta text-muted hover:text-black dark:hover:text-white underline underline-offset-4 decoration-black/20 dark:decoration-white/20 hover:decoration-black/50 dark:hover:decoration-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] dark:focus-visible:ring-offset-[#0a0a0a] rounded-sm transition-colors whitespace-nowrap"
                data-umami-event="cta_clicked"
                data-umami-event-cta_id="all_skills"
                data-umami-event-source_page="home"
              >
                All skills →
              </Link>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {profile.coreStack.map((name) => {
                const iconPath = CORE_STACK_ICONS[name];
                return (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-black/10 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] text-xs font-medium text-muted leading-4 whitespace-nowrap"
                  >
                    {iconPath && (
                      <svg
                        role="img"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        width="12"
                        height="12"
                        fill="currentColor"
                        className="opacity-70 flex-shrink-0"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d={iconPath} />
                      </svg>
                    )}
                    {name}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatedSection>
          <FeaturedProjects />
        </AnimatedSection>

        <AnimatedSection>
          <ExperienceSection />
        </AnimatedSection>
      </PageContainer>
    </>
  );
}
