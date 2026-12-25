# UI Consistency Audit

Audit scope: current frontend files in `src/` plus the existing `context/ui-registry.md`.

## Registry findings

`context/ui-registry.md` is currently a component responsibility/status list, not a visual pattern registry. Its `WorldScene` row still describes image planes, while the scene now uses scroll-activated video textures. Preserve the existing component entries and update the relevant row if the proposed visual baseline is approved.

## Conflicts found

### Radius

The stylesheet uses 18 distinct radius declarations, from 2px/7px through 22px, plus 50% and 999px. Examples include 9px navigation outlines, 10px inputs, 12px buttons, 14px partner cards, 17px pathway cards, and 20–22px dialogs. Several are intentional by component type, but the radius scale is not documented.

Recommendation: retain a small component-based scale: 10px for compact controls, 12px for buttons and small panels, 16px for cards, 20px for dialogs, and 999px for chips. Use circular radii only for icons/marks.

### Backgrounds and colors

The app has two intentional palettes: Classic (`--ink: #17324d`, blue accent) and Immersive (`--ink: #19374a`, teal accent). Both use CSS custom properties, but many component declarations bypass them with raw hex colors, especially overlays, card tints, shadows, and states. There are 144 distinct file/line hex-color occurrences across `src/App.css`, `src/index.css`, and `src/components/ImmersiveWorld.tsx`.

Recommendation: treat the two theme token sets as intentional; define shared semantic tokens for text, muted text, surface, line, accent, focus, and overlay opacity. Keep explicit photo-overlay values as documented exceptions.

### Text sizes and weights

Text sizing ranges from 9px metadata to 75px hero headings, with many intermediate one-off sizes. The immersive hero and chapter headings now share responsive sizing; Classic and Immersive hero scales differ by design. Body text, captions, nav labels, tags, and card copy do not yet follow a documented size scale.

Recommendation: preserve separate Classic and Immersive display-heading scales; standardize labels/captions, body, card titles, and navigation around a small type scale. Keep the immersive 21px nav as an intentional design choice if approved.

### Spacing

Padding and gaps use many individual values rather than a named scale. Layout spacing is responsive and often component-specific, but repeated values (8, 12, 16, 24, 32px) can form a reusable baseline.

Recommendation: use an 8px-based spacing scale for component internals and retain larger section spacing as layout-specific values.

### Interactive states

Focus rings are globally defined in `src/index.css`; buttons, links, cards, dropdown items, and dialogs also define local hover/focus behavior. Transition timings vary from 180ms to 450ms, with immersive card motion intentionally longer. The global reduced-motion rule is present, while the immersive motion system does not currently have component-specific alternatives.

Recommendation: retain a clear global focus ring; standardize ordinary color/hover transitions around 180–240ms, and document longer scroll-linked or 3D motion as an immersive exception.

### Shadows

Shadows are defined locally for buttons, dialogs, cards, dropdowns, and overlays. Classic pathway cards suppress their shadow; immersive pathway cards inherit the base card shadow. This is not a consistent documented rule.

Recommendation: use no shadow for floating photo-overlay text, subtle elevation for interactive cards, and stronger elevation for dialogs only.

## Recommended baseline

| Property | Recommended pattern |
| --- | --- |
| Main text | `var(--ink)` |
| Supporting text | `var(--muted)` |
| Surface | `var(--surface)` |
| Border | `1px solid var(--line)`; translucent white only over photography |
| Button radius | `12px` |
| Card radius | `16px` |
| Dialog radius | `20px` |
| Chip radius | `999px` |
| Heading font | Manrope, weight 800 |
| Body font | DM Sans, weight 400–600 |
| Focus | Existing 3px high-contrast `:focus-visible` outline |
| Standard interaction transition | 180–240ms |
| Shadows | Minimal on cards, stronger on dialogs; avoid on floating text |

## Hardcoded hex values found

