export type WorkMode = "On-Site" | "Remote" | "Hybrid";
export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Freelance"
  | "Intern";
export type YearMonth = `${number}-${number}`; // "2025-10"

export interface Technology {
  name: string;
  icon?: string; // simple-icons slug
}

export interface WorkEntry {
  id: string; // stable React key / anchor
  company: string;
  companyUrl?: string;
  role: string; // job title only
  employmentType: EmploymentType;
  workMode: WorkMode; // replaces the old `type`
  location?: string; // optional; omit for fully remote w/o a place
  startDate: YearMonth;
  endDate: YearMonth | "Present";
  scope?: string; // one muted line under the role
  summary?: string; // 1-2 plain-English sentences
  accomplishments: string[];
  technologies: Technology[]; // rendered AFTER accomplishments
  featured?: boolean; // homepage inclusion
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatYearMonth(value: YearMonth): string {
  const [yearStr, monthStr] = value.split("-");
  const monthIndex = Number(monthStr) - 1;
  const monthName = MONTH_NAMES[monthIndex];
  if (!monthName || !yearStr) return value;
  return `${monthName} ${yearStr}`;
}

export function formatDateRange(
  startDate: YearMonth,
  endDate: YearMonth | "Present"
): string {
  const start = formatYearMonth(startDate);
  const end = endDate === "Present" ? "Present" : formatYearMonth(endDate);
  return `${start} – ${end}`;
}

export function formatWorkplace(
  entry: Pick<WorkEntry, "workMode" | "location">
): string {
  if (!entry.location) return entry.workMode;
  if (entry.location === entry.workMode) return entry.workMode;
  return `${entry.location} (${entry.workMode})`;
}

export function formatRole(
  entry: Pick<WorkEntry, "role" | "employmentType">
): string {
  return `${entry.role} · ${entry.employmentType}`;
}

export const workExperiences: WorkEntry[] = [
  {
    id: "aarvasa",
    company: "Aarvasa",
    role: "Backend Engineer",
    employmentType: "Intern",
    workMode: "Remote",
    startDate: "2025-10",
    endDate: "2026-03",
    technologies: [
      { name: "React", icon: "react" },
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Pydantic", icon: "pydantic" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Pytest", icon: "pytest" },
      { name: "Postman", icon: "postman" },
      { name: "MCP", icon: "modelcontextprotocol" },
    ],
    accomplishments: [
      "Engineered a GenAI pipeline using RAG and MCP for automated property queries, implementing a model orchestration system with fallback mechanisms that ensured 99.9% uptime.",
      "Achieved < 1ms data retrieval latency by architecting an intelligent caching layer and collaborated cross-functionally to integrate GenAI features and enhance full-stack system resilience.",
    ],
    featured: true,
  },
  {
    id: "contour-education",
    company: "Contour Education",
    role: "Video Editor",
    employmentType: "Intern",
    workMode: "Remote",
    location: "Australia",
    startDate: "2022-08",
    endDate: "2023-01",
    technologies: [
      { name: "Davinci Resolve", icon: "davinciresolve" },
      { name: "Audacity", icon: "audacity" },
    ],
    accomplishments: [
      "Worked remotely with an international team in Australia, optimizing educational videos to enhance student engagement and learning efficiency.",
      "Optimized educational videos by 35%",
      "Collaborated with cross-functional international teams",
      "Maintained consistent quality standards",
    ],
  },
  {
    id: "youth-india-foundation",
    company: "Youth India Foundation",
    role: "Head of Video Editing",
    employmentType: "Intern",
    workMode: "Remote",
    location: "Pune",
    startDate: "2021-12",
    endDate: "2022-02",
    technologies: [
      { name: "WonderShare Filmora", icon: "wondersharefilmora" },
      { name: "Figma", icon: "figma" },
    ],
    accomplishments: [
      "Managed editorial staff and coordinated the entire project lifecycle from assignment through completion and quality assurance.",
      "Managed editorial staff through full project lifecycle",
      "Ensured quality assurance from assignment to completion",
      "Served as main liaison with IT department for technical requirements",
    ],
  },
];

export const featuredWork: WorkEntry[] = workExperiences.filter(
  (entry) => entry.featured
);
