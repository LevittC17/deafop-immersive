# Memory — Immersive Shule Scroll and Search Update

Last updated: 2026-12-25 08:07 UTC

## What was built

- Added `@playwright/cli` as a project dev dependency in `package.json` and `bun.lock`.
- Updated `src/components/ImmersiveWorld.tsx` so scene videos are non-looping and paused; ScrollTrigger instances are now created after media has loaded and set their current frame from section scroll progress.
- Reduced camera travel values to avoid extreme zooming into the photo planes.
- Added a course search button to the header in `src/App.tsx`, with a dialog that filters catalogue courses live and opens the related pathway.
- Simplified immersive desktop navigation styling and added search dialog styles in `src/App.css`.

## Decisions made

- Scene video progress should follow scroll and hold its frame when scrolling stops.
- The ball/scene transition should resolve into the next learning moment; full choreography still needs visual tuning.
- Use Blackcherry references for scroll-led chapters and persistent navigation behavior, not as a visual style template.

## Problems solved

- The first scrub implementation created ScrollTriggers before the scene media array was populated, so no video triggers were installed. Triggers now initialize after the poster/media promise completes.
- Playwright CLI and Chromium are installed. In this environment, use `PLAYWRIGHT_MCP_BROWSER=chromium`, `PLAYWRIGHT_BROWSERS_PATH=/tmp/playwright-browsers`, and `XDG_CACHE_HOME=/tmp/pw-cache` with CLI commands.

## Current state

- `bun run build` passes. Bundle emits the existing large-chunk warning.
- Playwright desktop page loads with no browser errors and no horizontal overflow. Course search opens and displays catalogue results.
- Mobile viewport at 390px had no horizontal overflow in the prior pass; rerun mobile checks after the latest scene-trigger fix.
- The Three.js scene rendered black in the desktop screenshot, and Playwright evaluation found no DOM video elements. Scene visuals and scroll-scrub behavior are therefore not verified. Investigate why the scene canvas/renderer is black and why the in-effect-created video elements are not visible to page evaluation; then retest scene frames while scrolling and paused-at-rest behavior.
- `public/favicon.svg` and `public/icons.svg` deletions are intentional per user. Existing untracked `.agents/`, `context/ui-audit.md`, and `skills-lock.json` remain; inspect before cleanup or committing.

## Next session starts with

1. Run `/remember restore`.
2. Start Vite and use Playwright desktop/mobile. Diagnose and fix the black Three.js scene before judging the new scroll-scrub behavior.
3. Verify that scene video frames change with scroll and hold when scroll stops; check chapter transitions, search dialog/results, mobile menu/search, overflow, and console output.
4. Run `bun run build`, `bun run lint`, and `git diff --check` after fixes.

## Open questions

- Why did the scene canvas render black despite successful poster and video network responses?
- Playwright evaluation found no page `<video>` elements despite their being created in the Three.js effect. Confirm whether media creation timing or evaluation context explains this.
- `/imprint audit` baseline is still pending user review.
- Push to GitHub when network/DNS permits.
