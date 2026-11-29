# VEYRA motion design specification

**Updated:** 2026-11-28

## Reference observations

The ParakeetAI homepage uses a compact sticky header and a strong, mostly static hero/product composition. The page's visual rhythm comes from section changes, product previews, and interaction affordances; the reference does not require continuous motion to make the content feel active. VEYRA adopts the structural lesson while keeping its own brand and content.

## VEYRA rules

| Element | Trigger | Behavior | Duration / easing | Reduced motion |
|---|---|---|---|---|
| Hero copy | Initial render | Visible immediately; no opacity gate | None | Same |
| Hero product frame | Initial render | One coordinated opacity + 14px rise | 550ms, ease-out `[0.22, 1, 0.36, 1]` | Instant |
| Header | Scroll | Sticky surface remains stable; no height or layout change | CSS surface transition only | Same |
| Navigation dropdown | Click / Escape / outside click | Discrete open/close; no spring or bounce | Existing short 140ms transition | Instant |
| Mobile navigation | Menu button | Compact fade/vertical reveal; content stays in document flow below header | Existing 160ms transition | Instant |
| Section reveal | Scroll into view | One-time reveal of related content group | Existing `ScrollReveal` timing; never translate individual words | Content remains visible without JS |
| Feature cards | Hover/focus | Border/color/shadow feedback; icon movement limited to 1.1 scale | 150ms | Instant |
| Buttons | Hover/active/focus | Small elevation and color feedback; no bounce | 150–200ms | Instant |
| FAQ | Click | Content disclosure and selected category state | Existing short opacity/height transition | Instant |

## Motion constraints

- No continuous decorative oscillation, pulse, shimmer, or random word movement on marketing pages.
- No animation may be the only way content becomes visible.
- Keep text stationary and legible; coordinate motion at the component or section level.
- Keep state changes immediate enough for navigation and form use.
- Honor `prefers-reduced-motion` through the shared motion primitives and CSS fallback.
- Keep the actual product screenshots still. Do not imply that the marketing image is a live desktop session.

## QA checks

- Confirm reduced-motion mode does not leave hidden content or slow interactions.
- Verify the hero settles without layout shift and its two screenshots remain aligned at 1440, 1024, 768, 390, and 360 px.
- Verify keyboard users can open/close navigation and FAQ states without relying on hover.
- Scroll the full homepage and confirm reveals do not repeat or cause text to jump.
