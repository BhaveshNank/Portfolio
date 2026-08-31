# Bhavesh Nankani — Portfolio

Personal portfolio site. Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion.

## Features

- Left sidebar nav with scroll-spy active highlighting via `IntersectionObserver`
  (`hooks/useActiveSection.ts`) and a Framer Motion `layoutId` active pill.
- Top bar: logo · ⌘K search modal · live clock · GitHub · LinkedIn.
- Sections: Introduction · About Me · Projects · Skills & Tools · Experience ·
  Education · Contact.
- Project cards: screenshot, title, description, tech-stack pills, Code + Live links.
- Mobile responsive: sidebar collapses to a hamburger drawer.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

## Deploy

Push to GitHub and import in Vercel — zero config, or run `vercel`.

## Content

Links, projects, skills, experience and education content live in `lib/data.ts`.
Assets live in `public/` (`profile.jpeg`, `projects/*`, `Bhavesh_Nankani_resume.pdf`).
