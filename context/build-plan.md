# Build plan

## Delivery sequence

1. **Foundation and brand** — replace the starter screen, add the transparent logo assets, set up page shell, themes, responsive layout, and accessible navigation/auth entry points.
2. **Immersive Shule** — light-mode, photoreal camera-traversed scenes, pathway story, course listing/detail views, and donor recognition.
3. **Learner flow** — profile UI; pathway guidance; course pre-assessment; module lesson and assessment states; progress, completion, certificate, and CV/resume UI.
4. **Scene and interaction pass** — Three.js photo planes, GSAP ScrollTrigger camera choreography, Lenis scroll motion, and responsive story panels.
5. **Accessibility and performance pass** — KSL/captions/transcript surfaces, keyboard/focus behavior, reduced motion, low-bandwidth/static fallback, responsive checks, and media loading strategy.
6. **Frontend integration seams** — define typed contracts for auth, courses, progress, assessments, certificates, CV, analytics, and later mobile synchronization. Do not fake a connected backend.
7. **Deployment** — prepare Render configuration after the user connects the Render MCP and approves the target service/environment.

## Per-feature completion and Git workflow

- Work directly on `main`; do not create a branch per feature.
- Before pushing each feature, run `bun run build` and `bun run lint`. Both must finish with no errors.
- Commit and push each completed feature separately after those checks pass. Do not push an unverified feature.
- Keep each commit message to no more than four sentences; prefer one concise sentence naming the feature.
- If the remote is unavailable or a push is rejected, keep the local commit and report the exact blocker. Do not force-push or rewrite remote history.

## Content and media gates

- Use the photoreal scene plates in `public/assets/world/` for camera-traversed course moments. The Flow film is optional and is not required for the current build.
- Confirm course names, descriptions, durations, donor acknowledgements, and logos against DEAFOP source material before publishing them.
- Review generated learner imagery with KSL users before presenting gestures as accurate KSL.

## Not in this frontend phase

Production auth, payment/donation processing, learner-data storage, assessment scoring, certificate issuance, resume export, analytics collection, and app/LMS sync require separately scoped services and privacy decisions.