The following are exact file/line matches from the UI source scan:
- `src/App.css:106` — `#dce3dc`
- `src/App.css:106` — `#eaf0e9`
- `src/App.css:107` — `#fff`
- `src/App.css:10` — `#f2b45b`
- `src/App.css:111` — `#e9f0eb`
- `src/App.css:114` — `#d8e4e8`
- `src/App.css:114` — `#ffffffc7`
- `src/App.css:118` — `#dfeaec`
- `src/App.css:119` — `#fff`
- `src/App.css:128` — `#19374a08`
- `src/App.css:129` — `#445b6b`
- `src/App.css:134` — `#eeefe8`
- `src/App.css:144` — `#16334c66`
- `src/App.css:145` — `#132f4840`
- `src/App.css:145` — `#17324d`
- `src/App.css:145` — `#fff`
- `src/App.css:145` — `#ffffffd9`
- `src/App.css:147` — `#25435b`
- `src/App.css:147` — `#d9e3e9`
- `src/App.css:147` — `#fff`
- `src/App.css:148` — `#eff5f8`
- `src/App.css:150` — `#5a7080`
- `src/App.css:152` — `#e0e8ed`
- `src/App.css:152` — `#fbfcfd`
- `src/App.css:153` — `#2867b2`
- `src/App.css:153` — `#e7f0f7`
- `src/App.css:154` — `#36744a`
- `src/App.css:154` — `#e7f2e8`
- `src/App.css:155` — `#976124`
- `src/App.css:155` — `#faf0df`
- `src/App.css:157` — `#668092`
- `src/App.css:159` — `#607687`
- `src/App.css:161` — `#617583`
- `src/App.css:161` — `#f1f5f6`
- `src/App.css:163` — `#2867b2`
- `src/App.css:165` — `#3f586a`
- `src/App.css:165` — `#dbe5ea`
- `src/App.css:165` — `#f8fafb`
- `src/App.css:169` — `#415a6b`
- `src/App.css:169` — `#eef4f5`
- `src/App.css:170` — `#eff6f8`
- `src/App.css:171` — `#2867b2`
- `src/App.css:172` — `#4e6778`
- `src/App.css:174` — `#425c6e`
- `src/App.css:175` — `#17324d`
- `src/App.css:175` — `#cbd9e2`
- `src/App.css:175` — `#fbfcfd`
- `src/App.css:176` — `#8595a1`
- `src/App.css:179` — `#6a7f8d`
- `src/App.css:180` — `#285d36`
- `src/App.css:180` — `#edf7ed`
- `src/App.css:187` — `#19374a`
- `src/App.css:18` — `#19374a`
- `src/App.css:190` — `#173b4a`
- `src/App.css:190` — `#fff`
- `src/App.css:190` — `#ffffffc9`
- `src/App.css:191` — `#145e58`
- `src/App.css:191` — `#fff`
- `src/App.css:191` — `#ffffff2b`
- `src/App.css:192` — `#145e58`
- `src/App.css:193` — `#fff9`
- `src/App.css:194` — `#dceff4`
- `src/App.css:196` — `#173b4a`
- `src/App.css:196` — `#fbf8f0e8`
- `src/App.css:196` — `#ffffff`
- `src/App.css:197` — `#267c78`
- `src/App.css:198` — `#267c78`
- `src/App.css:19` — `#526a76`
- `src/App.css:201` — `#fff`
- `src/App.css:201` — `#fff8`
- `src/App.css:203` — `#294653`
- `src/App.css:205` — `#267c78`
- `src/App.css:205` — `#267c7828`
- `src/App.css:206` — `#1b655f`
- `src/App.css:207` — `#536a72`
- `src/App.css:207` — `#d9e0d9`
- `src/App.css:208` — `#ba7c34`
- `src/App.css:20` — `#fbf8f0`
- `src/App.css:213` — `#4d6471`
- `src/App.css:215` — `#426257`
- `src/App.css:215` — `#d7e1d7`
- `src/App.css:215` — `#fffdf7`
- `src/App.css:217` — `#fbf8f0f5`
- `src/App.css:219` — `#fbf8f0b8`
- `src/App.css:219` — `#ffffffbd`
- `src/App.css:21` — `#fffefa`
- `src/App.css:221` — `#526a76`
- `src/App.css:224` — `#304d5710`
- `src/App.css:224` — `#fbf8f0e8`
- `src/App.css:224` — `#fff`
- `src/App.css:226` — `#fffdf8`
- `src/App.css:228` — `#fbf8f0f0`
- `src/App.css:22` — `#dcdcd0`
- `src/App.css:233` — `#17324d12`
- `src/App.css:234` — `#fbf8f0d9`
- `src/App.css:234` — `#fff8`
- `src/App.css:23` — `#267c78`
- `src/App.css:24` — `#1b655f`
- `src/App.css:25` — `#4f8b5a`
- `src/App.css:26` — `#d78d3b`
- `src/App.css:2` — `#17324d`
- `src/App.css:30` — `#17324d`
- `src/App.css:30` — `#17324d33`
- `src/App.css:30` — `#fff`
- `src/App.css:316` — `#fbf8f0aa`
- `src/App.css:316` — `#fbf8f0d9`
- `src/App.css:3` — `#536c7e`
- `src/App.css:44` — `#17324d1c`
- `src/App.css:4` — `#f3f5ef`
- `src/App.css:58` — `#f1f4ee`
- `src/App.css:58` — `#f1f5f3`
- `src/App.css:58` — `#f6f4ed`
- `src/App.css:58` — `#f7f4ec`
- `src/App.css:5` — `#fffdf8`
- `src/App.css:68` — `#51677b`
- `src/App.css:6` — `#d9e0da`
- `src/App.css:71` — `#1b496208`
- `src/App.css:71` — `#1b496214`
- `src/App.css:71` — `#d8dfdb`
- `src/App.css:71` — `#fffefa`
- `src/App.css:73` — `#526d7f`
- `src/App.css:75` — `#7d8990`
- `src/App.css:76` — `#e6eef0`
- `src/App.css:7` — `#2867b2`
- `src/App.css:80` — `#eaf2f8`
- `src/App.css:81` — `#6a7c89`
- `src/App.css:81` — `#e8eef2`
- `src/App.css:88` — `#19374a0a`
- `src/App.css:88` — `#fff`
- `src/App.css:89` — `#19374a12`
- `src/App.css:8` — `#175391`
- `src/App.css:97` — `#3978b7`
- `src/App.css:97` — `#eaf2fa`
- `src/App.css:98` — `#4f9165`
- `src/App.css:98` — `#edf4e9`
- `src/App.css:99` — `#a96e27`
- `src/App.css:99` — `#fbf0df`
- `src/App.css:9` — `#4d8b3c`
- `src/components/ImmersiveWorld.tsx:36` — `#dceff4`
- `src/index.css:10` — `#19324a`
- `src/index.css:11` — `#f6f9fc`
- `src/index.css:23` — `#2867b2`
- `src/index.css:23` — `#fff`
- `src/index.css:24` — `#145e9b`
