# Redesign Progress

**Updated**: 2026-11-29

## 0. Visual quality follow-up
- **Status**: In progress
- **Audit**: `docs/redesign/VISUAL-AUDIT.md`
- **Motion rules**: `docs/redesign/MOTION-DESIGN-SPEC.md`
- **Changes**: Reframed the hero around the real desktop capture and Live Copilot overlay; removed the ambient pulse and floating screenshot loop; switched the shared mark from the older check-shaped icon to the faceted brand SVG; updated browser icon metadata; replaced generated document/configuration/live-copilot previews with captured desktop images.
- **Verification**: Homepage renders at `http://localhost:5173/`; document width checks at 1440, 1280, 1024, 768, 390, and 360 px report no horizontal overflow. Pricing returns the live NGN 44,985 monthly plan on the expected origin. Sign-in, sign-up, and forgot-password render. `pnpm typecheck` and `pnpm lint` pass. The default Vitest run and a one-worker run both failed to start workers in this environment; the production build is in progress.
- **Next**: Retest Vitest in a stable worker environment; complete remaining supporting-route visual checks.

## 1. Recovery & Baseline
- **Status**: Complete
- **Backup branch**: `backup/pre-antigravity-redesign` (created from `feat/veyra-website-redesign` at `00fef64`)
- **Report**: `docs/redesign/LOCAL-RECOVERY-REPORT.md`
- **Fixes**: Removed conflicting shadcn oklch `:root` block in `src/app/globals.css`; created `.env.local` for local dev; kept `pnpm dev` running on `http://localhost:5173`.

## 2. Reference & Product Research
- **Status**: Complete
- **ParakeetAI Homepage Audit**: `docs/redesign/reference/parakeetai/HOMEPAGE-SECTION-BY-SECTION.md` (12 sections, 10,861px, 13 CDP screenshots saved in `docs/redesign/evidence/parakeetai/`)
- **ParakeetAI Page Inventory**: `docs/redesign/REFERENCE-PAGE-INVENTORY.md`
- **Veyra Desktop Capability Matrix**: `docs/redesign/VEYRA-FEATURE-AND-CAPABILITY-MATRIX.md` (inspected `C:\Users\MATTHEW\Desktop\Veyra` v0.5.6)
- **Real Desktop Assets**: Copied verified Desktop screenshots to `public/images/desktop/` (`dashboard-overview.png`, `live-copilot-overlay.png`, `practice-studio.png`, `documents-library.png`, `candidate-profile.png`, `onboarding.png`).

## 3. Shared Foundation & Homepage (`http://localhost:5173/`)
- **Status**: Complete & Visually Verified
- **Header (`src/components/layout/header.tsx`)**: Sticky backdrop-blur bar with `Product` and `Resources` dropdowns (click-outside + Escape handling), `Features`, `How it works`, `Privacy`, `Pricing`, `Support`, `Sign in`, `Get VEYRA`, and responsive mobile drawer.
- **Footer (`src/components/layout/footer.tsx`)**: Dark `#0B1330` editorial footer with 4 link columns (`Product`, `Resources`, `Company`, `Legal`).
- **Homepage Sections (`src/app/(marketing)/page.tsx`)**:
  1. `HeroSection` (`hero.tsx`): Verified capability pills, instant-visible H1 (`opacity: 1` on SSR), dual CTAs, real Desktop Dashboard + Live Copilot Overlay showcase, and 3-card feature row.
  2. `MidConversationSection` (`mid-conversation.tsx`): Full-width dark Coding & System Design bento card + 2-column Speech Recognition & Context-Grounded AI Answers cards.
  3. `PrivacyAdvantageSection` (`privacy-advantage.tsx`): Dark 5-pillar Privacy-First Advantage (`01`–`05` interactive expand cards) + 6-tile OS & Core Capability strip.
  4. `WorkflowLifecycleSection` (`workflow-lifecycle.tsx`): 4-card Real Conversations scenarios + 5-step Before, During, And After The Interview lifecycle.
  5. `PricingOptionsSection` (`pricing-options.tsx`): Interactive 4-mode switcher (`Subscription`, `Pay-As-You-Go Credits`, `Bring Your Own Key`, `Local AI Models`) with the max-2-options combination rule + Documents Library preview.
  6. `WorkspaceShowcaseSection` (`workspace-showcase.tsx`): Desktop Workspace 1+2 bento grid with real Desktop screenshots.
  7. `FaqSplitSection` (`faq-split.tsx`): Sticky left category filter (`Features`, `Privacy`, `Pricing & AI`, `All`) + right `+`/`−` accordion.
  8. `ResponsibleUseSection` (`responsible-use.tsx`): Ethical & policy-respecting use statement.
  9. `CTASection` (`pricing-cta.tsx`): Dark final conversion banner.

## 4. Supporting Pages
- **Features (`/features`)**: Upgraded with real Desktop screenshots (`dashboard-overview.png`, `live-copilot-overlay.png`, `practice-studio.png`, `documents-library.png`) and `#practice-studio` anchor.
- **Pricing (`/pricing`)**: Added 4-mode flexible AI & payment comparison section (`Subscription` standalone, `Credits`, `BYOK`, `Local AI`, max-2-options rule) alongside live Platform pricing.
- **Preserved & Verified Routes**: `/how-it-works`, `/live-copilot`, `/ai-configuration`, `/privacy`, `/use-cases`, `/faq`, `/download`, `/about`, `/contact`, `/terms`.
