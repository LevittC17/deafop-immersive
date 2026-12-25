# UI tokens

These are starting tokens for the two light-mode LMS directions. Treat screenshot-derived brand colors as approximate until DEAFOP confirms official values. All foreground/background pairs must be contrast checked before release.

## Shared foundations

| Token | Value | Use |
| --- | --- | --- |
| `space-1` | `0.25rem` | Tight icon/text gap |
| `space-2` | `0.5rem` | Compact control padding |
| `space-3` | `0.75rem` | Card content rhythm |
| `space-4` | `1rem` | Default gap |
| `space-6` | `1.5rem` | Section/card spacing |
| `space-8` | `2rem` | Large spacing |
| `radius-control` | `0.625rem` | Inputs and compact actions |
| `radius-card` | `1rem` | Cards and media surfaces |
| `radius-feature` | `1.5rem` | Hero panels and dialogs |
| `focus-ring` | `3px solid #1F6E65` | Visible keyboard focus; offset `3px` |
| `body-font` | `'DM Sans', system-ui, sans-serif` | Body and UI |
| `display-font` | `'Fraunces', Georgia, serif` | Editorial display headings |

## Version 1 — DEAFOP Learning Hub

| Token | Value | Use |
| --- | --- | --- |
| `hub-brand-blue` | `#2867B2` | Brand actions and links; approximate from screenshot |
| `hub-brand-green` | `#4D8B3C` | Growth accents; approximate from screenshot |
| `hub-ink` | `#17324D` | Primary text |
| `hub-muted` | `#52677A` | Secondary text |
| `hub-canvas` | `#F3F5EF` | Soft neutral page background |
| `hub-surface` | `#FFFDF8` | Warm white cards and forms |
| `hub-border` | `#D9E0DA` | Dividers and borders |
| `hub-warm` | `#F2B45B` | Small highlight only |
| `hub-pathway-blue` | `#EAF2FA` | Soft blue pathway card |
| `hub-pathway-green` | `#EDF4E9` | Soft green pathway card |
| `hub-pathway-gold` | `#FBF0DF` | Soft warm pathway card |

## Version 2 — Living Learning World (Golden-Hour Savannah & Warm Ivory)

| Token | Value | Use |
| --- | --- | --- |
| `world-alabaster` | `#FAF6EE` | Lower light-mode page canvas |
| `world-surface` | `#FFFDF9` | Light-mode cards, dialogs, and footer surfaces |
| `world-border` | `#E2DCCE` | Warm sand dividers and card borders |
| `world-ink` | `#162621` | Primary text on light surfaces |
| `world-muted` | `#4E5F58` | Supporting text on light surfaces |
| `world-teal` | `#1F6E65` | Primary interactive CTA accent (`#175850` hover) |
| `world-ochre` | `#E4A24B` | Cinema eyebrows, progress bar, and warm highlights |
| `world-scrim` | `#141A16` | Directional cinema scrims and frosted dark-stage header |
| `world-cinema-ink` | `#FAF6EE` | Display headings over cinema scrims |
| `world-cinema-body` | `#E8E2D5` | Body copy over cinema scrims |

## Motion and layout

- Keep motion short and purposeful; use scroll timelines for camera travel, not for basic text readability.
- Respect reduced motion with a still scene and direct access to the same pathway content.
- Use responsive spacing; do not encode a single desktop canvas size into layout tokens.
- Pair color with labels, shapes, and text so pathway identity does not depend on color alone.
