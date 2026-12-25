# Frontend architecture

## Current baseline

The repository is a Vite single-page application using React and TypeScript. It contains the standalone Immersive Shule landing experience, shared navigation and dialogs, temporary catalogue data, and a Three.js photo-scene world.

## Proposed application structure

Keep page composition separate from reusable UI and content definitions. Suggested structure:

```text
src/
  app/                  # app shell, route table, global providers
  pages/                # learner landing, pathway, course, lesson, profile
  features/             # auth UI, assessments, progress, certificates, CV
  components/           # shared navigation, cards, dialogs, media controls
  data/                 # typed temporary pathway and course catalogue
  styles/               # tokens, themes, global and accessibility styles
  three/                # optional immersive scene and cleanup-aware hooks
```

Adjust this layout to the codebase as it grows; avoid empty directories or abstractions without callers.

## Routes

Use stable, shareable routes for core learning content. Initial route suggestions:

- `/` — Shule learner landing and pathway overview.
- `/pathways/:pathwaySlug` — pathway details and course list.
- `/courses/:courseSlug` — course information and pre-assessment entry.
- `/learn/:courseSlug/:moduleSlug` — lesson and module assessment shell.
- `/profile` — learner profile and progress summary.

Whether the public DEAFOP website shares this Vite app or remains a separate deployment is an open product decision. Do not mix its route tree into this LMS without an explicit decision.

## Data boundaries

- Represent pathways, courses, modules, accessibility formats, assessments, and completion requirements with TypeScript types.
- Start with verified catalogue data or clearly labelled placeholders. Keep content out of large JSX blocks.
- Isolate temporary/mock data behind a repository or service interface so a future API can replace it.
- Treat auth, learner profiles, assessment results, progress, certificate issuance, CV generation, analytics persistence, and mobile sync as future service boundaries.
- Never store personal learner information in local storage as a substitute for an account service.

## Immersive experience

Keep the cinema stage independent from core HTML UI. Use a single fixed full-bleed 2D `<canvas>` scrubbing pre-extracted WebP frame sequences (from `public/assets/frames/`) to play photoreal arrival, sports, pastry/enterprise, technology, and showcase chapters smoothly at 60fps in both scroll directions. Use GSAP ScrollTrigger to coordinate chapter progress, directional scrims, and intentional scene transitions (including the circular ball-to-lens iris wipe from Sports into Pastry) with the alternating HTML story panels, and Lenis for smooth scrolling. Pathway selection, course search, and course details remain semantic HTML and keyboard-operable.

Provide a static poster fallback when `prefers-reduced-motion` is enabled or while frames load. Respect `prefers-reduced-motion` by disabling Lenis smooth scrolling and frame scrubbing without removing any pathway or course content.

## Deployment boundary

Build output is Vite's `dist/`. Render deployment configuration and secrets are deferred until the app shape is approved. Ask the user to connect Render MCP when deployment work is ready.
