export interface ProjectImage {
  src: string;
  srcDark?: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ArchitectureInfo {
  summary: string[];
  components?: { name: string; description: string }[];
  diagram?: ProjectImage;
}

export interface TechnicalDecision {
  title: string;
  considered?: string;
  why: string;
  tradeoff?: string;
  images?: ProjectImage[];
}

export interface ProjectEntry {
  title: string;
  slug: string;
  description: string;
  fullDescription: string;
  highlights: string[];
  tech: string[];
  images: string[];
  status: 'live' | 'in-progress' | 'archived';
  liveUrl?: string;
  repoUrl?: string;
  year: number;
  featured: boolean;
  team?: 'Solo' | string;
  role?: string;
  heroAlt?: string;
  heroCaption?: string;
  architecture?: ArchitectureInfo;
  decisions?: TechnicalDecision[];
  results?: string[];
}

export const projects: ProjectEntry[] = [
  {
    title: "Applicant Tracking System",
    slug: "applicant-tracking-system",
    description:
      "A multi-tenant ATS with a background pipeline that turns uploaded PDF resumes into structured candidate data.",
    fullDescription:
      "This is a multi-tenant ATS built as a Turborepo monorepo with two frontends, an Express API and a background worker. Employers create an organization, invite recruiters and hiring managers by email, set up departments and a skills taxonomy, and publish jobs with weighted skill requirements. Candidates browse open roles on a separate Next.js portal and apply with a PDF resume.\n\nMost of the interesting work happens after someone submits an application. The API saves the application and an outbox event in a single transaction. A worker then publishes the event to RabbitMQ, reads the PDF, asks a locally hosted LLM for structured JSON, normalizes the skills, validates the result against a Zod schema and stores it. The scoring engine, the candidate profile tables and the recruiter review screens are still being built.",
    highlights: [
      "Transactional outbox, so an application and its parsing job are saved together or not at all",
      "RabbitMQ retry queue and dead-letter queue, so failed jobs get retried and never silently vanish",
      "LLM resume extraction with a skill normalization tool and full Zod validation of the output",
      "Zod schemas shared across the API, the worker and both frontends",
      "Separate auth for employers and candidates, with role-based membership inside each organization",
    ],
    tech: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "Bun",
      "PostgreSQL",
      "Prisma",
      "RabbitMQ",
      "Zod",
      "Better Auth",
      "Turborepo",
      "Tailwind CSS",
      "Zustand",
      "Docker",
      "LM Studio",
    ],
    // TODO: replace with real screenshot paths.
    images: [
      "/projects/ats/hero.png",
      "/projects/ats/jobs.png",
      "/projects/ats/apply.png",
    ],
    status: "in-progress",
    // TODO: add repoUrl once you have the final repository link.
    // repoUrl: "https://github.com/aditya-gupta-me/<repo-name>",
    year: 2026,
    featured: true,
    team: "Solo",
    role: "Full stack developer",
    heroAlt: "The recruiter portal of the ATS showing job postings",
    heroCaption: "The recruiter portal, where teams manage jobs, skills and members.",

    architecture: {
      summary: [
        "Four apps share five workspace packages. The hiring portal (React and Vite) is for employers and the careers portal (Next.js) is for candidates. Both talk to one Express API, which owns the main PostgreSQL database.",
        "Candidate login runs on its own Better Auth instance with its own Postgres database, so candidate sessions stay away from employer workspace data.",
        "An application is written to PostgreSQL together with an outbox event. A worker polls the outbox, publishes to RabbitMQ, then consumes the same queue to parse the resume and save the result on the extraction record.",
      ],
      components: [
        {
          name: "Hiring portal",
          description:
            "Employer app built with React, Vite, React Router and Zustand. Covers onboarding, invites, departments, skills and job postings.",
        },
        {
          name: "Careers portal",
          description:
            "Candidate app built with Next.js. Lists public jobs, shows job details and takes PDF applications.",
        },
        {
          name: "API",
          description:
            "Express 5 service using Better Auth and Prisma. Owns organizations, jobs and applications, and writes outbox events.",
        },
        {
          name: "Worker",
          description:
            "A Bun process that dispatches outbox events and consumes the resume queue. It pulls text and links out of the PDF, calls the LLM and validates what comes back.",
        },
        {
          name: "RabbitMQ",
          description:
            "Quorum queue for resume extraction, a 30 second retry queue and a dead-letter queue.",
        },
        {
          name: "Shared packages",
          description:
            "Zod schemas, the skill normalization helper, the auth client and UI components, used by every app.",
        },
      ],
      diagram: {
        // TODO: export the architecture diagram and set the real size.
        src: "/projects/ats/architecture.png",
        srcDark: "/projects/ats/architecture-dark.png",
        alt: "Diagram showing the two portals, the API, the outbox, RabbitMQ and the worker",
        caption: "How an application travels from the careers portal to a parsed resume.",
        width: 1600,
        height: 1000,
      },
    },

    decisions: [
      {
        title: "Transactional outbox with SKIP LOCKED polling",
        considered: "Publishing to RabbitMQ directly inside the request handler.",
        why: "If the broker is down, or the process dies between the database write and the publish, you get an application that never gets parsed. Saving an outbox event in the same transaction as the application closes that gap. The worker publishes it later and only marks it as sent after RabbitMQ confirms. Rows are claimed with FOR UPDATE SKIP LOCKED and a one minute lease, so more than one worker can poll without grabbing the same events.",
        tradeoff:
          "Parsing starts up to five seconds after submit because the worker polls. A crashed worker can cause a duplicate publish, which is why the consumer skips extractions that already succeeded. The claiming query is also raw SQL, since Prisma can't express it.",
      },
      {
        title: "Delayed retries and a dead-letter queue",
        considered: "Requeueing failed messages right away, or retrying inside the consumer.",
        why: "A flaky LLM call shouldn't hammer the model in a tight loop. Transient errors go to a queue with a 30 second TTL that dead-letters back into the main queue, up to three retries. Permanent errors, like an unreadable file, go straight to the dead-letter queue and the extraction is marked as failed.",
        tradeoff:
          "The delay is fixed instead of exponential, and the topology has several moving parts: quorum queues, a retry queue and two dead-letter exchanges.",
      },
      {
        title: "Stripping regex rules from the response schema",
        considered: "Sending the full Zod-generated JSON schema as the structured output format.",
        why: "Local inference engines compile the schema into a grammar, and the date and email patterns that Zod v4 generates made that step stall. I remove the pattern and format keywords before sending the schema, keep the structural rules, and then run the complete Zod validation on whatever the model returns.",
        tradeoff:
          "The model is no longer held to those formats while it generates, so a post-processing step has to fix partial dates and the final validation has to catch bad values.",
      },
      {
        title: "Skill normalization as a tool call",
        considered: "Cleaning up skill names in a separate pass after extraction.",
        why: "The same normalizeSkillName function that cleans skills on the employer side is exposed to the model as a tool, so something like react.js comes back as react on both sides. The loop runs at most five rounds, and the last round turns tools off to force a final JSON answer.",
        tradeoff: "Every tool round is another model call, which makes extraction slower.",
      },
      {
        title: "Two databases for two kinds of users",
        considered: "One user table with a role column.",
        why: "Employer accounts and candidate accounts have different lifecycles. Giving candidates their own Better Auth instance and Postgres database means their sessions never touch employer workspace data.",
        tradeoff:
          "The apply endpoint is public for now and doesn't link back to the candidate's session, so the two sides aren't connected yet.",
      },
    ],

    results: [
      "Submitting an application returns right away. Resume parsing runs in the background, and each extraction has a status of pending, processing, succeeded or failed.",
      "Transient failures retry up to three times on a 30 second delay. Permanent failures land in the dead-letter queue.",
      "Parsed resumes come back as validated JSON with normalized skill names. Links hidden behind text labels or icons in the PDF are passed to the model too.",
      "The full employer flow works: sign up, create an organization, invite teammates, add departments and skills, publish a job.",
      "Still in progress: saving parsed data into candidate tables, scoring candidates against a job, and the recruiter review screens.",
    ],
  },
  {
    title: 'CodeHat',
    slug: 'codehat',
    description: 'Full-stack online coding platform that eliminates context switching for new coders.',
    fullDescription:
      'CodeHat is a comprehensive coding platform with an integrated code editor designed to eliminate context switching for new coders. Instead of juggling between a browser, terminal, and editor, everything lives in one place — write code, run it, and see the output without leaving the tab.\n\nThe backend architecture was optimised to reduce execution latency by 30%, making the coding experience feel snappy even under load. The platform handles user authentication, code persistence, and real-time execution through a clean, distraction-free interface.',
    highlights: [
      'Reduced execution latency by 30% through optimised backend architecture',
      'Built an integrated code editor with real-time output — no context switching',
      'Implemented user authentication and code persistence with Firebase',
    ],
    tech: ['React', 'Express', 'Node.js', 'Firebase', 'MongoDB'],
    images: ['/images/projects/codehat/hero.png'],
    status: 'live',
    liveUrl: 'https://code-hat.vercel.app/',
    repoUrl: 'https://github.com/aditya-gupta-me/CodeHat',
    year: 2023,
    featured: true,
  },
  {
    title: 'HeyDoc!',
    slug: 'heydoc',
    description: 'AI-powered health consultation mobile app with intelligent disease prediction.',
    fullDescription:
      'HeyDoc! is a React Native application that enables users to log health data, book appointments, and track symptoms over time. At its core is a Naive Bayes classification model that predicts possible conditions based on symptom patterns — giving users a starting point before they see a doctor.\n\nThe app integrates Clerk for authentication, Strapi as a headless CMS for managing health content, and Cloudinary for image uploads (lab reports, prescriptions). The interface is designed to feel approachable rather than clinical.',
    highlights: [
      'Implemented Naive Bayes classification for intelligent disease prediction from symptom data',
      'Built a full appointment booking flow with push notification reminders',
      'Integrated Cloudinary for secure medical document uploads (lab reports, prescriptions)',
    ],
    tech: ['React Native', 'Strapi', 'Clerk', 'Cloudinary'],
    images: ['/images/projects/heydoc/hero.png'],
    status: 'archived',
    repoUrl: 'https://github.com/aditya-gupta-me/heydoc',
    year: 2024,
    featured: false,
  },
  {
    title: 'Transform Crypt',
    slug: 'transform-crypt',
    description: 'Lightweight Python encryption package using geometric coordinate transformations.',
    fullDescription:
      'Transform Crypt is a lightweight Python encryption package that takes a different approach to text encryption — instead of traditional ciphers, it maps characters to coordinates and applies geometric transformations (rotation, shear, reflection) to scramble them.\n\nThe result is a system-generated key paired with Fernet-based symmetric encryption. The package is installable via pip and comes with a simple HTML interface for demonstration purposes.',
    highlights: [
      'Built a novel encryption approach using coordinate-based mapping with geometric transformations',
      'Implemented rotation, shear, and reflection transformations for multi-layer scrambling',
      'Packaged as a pip-installable Python library with Fernet symmetric encryption',
    ],
    tech: ['Python', 'Cryptography', 'Fernet', 'HTML'],
    images: ['/images/projects/transform-crypt/hero.png'],
    status: 'archived',
    repoUrl: 'https://github.com/aditya-gupta-me/transform-crypt',
    year: 2025,
    featured: false,
  },
  {
    title: 'Sumnote.ai',
    slug: 'sumnote-ai',
    description: 'Production-ready meeting notes summariser powered by Groq API and LLaMA.',
    fullDescription:
      'Sumnote.ai is a production-ready application for intelligent meeting notes summarisation. It accepts input via file upload or direct text paste, processes it through the Groq API (running LLaMA 3.1), and returns a clean, structured summary.\n\nThe app also handles email sharing with HTML-formatted summaries, so you can distribute meeting notes to your team directly from the interface. Built with React, TypeScript, and Vite for a fast, modern developer experience.',
    highlights: [
      'Integrated Groq API with LLaMA 3.1 for fast, accurate meeting note summarisation',
      'Built file upload and text input pipelines with structured output formatting',
      'Implemented email sharing with HTML-formatted summaries for team distribution',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Groq API', 'Node.js'],
    images: ['/images/projects/sumnote-ai/hero.png'],
    status: 'live',
    liveUrl: 'https://sumnote-ai.netlify.app/',
    repoUrl: 'https://github.com/aditya-gupta-me/Sumnote.ai',
    year: 2025,
    featured: false,
  },

  {
    title: 'HealthHive',
    slug: 'healthhive',
    description:
      'Full-stack medical web platform with role-based patient and doctor portals, prescription management, and an online pharmacy.',
    fullDescription:
      'HealthHive is a full-stack web application that brings patients, doctors, and medical services together in a single platform. Patients can browse a medical product catalogue, upload prescriptions, book appointments, and track orders through their own dashboard — while doctors manage consultation requests and patient records through a separate, role-gated interface.\n\nThe backend enforces role-based access control at the middleware level using JWT authentication, with tokens stored as cookies. Doctor-only routes are protected by dedicated role-checking middleware, and all sensitive actions — cart operations, order history, profile management — require a valid session. The data layer is handled by MongoDB through Mongoose, served by a Node.js/Express API.',
    highlights: [
      'Implemented role-based access control with JWT middleware, enforcing separate permission boundaries between patient and doctor routes',
      'Built an online pharmacy with a full product catalogue, cart, checkout, and real-time order status tracking',
      'Developed a prescription upload and validation flow integrated with health record and consultation history management',
      'Created a doctor appointment booking and scheduling system with profile management across both user roles',
    ],
    tech: ['React', 'Express', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    images: ['/images/projects/healthhive/hero.png'],
    status: 'archived',
    repoUrl: 'https://github.com/aditya-gupta-me/HealthHive',
    year: 2025,
    featured: false,
  },
  {
    title: 'YouTube Trends',
    slug: 'youtube-trends',
    description:
      'Real-time YouTube trending video explorer with multi-region support and category filtering.',
    fullDescription:
      'YouTube Trends is a React application that surfaces trending videos from the YouTube Data API v3, organised by region and content category. Users can filter trends across India, the US, the UK, and more, and narrow by category — Music, Gaming, Sports, and others — with direct links to each video on YouTube.\n\nThe frontend is built with React 19 and Vite for fast iteration and optimised production builds. A lightweight Express backend proxies requests to the YouTube API to keep credentials server-side and caches responses to reduce unnecessary quota consumption. The app ships with a dark/light mode toggle and is deployed on Vercel.',
    highlights: [
      'Integrated YouTube Data API v3 with multi-region trending support across India, US, UK, and additional regions',
      'Built an Express proxy layer to keep API credentials server-side and reduce quota consumption through response caching',
      'Implemented category filtering across Music, Gaming, Sports, and more, with a dark/light mode toggle built in Tailwind CSS and React 19',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'YouTube API', 'Express', 'Node.js'],
    images: ['/images/projects/youtube-trends/hero.png'],
    status: 'live',
    liveUrl: 'https://youtubetrending.vercel.app/',
    repoUrl: 'https://github.com/aditya-gupta-me/YouTube-Trends',
    year: 2025,
    featured: false,
  },
  {
    title: 'NextTutor',
    slug: 'nexttutor',
    description:
      'Full-stack tutor discovery platform with geo-based search, session lifecycle management, and verified reviews.',
    fullDescription:
      'NextTutor is a comprehensive tutor discovery platform, conceptualised collaboratively and subsequently designed, architected, and developed by me. The platform enables students to locate verified tutors in their vicinity, schedule sessions, and submit reviews, thereby eliminating the need for informal recommendations. \n\nThe discovery mechanism is location-centric: tutors specify a service radius, while students conduct searches based on subject, distance, pricing, and ratings, facilitated by Google Places autocomplete and PostGIS-powered geospatial queries within Supabase. The platform oversees the entire session lifecycle-including requests, acceptances/declinations, commencement, completion, and cancellations-through role-specific dashboards tailored for students and tutors. Authentication is managed via Supabase Auth, incorporating magic links and phone OTPs. Furthermore, row-level security policies are implemented across all database tables, ensuring that users access only the data for which they are authorised.',
    highlights: [
      'Designed and built location-based tutor search using Google Places autocomplete, geocoding, and PostGIS distance queries against Supabase (PostgreSQL)',
      'Implemented full session lifecycle management: request, accept/decline, start, complete, cancel, with separate dashboards for student and tutor roles',
      'Set up Supabase Auth with magic link and phone OTP, and enforced row-level security (RLS) policies across every database table',
      'Built a review system with star ratings, written reviews, a profanity filter, and helpful vote tracking',
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Google Maps API', 'Tailwind CSS'],
    images: ['/images/projects/nexttutor/hero.png'],
    status: 'live',
    liveUrl: 'https://nexttutor.app/',
    repoUrl: 'https://github.com/aditya-gupta-me/NextTutor',
    year: 2026,
    featured: true,
  },
  {
    title: 'Prism',
    slug: 'prism',
    description:
      'Browser-native cloud IDE with an autonomous AI coding agent, WebContainer execution sandbox, and GitHub integration.',
    fullDescription:
      'Prism is a browser-native cloud IDE and web application development platform — no local setup or terminal required. Projects run entirely in the browser through WebContainers, which boot a full Node.js development environment using WebAssembly, with a live preview panel and an embedded Xterm.js terminal. Code changes sync from the Convex real-time database directly into the WebContainer file system via hot-reload, without restarting the dev server.\n\nThe editor is built on CodeMirror 6 with multi-tab management (Zustand), minimap, indentation markers, and file breadcrumbs, backed by a hierarchical Convex file system. An autonomous AI coding agent — powered by Google Gemini through the Inngest Agent Kit — can read, create, modify, rename, and delete files across a project, and scrape external documentation via Firecrawl. Inline AI editing is available through a Quick Edit modal (Cmd+K) and real-time cursor suggestions. GitHub repositories can be imported or exported as resilient Inngest background jobs with full cancellation support.',
    highlights: [
      'Built an in-browser Node.js execution sandbox using WebContainers (WebAssembly) with Convex-to-filesystem hot-reload — no container reboots on file edits',
      'Implemented an autonomous AI coding agent via Inngest Agent Kit and Google Gemini, with tools for file read/write/create/delete/rename and live documentation scraping through Firecrawl',
      'Designed a CodeMirror 6 editor with Zustand-backed multi-tab management, minimap, indentation markers, and a hierarchical Convex-backed file system with full CRUD',
      'Built GitHub repository import and export as resilient Inngest background jobs with full cancellation support, handling binary/text file separation and Convex blob storage',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Convex', 'Inngest', 'Google Gemini', 'Clerk', 'CodeMirror'],
    images: ['/images/projects/prism/hero.png'],
    status: 'live',
    repoUrl: 'https://github.com/aditya-gupta-me/Prism',
    year: 2026,
    featured: true,
  },
];
