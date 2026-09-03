export const GITHUB_URL = "https://github.com/BhaveshNank";
export const LINKEDIN_URL = "https://www.linkedin.com/in/bhaveshnank";
export const RESUME_URL = "/Bhavesh_Nankani_resume.pdf";
export const EMAIL = "bhaveshnankani55@gmail.com";

export type Section = { id: string; label: string };

export const SECTIONS: Section[] = [
  { id: "intro", label: "Introduction" },
  { id: "about", label: "About Me" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills & Tools" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
};

export const PROJECTS: Project[] = [
  {
    title: "GrowAhead",
    description:
      "Full-stack micro-investment simulation platform. Transactions are rounded up to the nearest pound and the spare change is simulated across Conservative, Balanced and Aggressive risk profiles, projected over 1–10 years. All money math runs server-side with Decimal.js to avoid floating-point rounding errors; 78 Jest tests run in CI against a real PostgreSQL container on every push.",
    image: "/projects/growahead.png",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Decimal.js",
      "Zustand",
      "Jest",
      "GitHub Actions",
    ],
    github: "https://github.com/BhaveshNank/growahead",
    live: "https://growahead-beta.vercel.app",
  },
  {
    title: "VS Code Portfolio",
    description:
      "A real portfolio, presented through a VS Code-style interface rather than a static page. Includes a recursive file explorer, drag-to-resize panels, an in-browser terminal with command history, live GitHub API data, and a 7-theme system with instant switching. The theme system required rebuilding core UI components to read CSS variables through inline styles, since Tailwind's compiled classes do not update live.",
    image: "/projects/vscode-portfolio.png",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "GitHub API",
    ],
    github: "https://github.com/BhaveshNank/vscode-portfolio",
    live: "https://vscode-portfolio-rho.vercel.app",
  },
  {
    title: "Transaction Intelligence",
    description:
      "Python-based transaction analytics service. Bank transaction CSVs are ingested, validated row-by-row with Pydantic, and deduplicated via SHA-256 content hashing so re-uploading the same export is a no-op. A rule-based engine categorizes transactions at ingest time; spend summaries and category breakdowns are generated via SQL aggregation across user-scoped endpoints with JWT auth. 30+ pytest tests run in CI against a live PostgreSQL container; backend is Dockerized with automated Alembic migrations on each release.",
    image: "/projects/transaction-intelligence.png",
    tech: [
      "FastAPI",
      "Python",
      "PostgreSQL",
      "SQLAlchemy",
      "Pydantic",
      "pytest",
      "Docker",
      "GitHub Actions",
      "Neon",
      "Render",
      "Vercel",
    ],
    github: "https://github.com/BhaveshNank/transaction-intelligence",
    live: "https://transaction-intelligence-two.vercel.app",
  },
  {
    title: "VisionTech",
    description:
      "AI-powered electronics store where users describe what they want in natural language instead of browsing filters. Built on a three-layer Flask backend (routes / services / repositories); Gemini recommendations are validated against the real product catalog before reaching the user, so the model cannot surface products that do not exist. Deployed via GitHub Actions across Vercel and Render.",
    image: "/projects/visiontech.png",
    tech: [
      "React",
      "Flask",
      "Python",
      "MongoDB Atlas",
      "Google Gemini API",
      "Vercel",
      "Render",
    ],
    github: "https://github.com/BhaveshNank/VisionTech-v2",
    live: "https://vision-tech-v2.vercel.app",
  },
  {
    title: "JavaChatApp",
    description:
      "Real-time, multi-client chat application built in Java over raw TCP/IP sockets, no framework. Handles concurrent clients with a cached thread pool and synchronized shared state, a custom prefix-based message protocol, coordinator failover when the privileged client disconnects, and a graceful multi-step shutdown that closes blocked sockets to unblock readers. Tested with JUnit 5 and Mockito.",
    image: "/projects/javachatapp.svg",
    tech: [
      "Java",
      "TCP/IP Sockets",
      "Multithreading",
      "Swing",
      "JUnit 5",
      "Mockito",
      "Maven",
    ],
    github: "https://github.com/BhaveshNank/JavaChatApp",
    live: "#",
  },
];

// `icon` is a simple-icons export key (see components/Sections.tsx SKILL_ICONS).
export const SKILLS: { name: string; icon: string }[] = [
  { name: "JavaScript", icon: "siJavascript" },
  { name: "TypeScript", icon: "siTypescript" },
  { name: "React", icon: "siReact" },
  { name: "Next.js", icon: "siNextdotjs" },
  { name: "Node.js", icon: "siNodedotjs" },
  { name: "Python", icon: "siPython" },
  { name: "FastAPI", icon: "siFastapi" },
  { name: "Flask", icon: "siFlask" },
  { name: "Java", icon: "siOpenjdk" },
  { name: "PostgreSQL", icon: "siPostgresql" },
  { name: "SQLAlchemy", icon: "siSqlalchemy" },
  { name: "Pydantic", icon: "siPydantic" },
  { name: "MongoDB", icon: "siMongodb" },
  { name: "Tailwind CSS", icon: "siTailwindcss" },
  { name: "Git", icon: "siGit" },
  { name: "Docker", icon: "siDocker" },
  { name: "AWS", icon: "siAmazonwebservices" },
  { name: "Jest", icon: "siJest" },
  { name: "pytest", icon: "siPytest" },
  { name: "GitHub Actions", icon: "siGithubactions" },
];

export type TimelineItem = {
  period: string;
  title: string;
  detail: string | string[];
};

export const EXPERIENCE: TimelineItem[] = [
  {
    period: "AUG 2025 — SEP 2025",
    title: "Student Centre Advisor — University of Greenwich",
    detail: [
      "Acted as the first point of contact for student enquiries, resolving registration and payment issues directly and triaging complex cases to the right department.",
      "Coordinated with teams such as IT and Finance to move urgent cases forward, judging what needed immediate attention.",
      "Provided empathetic, professional support to students dealing with time-sensitive enquiries and complex issues.",
    ],
  },
  {
    period: "JUL 2024 — SEP 2025",
    title: "UK Student Recruitment Ambassador — University of Greenwich",
    detail: [
      "Supported prospective students through the admissions process across email, calls, live chat and the university CRM.",
      "Advised prospective students on entry requirements and application processes during high-demand recruitment periods.",
      "Handled a high volume of daily enquiries, switching channels quickly while keeping responses clear, professional and adapted to each person.",
    ],
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    period: "2022 — 2025",
    title: "BEng (Hons) Software Engineering — University of Greenwich",
    detail:
      "Studied software engineering, systems programming, databases and web development, applied through the full-stack and systems-level projects above.",
  },
];
