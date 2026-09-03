import Image from "next/image";
import ContactForm from "./ContactForm";
import {
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siFastapi,
  siFlask,
  siOpenjdk,
  siPostgresql,
  siSqlalchemy,
  siPydantic,
  siMongodb,
  siTailwindcss,
  siGit,
  siDocker,
  siAmazonwebservices,
  siJest,
  siPytest,
  siGithubactions,
  type SimpleIcon,
} from "simple-icons/icons";
import {
  EDUCATION,
  EXPERIENCE,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
  PROJECTS,
  SKILLS,
  type Project,
  type TimelineItem,
} from "@/lib/data";

const sectionCls = "border-b border-border py-10 first:pt-0 last:border-0";
const eyebrow =
  "mb-6 text-xs font-bold tracking-[0.1em] text-accent";

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function MetaIcon({ d }: { d: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

export function Intro() {
  return (
    <section
      id="intro"
      className={`${sectionCls} flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-10`}
    >
      <div className="h-[168px] w-[168px] flex-shrink-0 rounded-full border-[3px] border-border bg-bg p-1">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-surface">
          <Image
            src="/profile.jpeg"
            alt="Bhavesh Nankani"
            fill
            sizes="168px"
            className="object-cover object-center"
            priority
          />
        </div>
      </div>

      <div className="min-w-0">
        <h1 className="mb-3 text-4xl font-extrabold sm:text-[44px]">
          Bhavesh Nankani
        </h1>
        <div className="mb-5 text-lg font-semibold text-accent">
          Full-Stack Software Engineer
        </div>
        <p className="mb-6 max-w-[640px] text-[15px] leading-[1.7] text-muted">

          Full-Stack Software Engineer building reliable web applications, backend systems, and AI-powered 
          products with React, Python, Java, SQL, and PostgreSQL.
        </p>

        <div className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="text-accent">
              <MetaIcon d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z M12 10a2 2 0 100-4 2 2 0 000 4z" />
            </span>
            London, UK
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-accent">
              <MetaIcon d="M2 9l10-5 10 5-10 5-10-5z M6 11v5c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-5 M22 9v6" />
            </span>
            University of Greenwich
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-accent">
              <MetaIcon d="M7 3v3 M17 3v3 M4 8h16 M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1z" />
            </span>
            Available for opportunities
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="flex items-center gap-2 rounded-md bg-accent px-[22px] py-[11px] text-sm font-semibold text-white hover:bg-accent-hover"
          >
            View Projects
            <MetaIcon d="M5 12h14 M13 6l6 6-6 6" />
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-md border border-border px-[22px] py-[11px] text-sm font-semibold text-white hover:border-accent"
          >
            <MetaIcon d="M12 3v12 M7 11l5 5 5-5 M5 21h14" />
            Resume
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 rounded-md border border-border px-[22px] py-[11px] text-sm font-semibold text-white hover:border-accent"
          >
            <MetaIcon d="M4 6h16v12H4z M4 7l8 6 8-6" />
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className={sectionCls}>
      <div className={eyebrow}>ABOUT ME</div>
      <p className="max-w-[820px] text-[15px] leading-[1.75] text-text-strong">
        I am a Software Engineering graduate from the University of Greenwich with a backend-focused 
        full-stack approach, building applications end to end rather than wiring pieces together just to 
        get something working. I care about correctness, maintainable code, and being able to explain why 
        something is built the way it is. Outside of technical work, two university support roles sharpened
        how I communicate clearly, prioritise under pressure, and work across teams. Currently open to graduate, 
        junior full-stack, and backend software engineering opportunities in London.
      </p>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const hasLive = project.live && project.live !== "#";
  return (
    <div className="group relative flex flex-col gap-4 rounded-[10px] border border-border bg-surface p-4 transition-colors hover:border-accent sm:flex-row sm:gap-5">
      <div className="absolute right-4 top-4 flex gap-2">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 rounded-md border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-text-strong hover:border-accent hover:text-white"
        >
          <GitHubIcon />
          Code
        </a>
        {hasLive && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover"
          >
            Live
            <MetaIcon d="M5 12h14 M13 6l6 6-6 6" />
          </a>
        )}
      </div>
      <div className="relative h-[150px] w-full flex-shrink-0 overflow-hidden rounded-md bg-surface2 sm:h-auto sm:w-[220px] sm:self-stretch">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(max-width: 640px) 100vw, 220px"
          className="object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1.5 pr-28">
          <h3 className="text-lg font-bold">{project.title}</h3>
        </div>
        <p className="mb-3 max-w-[620px] text-[13px] leading-[1.6] text-muted">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded border border-border bg-bg px-2 py-[3px] font-mono text-[10px] text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className={sectionCls}>
      <div className={eyebrow}>PROJECTS</div>
      <div className="flex flex-col gap-4">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}

const SKILL_ICONS: Record<string, SimpleIcon> = {
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siFastapi,
  siFlask,
  siOpenjdk,
  siPostgresql,
  siSqlalchemy,
  siPydantic,
  siMongodb,
  siTailwindcss,
  siGit,
  siDocker,
  siAmazonwebservices,
  siJest,
  siPytest,
  siGithubactions,
};

function brandColor(hex: string) {
  // brand marks that are too dark to read on the dark surface get lifted to a
  // light neutral (covers pure black like Flask/Next and dark navy like AWS)
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.22 ? "C9D1D9" : hex;
}

function BrandIcon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width="26"
      height="26"
      fill={`#${brandColor(icon.hex)}`}
      aria-hidden
    >
      <path d={icon.path} />
    </svg>
  );
}

export function Skills() {
  return (
    <section id="skills" className={sectionCls}>
      <div className={eyebrow}>SKILLS &amp; TOOLS</div>
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-5">
        {SKILLS.map((s) => {
          const icon = SKILL_ICONS[s.icon];
          return (
            <div
              key={s.name}
              className="flex flex-col items-center gap-2.5 rounded-[10px] border border-border bg-surface px-2 py-[18px] transition-colors hover:border-accent"
            >
              {icon ? (
                <BrandIcon icon={icon} />
              ) : (
                <div className="text-[13px] font-bold text-accent">
                  {s.name.slice(0, 2)}
                </div>
              )}
              <div className="text-center text-xs text-muted">{s.name}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative border-l border-border pl-6">
      {items.map((item, i) => (
        <div
          key={item.title}
          className={`relative ${i < items.length - 1 ? "mb-7" : ""}`}
        >
          <span className="absolute -left-[29px] top-1 h-[9px] w-[9px] rounded-full bg-accent" />
          <div className="mb-1 font-mono text-xs text-accent">{item.period}</div>
          <div className="text-[15px] font-bold">{item.title}</div>
          {Array.isArray(item.detail) ? (
            <ul className="mt-2 max-w-[620px] list-disc space-y-1.5 pl-4 text-[13px] leading-[1.6] text-muted marker:text-faint">
              {item.detail.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : (
            <div className="mt-0.5 text-[13px] text-muted">{item.detail}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className={sectionCls}>
      <div className={eyebrow}>EXPERIENCE</div>
      <Timeline items={EXPERIENCE} />
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className={sectionCls}>
      <div className={eyebrow}>EDUCATION</div>
      <Timeline items={EDUCATION} />
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className={sectionCls}>
      <div className={eyebrow}>CONTACT</div>
      <div className="grid gap-8 rounded-[16px] border border-border bg-surface/40 p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-10">
        <div>
          <h3 className="text-3xl font-extrabold">Let&apos;s talk.</h3>
          <p className="mt-4 max-w-[420px] text-[15px] leading-[1.7] text-muted">
            Open to full-stack, backend roles and frontend roles. I usually reply within a day.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-[14px]">
            <a href={`mailto:${EMAIL}`} className="text-accent hover:underline">
              {EMAIL}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-white"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="text-muted hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
