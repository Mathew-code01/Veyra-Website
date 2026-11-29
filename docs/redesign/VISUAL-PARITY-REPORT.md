# Visual Parity Report — VEYRA vs ParakeetAI

**Updated**: 2026-11-29
**Reference URL**: `https://www.parakeet-ai.com/`
**Reference Screenshots**: `docs/redesign/evidence/parakeetai/home-01-y0.png` – `home-13-y10200.png`
**VEYRA Screenshots**: `docs/redesign/evidence/veyra/final-home-1440-top.png`, `final-home-1440-full.png`, `final-home-390-full.png`, `final-login-1440.png`

---

## Homepage Section-by-Section Parity

| # | ParakeetAI Reference Section | VEYRA Equivalent | Parity & Honest Adaptations |
|---|------------------------------|------------------|-----------------------------|
| Header | Sticky top bar, logo, nav links + dropdowns, Sign in + CTA | `src/components/layout/header.tsx` | Sticky backdrop-blur bar, `Product` & `Resources` dropdowns with click-outside/Escape, `Features`, `How it works`, `Privacy`, `Pricing`, `Support`, `Sign in`, `Get VEYRA`, mobile drawer |
| 1 | Hero + Trust Strip + Product UI Frame + 3 Feature Cards | `src/components/marketing/sections/hero.tsx` | Immediate-visible H1 (`opacity: 1` SSR), verified capability pills (no fake user counts), dual CTAs, real Desktop Dashboard + Live Copilot Overlay, animated ambient glow, 3 staggered feature cards |
| 2 | Everything You Need, Mid-Conversation (Dark Coding Bento + 2 Light Cards) | `src/components/marketing/sections/mid-conversation.tsx` | Full-width dark `#0B1330` Coding & System Design card with `coding-copilot-concept.jpg`, animated Whisper waveform card, Cloud/BYOK/Local AI answers card |
| 3 | Dark 5-Card Privacy Advantage (`01`–`05`) | `src/components/marketing/sections/privacy-advantage.tsx` | Exact 5-card dark `#0B1330` grid with `AnimatePresence` expand/collapse; honest capture/storage/local-AI claims (no undetectability/bypass claims) |
| 4 | 6-Tile Verified Platform Strip | `src/components/marketing/sections/privacy-advantage.tsx` | 6-tile grid for Windows, macOS, Linux, Whisper STT, CV & PDF Context, Desktop Overlay |
| 5 | Social Proof / Testimonials | `src/components/marketing/sections/workflow-lifecycle.tsx` | Replaced with 4 honest Real Conversations scenario cards (no fabricated testimonials or customer photos) |
| 6 | Before, During, And After The Call (`01`–`05`) | `src/components/marketing/sections/workflow-lifecycle.tsx` | 5-column numbered workflow with mini preview cards (`01`–`05`) |
| 7 | Transparent Pricing Options (2-column split) | `src/components/marketing/sections/pricing-options.tsx` | Interactive `layoutId` tab switcher (`Subscription`, `Credits`, `BYOK`, `Local AI`), Weekly/Monthly/Yearly selector, max-2-options rule, dynamic `document-analysis-concept.jpg` / `ai-config-concept.jpg` preview |
| 8 | Your Advantage, Anywhere (1+2 Bento) | `src/components/marketing/sections/workspace-showcase.tsx` | Top full-width Desktop Dashboard (`dashboard-overview.png`) + Live Copilot Concept (`live-copilot-concept.jpg`) + Practice Studio (`practice-studio.png`) |
| 9 | Sticky Split FAQ (`Features`, `Privacy`, `Pricing`) | `src/components/marketing/sections/faq-split.tsx` | Sticky left category filter with `layoutId` active bar + smooth `AnimatePresence` accordion (12 questions) |
| 10 | Responsible Use & Policy Statement | `src/components/marketing/sections/responsible-use.tsx` | Editorial muted/ink policy statement respecting employer/school/platform rules |
| 11 | Dark Final CTA Banner | `src/components/marketing/sections/pricing-cta.tsx` | Dark `#0B1330` band with pulsing concentric rings and dual CTAs |
| 12 | Dark Footer | `src/components/layout/footer.tsx` | Dark `#0B1330` footer with 4 link columns (`Product`, `Resources`, `Company`, `Legal`) |

## Remaining Intentional Differences
- No fabricated user counts, star ratings, or customer testimonials (replaced with verified capability pills and honest scenario cards).
- No "undetectable / invisible in Activity Monitor / bypasses tab switching" claims (replaced with real capture-off-by-default, OS `safeStorage`, and local-only AI protections).
- Regional subscription prices and credit packs defer to live Platform data on `/pricing` rather than invented numbers.

## Follow-up review — 2026-11-29

- The hero now pairs the headline and actions with a captured VEYRA dashboard and captured Live Copilot overlay in a responsive split composition. This places actual product UI in the first desktop view while keeping the same reading order on mobile.
- Removed the continuous ambient glow pulse and floating screenshot loop; the product screens now settle after a single short entrance.
- Replaced generated document-analysis, AI-configuration, and speculative live-transcript screens in marketing placements with real desktop captures and accurate captions. The coding visual remains identified as a proposed concept.
- Replaced the stale check-shaped logo path with the faceted mark asset already in the brand directory and updated browser icon metadata.
- Browser review: homepage and pricing rendered on `http://localhost:5173/`; the live NGN monthly plan is returned there. Features and How it works rendered on port 5174 before the expected port was restored. Sign-in, sign-up, and forgot-password rendered on 5173. Document width checks at 1440, 1280, 1024, 768, 390, and 360 px showed no horizontal overflow. The 5174 pricing request was rejected by CORS because that temporary port was not allowed; the expected 5173 origin succeeded. Privacy, FAQ, download, and remaining public routes remain to be verified, so cross-route QA is not complete.
