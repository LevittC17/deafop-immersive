# Code standards

## TypeScript and React

- Use TypeScript for application code and keep strict compiler checks enabled.
- Define explicit types for pathway/course/module data, route params, and service responses.
- Avoid `any`, unsafe type assertions, duplicated content literals, and non-null assertions except where a documented invariant requires one.
- Build small React components around user-visible responsibilities. Keep state close to the component that owns it; extract hooks when behavior is reused.
- Use stable keys and controlled form fields. Keep render functions free of side effects.
- Prefer semantic HTML before ARIA. Add ARIA only when native semantics do not express the behavior.

## Naming and files

- Use PascalCase for React component files and components; camelCase for functions, hooks, and values; kebab-case for route slugs and static asset filenames.
- Name booleans positively (`isOpen`, `hasTranscript`) and event handlers by action (`handleSubmit`).
- Keep CSS classes descriptive and scoped to their component or feature.
- Store user-facing copy with its feature/content data when that makes translations and review easier.

## Accessibility and media

- All actions must work by keyboard and show a visible focus state.
- Use descriptive labels, error messages, and instructions for form controls.
- Captions, transcripts, and KSL video links must be reachable beside the associated media/content.
- Do not use color, audio, animation, or Three.js canvas as the only way to communicate a state.
- Give decorative imagery empty alt text; provide concise alt text when an image conveys content.
- Honor reduced-motion preferences and pause any decorative motion when requested.

## Dependencies and safety

- Prefer existing project dependencies. Add a dependency only when it solves a stated product need and its use is recorded in `librar-docs.md`.
- Do not commit generated build output, local `.env` files, API keys, or learner personal data.
- Keep external analytics, auth, and data APIs disconnected until their purpose, consent, and configuration are agreed.

## Verification

- Before pushing a feature, run `bun run build` and `bun run lint`; fix all errors first.
- Do not claim a feature is complete if the UI is only a static placeholder for a required interaction.
