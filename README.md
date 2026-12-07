# Anirudh S.K. — Portfolio

React + TypeScript + Vite + Tailwind CSS v4, with `motion` for animation.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Where things live

| What | File |
|---|---|
| Name, links, education, journey, “Always Exploring” | `src/data/site.ts` |
| Projects (cards + case studies) | `src/data/projects.ts` |
| Skills and their icons | `src/data/skills.ts` |
| Bespoke project diagrams | `src/components/projects/previews.tsx` |
| Theme colours and fonts | `src/index.css` (`@theme`) |

Content is data-driven. Adding a project, a skill or a timeline entry means editing one array.

## Before you publish

- [ ] `src/data/site.ts`: replace the **email** and **LinkedIn** placeholders. Until you do, the contact section shows them as “Add your … in src/data/site.ts”.
- [ ] Put your résumé at `public/resume.pdf`. Every “Download Resume” button links there.
- [ ] Confirm each project’s GitHub repo is public. Some aren’t linked on purpose (see below).

## Project content rules

Every project in `projects.ts` was written from its source folder, and the folder is noted in a comment above each entry. Only claims verifiable from code or docs are included. Work that is designed but not built, or built but not run, is labelled as such (for example AMAUN’s “In progress”, Prod AI’s Redis note).

- `status: 'draft'` shows a project only in `npm run dev`. `'in-progress'` shows a badge.
- `credit` adds a label such as “Team project”.
- `preview.kind`: `'image'` for a screenshot in `public/projects/<slug>/`, `'pipeline'` for an auto-drawn flow diagram of up to 6 stages, or `'diagram'` for a custom React diagram.

## Adding a skill

Append to a group in `src/data/skills.ts`. Use `si(siName)` for a [simple-icons](https://simpleicons.org) logo, or `mono('ab')` for a small text badge when no logo exists.
