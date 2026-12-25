# Library and tool notes

The filename is intentionally `librar-docs.md` to match the requested name.

## Installed baseline

| Library/tool | Current role | Notes |
| --- | --- | --- |
| React 19 | UI components and state | Installed in `package.json`. |
| React DOM 19 | Browser rendering | Installed. |
| Vite 8 | Local development and production bundling | `bun run dev`, `bun run build`, `bun run preview`. |
| TypeScript 6 | Typed frontend code | Build runs TypeScript project checks. |
| ESLint 10 | Static linting | Run with `bun run lint`. |
| Bun | Package scripts and lockfile workflow | Preserve `bun.lock`; use `bun install` for dependency changes. |

## Planned libraries

| Library | Planned purpose | Status / guardrail |
| --- | --- | --- |
| GSAP + ScrollTrigger | Scroll-linked camera/section choreography for immersive version | Installed. Register/clean up triggers with component lifecycle; avoid animating essential text out of reach. |
| Lenis | Optional smooth-scroll integration | Installed. Confirm compatibility with ScrollTrigger; respect reduced motion and native keyboard/touch scrolling. |
| Canvas 2D Frame Sequence | Scroll-scrubbed WebP frame sequences extracted from the 5 scene MP4s | Replaces Three.js `<video>` texture scrubbing to eliminate H.264 seek stalls, pixel-destroying z-zoom, and WebGL ReadPixels warnings while enabling 60fps bi-directional scrubbing and custom canvas wipes (e.g., ball-iris reveal). |
| Three.js | Legacy / optional 3D utility | Still installed in `package.json`; not used by the frame-sequence cinema stage. Can be removed when no 3D mesh scenes are planned. |
| Google Flow | Generate the short cinematic hero video outside the app | No Flow connector surfaced in the available ChatGPT plugin search. Use the prepared prompt/reference frames in Flow manually; store the approved exported clip in a version-controlled media location only if licensing and size allow. |

Do not add a Three.js React wrapper, router, animation package, or analytics SDK without first recording the chosen package and reason here. Keep the app's normal pathway/course UI independent of the rendering stack.

## Media constraints

- The 20-minute orientation video is separate from the short decorative Flow hero film.
- Prefer poster images, lazy/deferred media loading, user-controlled playback, captions, and transcript links.
- Large videos should not be duplicated in multiple folders or embedded as base64.
