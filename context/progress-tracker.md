# Progress tracker

Checkboxes are updated only when the feature is implemented and verified. For every feature push, `bun run build` and `bun run lint` must both pass first.

## Immersive Shule experience

- [x] Move V2 into this standalone repository and remove the design switch from navigation.
- [x] Add the transparent DEAFOP logo, responsive navigation, learner entry dialog, and partner recognition.
- [x] Add photoreal campus arrival, sports practice, pastry entrepreneurship/pitching, and technology scenes.
- [x] Load scene plates in Three.js and travel between them with ScrollTrigger camera movement.
- [x] Integrate Lenis with GSAP ScrollTrigger and keep pathways/course choices in semantic HTML.
- [x] Preserve pathway catalogue dialogs, learner profile UI preview, and donor recognition.
- [ ] Add an optional 15-second-or-longer Flow hero film if approved for a future iteration.

## Market-facing website workstream

- [ ] Confirm repository and deployment boundary for the DEAFOP public website.
- [ ] Build public landing page that explains DEAFOP and invites learners/partners into Shule.
- [ ] Add accessible public-site hero and pathway discovery.
- [ ] Add verified impact, program, partner, and donor recognition sections.
- [ ] Add contact and clear navigation between public site and Shule.

## Cross-cutting and future integrations

- [ ] Verify keyboard navigation, focus visibility, labels, contrast, captions/transcripts, and reduced motion.
- [ ] Verify responsive layouts and low-bandwidth/static fallbacks.
- [ ] Define frontend analytics events and privacy/consent requirements before collecting data.
- [ ] Define API contracts for auth, courses, assessments, progress, certificates, and CV data.
- [ ] Connect frontend to approved backend services; do not simulate persistence as production data.
- [ ] Define and implement LMS/mobile progress synchronization when app scope resumes.
- [ ] Prepare Render deployment once the user connects the Render MCP.
