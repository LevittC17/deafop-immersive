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
| `focus-ring` | `3px solid #145E9B` | Visible keyboard focus; offset `3px` |
| `body-font` | `Manrope, system-ui, sans-serif` | Body and UI |
| `display-font` | `Manrope, system-ui, sans-serif` | Headings |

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

## Version 2 — Living Learning World

| Token | Value | Use |
| --- | --- | --- |
| `world-ivory` | `#FBF8F0` | Page canvas |
| `world-sky` | `#6EADD9` | Sky and selected states |
| `world-teal` | `#267C78` | Interactive accents |
| `world-leaf` | `#4F8B5A` | Pathway/nature accents |
| `world-ink` | `#19374A` | Main text |
| `world-muted` | `#526A76` | Supporting text |
| `world-surface` | `#FFFFFF` | UI panels over the scene |
| `world-sun` | `#D78D3B` | Small warm highlights |

## Motion and layout

- Keep motion short and purposeful; use scroll timelines for camera travel, not for basic text readability.
- Respect reduced motion with a still scene and direct access to the same pathway content.
- Use responsive spacing; do not encode a single desktop canvas size into layout tokens.
- Pair color with labels, shapes, and text so pathway identity does not depend on color alone.
