# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers who screen candidates for senior engineering roles. Many of them use an applicant tracking system (ATS) or an AI tool to read the page before a person does. Their job is to decide quickly if Santiago is senior enough to contact.

Clients, founders and other engineers also visit. They are a secondary audience.

## Product Purpose

This is the personal portfolio and blog of Santiago Bugnón. It shows his record: client projects, personal projects, open source packages, small web tools and, later, written posts. The site succeeds when a recruiter or hiring manager reads the record and contacts him about a role.

## Positioning

Santiago is a full stack engineer who is also the co-founder and CTO of Nebula Solutions and an independent security researcher. He builds a system end to end and he also knows how systems break. The current hero line says it: "I build software that scales and break the kind that doesn't."

## Operating Context

- Visitors arrive from a CV, LinkedIn, GitHub or npm link. Most of them read the first screen and scan the project list.
- ATS and AI tools read the HTML. They do not run animations.
- The site is a static export (Next.js 16 Pages Router, `output: "export"`). GitHub Actions deploys it to GitHub Pages on each push to `main`. There is no server.

## Capabilities and Constraints

Current routes:

- `/` home: hero, about, selected work, writing
- `/projects` and `/projects/[slug]`: sixteen projects, each marked `client`, `product` (an own product of Nebula Solutions) or `personal`
- `/packages`: removed. `/tools` lists the tools, packages, repositories and agent skills
- `/tools`: an index for three tool apps (Schema Form Sandbox, Sonus Playground, Color Unifier)
- `/blog`: a list page. There are no posts and no post page.

Requested changes (confirmed in the redesign request):

- Merge the packages page and the tools index into one simpler page.
- The work pages show personal projects and client projects.
- The blog must be ready for posts that Santiago will write later.
- Use Motion (Framer Motion) for animation. The hero signature draws itself.
- Show the head portrait as ASCII art.
- Keep the content readable for machines.

Constraints:

- The static export has no server. Each page must give its full content as HTML without JavaScript.
- The package manager is pnpm. The UI stack is Tailwind v4 and shadcn.

Not decided:

- The request says "readable for ast or ai's". This file reads it as ATS and AI crawlers. This is an inference.
- The tool apps keep their own interface. This is an assumption.
- The source format for blog posts is open.

## Brand Commitments

- Name: Santiago Bugnón. Contact: santibugnon86@gmail.com.
- Assets: the handwritten signature (`public/assets/signature.png`) and the head portrait (`public/assets/me.png`).
- Visual constraints that the user made binding:
  - A Renaissance or Romanticism style.
  - Liquid glass on the chrome only: the nav bar, menus and one hero lens. Cards, sections and text blocks stay solid. This is a project exception to the global rule against translucent backgrounds.
  - Dark mode is the preferred ground ("maybe keeping the dark mode").
  - No pastel colors. No emojis.
- Tone: professional. The site must be readable and attractive, and must show seniority and confidence.

## Evidence on Hand

- Sixteen projects with screenshots in `public/assets/screenshots/`, data in `src/data/projects.ts`.
- Three tools in `src/data/tools.ts`. Packages, repositories and agent skills in `src/data/open-source.ts`.
- Outcome figures for the Nebula Solutions projects (the `result` field). The source is the case studies on nebulasolutions.com.ar, read on 2026-12-12.
- Roles, education, certifications and principles in `src/data/experience.ts`. The current pages do not show this data.
- Absent: posts, testimonials, client quotes, a CV file and any metric that the Nebula Solutions case studies do not give. Do not invent them.

## Product Principles

1. The record leads. Real projects, roles and dates are real text on the page.
2. A person understands the page in thirty seconds. A machine understands it without JavaScript.
3. Seniority shows through restraint and precision, not through claims.
4. Expression never reduces legibility.
