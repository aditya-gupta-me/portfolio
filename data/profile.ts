export interface ProfileSocial {
  label: string;
  href: string;
  icon: string;
  platform: string;
  ariaLabel: string;
}

export const profile = {
  name: "Aditya Gupta",
  jobTitle: "Backend & Full-Stack Engineer",
  title: "Aditya Gupta — Backend & Full-Stack Engineer",
  tagline: "Backend & full-stack engineer building resilient, AI-powered systems",
  summary:
    "I design and own features end to end, from data model and APIs to the product on top. " +
    "Most recently built a GenAI backend with model fallbacks at Aarvasa, and now building Prism, " +
    "a cloud IDE with an AI coding agent.",
  metaDescription:
    "Backend & full-stack engineer in India building resilient, AI-powered systems. " +
    "Open to Backend, Software Engineer and Full-Stack roles. Available immediately.",
  availability: {
    label: "Open to opportunities",
    roles: ["Backend Engineer", "Software Engineer (SDE)", "Full-Stack roles"],
    arrangement: "Remote or relocation",
    start: "Available immediately",
  },
  coreStack: [
    "Python",
    "FastAPI",
    "TypeScript",
    "Node.js",
    "Next.js",
    "PostgreSQL",
    "MongoDB",
    "React",
  ],
  email: "aditya.gupta.leads@gmail.com",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/aditya-gupta-me",
      icon: "bxl-github",
      platform: "github",
      ariaLabel: "GitHub profile",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/aditya-gupta-irl",
      icon: "bxl-linkedin",
      platform: "linkedin",
      ariaLabel: "LinkedIn profile",
    },
    {
      label: "X",
      href: "https://x.com/heytheadee",
      icon: "bxl-twitter",
      platform: "twitter",
      ariaLabel: "X profile",
    },
    {
      label: "Medium",
      href: "https://medium.com/@aditya-gupta-dev",
      icon: "bxl-medium",
      platform: "medium",
      ariaLabel: "Medium profile",
    },
    {
      label: "Stack Overflow",
      href: "https://stackoverflow.com/users/19718063/haptic?tab=profile",
      icon: "bxl-stack-overflow",
      platform: "stackoverflow",
      ariaLabel: "Stack Overflow profile",
    },
  ] satisfies readonly ProfileSocial[],
} as const;
