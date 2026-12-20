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
      { name: "MCP", icon: "modelcontextprotocol" },
      { name: "RAG", icon: "retrievalaugementedgeneration" },
      { name: "REST APIs", icon: "restapi" },
      { name: "Pytest", icon: "pytest" },
      { name: "Postman", icon: "postman" },
    ],
    accomplishments: [
      `Built a Retrieval-Augmented Generation (RAG) pipeline with Python, FastAPI, and Model Context Protocol (MCP) for natural-language property search, using MongoDB filters for price and availability and vector search for descriptive queries (e.g., "posh area in South Delhi"). Answers cite their sources.`,
      `Reached 95% correct-listing accuracy on 150+ labeled queries. Enforced grounded responses through context-restricted prompting and output validation that rejects unsupported answers and returns a clear "no results" message.`,
      `Designed an LLM failover layer that discovers ~25 models through the Groq API and switches automatically on failure, with [backup provider] as a fallback. Added a model-agnostic response layer to keep tone and structure consistent across models.`,
      `Cut model-list lookup time to under 1 ms with an in-memory cache, using Redis as a fallback after server crashes.`,
      `Wrote 15+ Pytest tests covering failover, empty retrievals, and validation errors, and used Pydantic for runtime data validation. Integrated the GenAI features with the React frontend alongside the frontend team.`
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
