# DEAFOP Shule Immersive

Standalone Vite and React frontend for the Immersive Shule LMS experience. It uses photoreal scene plates with Three.js camera movement, GSAP ScrollTrigger, and Lenis. The Classic LMS lives in the sibling `deafop-shule` repository.

## Local development

```sh
bun install
bun run dev
```

## Validation

```sh
bun run build
bun run lint
```

The course catalog and learner dialogs are frontend previews. Auth, learner data, assessment scoring, course progress, certificates, resume generation, analytics, and app synchronization need backend services before production use.
