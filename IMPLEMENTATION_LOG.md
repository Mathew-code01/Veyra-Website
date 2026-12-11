# VEYRA Website — Implementation Log

Milestone: Premium website transformation
Date: 2026-12-10
Branch: `feat/website-premium-experience`

---

## 1. Baseline inspection

- Confirmed Next.js 15.5.28 App Router, TypeScript strict, Tailwind 3 tokens,
  shadcn/Base UI, Supabase auth via the Veyra Platform client layer.
- Inventoried every route in `src/app` including marketing, auth, dashboard, admin and
  platform routes (see `PROJECT_STATUS.md`).
- Reviewed existing download implementation, release manifest validation, auth
  provider/actions, CSP/security helpers and environment usage.
- Confirmed no root `PROJECT_STATUS.md` / `IMPLEMENTATION_LOG.md` /
  `TASK_HANDOVER.md` existed; created them in this milestone.

## 2. Desktop imagery

- Inspected the desktop repository on `feat/desktop-premium-experience` @ `5bb1cdf`.
- Reviewed prior captures in `C:\Users\MATTHEW\AppData\Local\Temp\opencode\desktop-shots`
  and reused verified captures only where they matched the redesigned shell.
- Replaced on the website:
  - `public/images/desktop/dashboard-overview.png`
  - `public/images/desktop/live-copilot-overlay.png`
  - `public/images/desktop/onboarding.png`
  - added `public/images/desktop/live-workspace.png`
  - added `public/images/desktop/settings-privacy.png`
- Removed `public/images/desktop/settings-ai.png` after confirming it was unused.
- Updated every consumer (`hero.tsx`, `features-hero.tsx`, `onboarding-journey.tsx`,
  `workspace-showcase.tsx`, `pricing-options.tsx`) with new alt text and dimensions.

## 3. Design foundation

- `src/app/globals.css`: replaced the "sharp developer tool" comment with the editorial
  system intent; established the shared `--radius: 12px` scale used by buttons, fields,
  cards and panels.
- Confirmed brand token set: indigo `#6B4FE0`, hover `#5638C4`, ink `#0F1B3D`,
  secondary ink `#3B4766`, muted `#6B7694`, line `#E4E7F0`, canvas `#F7F8FC`,
  dark surface `#0B1330`.
- Audited button usage and normalised pill radii, heights, focus rings and hierarchy.

## 4. Navigation

Rebuilt `src/components/layout/header.tsx`:

- Typed `HeaderTheme = 'light' | 'dark'` with complete tone maps for pill, links,
  dividers, icon buttons, dropdowns, account menu and mobile panel.
- Preserved the floating pill identity; added a `relative` positioning context so
  dropdowns anchor to the pill rather than the viewport.
- Scroll-aware background/shadow transition at `scrollY > 10`.
- Product and Resources dropdowns with outside-click and Escape dismissal.
- Account menu with real session email and verification state.
- Mobile panel with Escape close, body scroll lock, route-change close and accessible
  labels; touch targets at least 44px.
- Fixed dark-theme outline button contrast (`!bg-transparent` + hover state) after
  screenshot review revealed a blank-looking "Sign in" pill on dark heroes.
- Applied `theme="dark"` to `/download` and `/faq`, which have dark heroes.

## 5. Pages

### Homepage
- New editorial hero with eyebrow, balanced headline, product-led CTAs, trust chips and
  a pointer-tracked CSS 3D stage built from real desktop captures.
- Staged entrance motion with reduced-motion fallback.
- Refreshed workspace showcase imagery and copy.

### Features
- Replaced the legacy stacked card layout with a rebuilt section system under
  `src/components/marketing/features/` (hero, context intelligence, candidate memory,
  voice, interview modes, system-wide behaviour, AI flexibility, privacy control,
  future capability).

### How It Works
- Rebuilt as an end-to-end journey under `src/components/marketing/how-it-works/`
  (hero, onboarding journey, understanding the interview, intelligence pipeline,
  desktop copilot, scenario switcher, control ledger).

### Use cases
- Full editorial redesign covering behavioural, technical, coding, system design,
  business/case, communication/writing, design/portfolio and video/presentation
  interviews, with honest availability framing and no fabricated outcomes.

### Contact
- Replaced the old form-centred page with a support-status page that routes users to
  real destinations (FAQ, download availability, dashboard, privacy) and explicitly
  states that direct support is not connected.

### Privacy and Terms
- Rebuilt both legal pages with editorial heroes, sticky contents, readable measure and
  data-handling tables. Legal meaning preserved; unresolved gaps are stated rather than
  papered over.

### About
- New editorial page covering the product idea, three boundaries and what VEYRA
  optimises for, including the honest "current stance" panel.

### Pricing
- Upgraded to the left-aligned editorial hero with a segmented weekly/monthly/annual
  control, grid background and honest published-by-platform framing. Live plan/credit
  data still comes from the Platform API.

### AI configuration
- Upgraded hero to the new system with grid background, dual CTA and a "Before you
  choose" aside explaining cloud, BYOK and local constraints.

### Auth
- `AuthLayout` redesigned with a dark workspace panel, real dashboard capture, floating
  copilot overlay and trust bullets.
- Login: OAuth actions moved above the email form; removed the non-functional "Remember
  me" control; corrected email placeholder.
- Register: aligned with the new auth composition.
- Added route metadata layouts for `/login`, `/register`, `/forgot-password`,
  `/reset-password`.

## 6. Metadata

- Restored a title template in `src/app/(marketing)/layout.tsx` so product pages render
  `Page | VEYRA` consistently.
- Normalised legal/support/about/FAQ titles to avoid duplicated suffixes.
- Added `src/app/(marketing)/pricing/layout.tsx` metadata because the pricing page is a
  client component and cannot export metadata itself.

## 7. Verification

- `npm run typecheck` — passed.
- `npm run lint` — passed (`eslint src`, no warnings emitted).
- `npm run build` — passed; 51 routes generated.
- `npm test` — 12 files / 51 tests passed with
  `npx vitest run --pool=forks --maxWorkers=1`. The earlier 9-file run was truncated by
  worker-start timeouts under load; the full suite now runs serially without timing out.
  Three auth tests had encoded the pre-CSRF flow and were updated to issue and validate
  the CSRF token, not to weaken the security check.
- Playwright production capture (1440×960 and 390×844) across 21 route/viewport
  combinations:
  - no horizontal overflow on any captured route;
  - no broken marketing images;
  - no console errors except expected `ERR_CONNECTION_REFUSED` from the absent local
    Platform API on auth/pricing;
  - dark navbar confirmed on `/download` and `/faq`.
- Visually inspected homepage, features, how-it-works, use-cases, download, contact,
  privacy, terms, about, pricing, FAQ, AI configuration, live copilot, login and
  register at 1440px, plus mobile home, download and login at 390px.

## 8. Issues found and fixed during QA

- Dark-theme "Sign in" button rendered as a blank white pill because the base outline
  variant set `bg-background`. Fixed with an explicit transparent background and dark
  hover state.
- Pricing page inherited the generic marketing title. Fixed with a route layout.
- Duplicate `| VEYRA` suffixes in legal/support titles. Fixed by relying on the restored
  marketing template.
- Mobile menu could overflow short viewports; constrained with
  `max-h-[calc(100vh-84px)]` and internal scrolling.
- The homepage interview-journey timeline used the removed
  `ScrollTrigger.matchMedia` helper. Replaced it with `gsap.matchMedia()`, made the
  scene/tick arrays type-safe, and only takes copy out of document flow when the pinned
  desktop timeline is active so reduced-motion users do not get overlapping scenes.
- After rebasing onto the newer download work, `/download` was rendering the light pill
  over its dark hero. Restored `<Header theme="dark" />`.
- GitHub release metadata timeouts were retried, doubling the wait before the honest
  unavailable state. Timeouts now fail once; transient 5xx responses still retry.
- The auth tests still assumed the pre-CSRF login and OAuth flow, so they failed against
  the shipped security check. The login test now waits for the real `/api/csrf-token`
  fetch, and the OAuth test isolates CSRF so it still verifies the provider hand-off.

## 9. Deliberately not changed

- Platform client/service contracts and auth logic.
- Role-based dashboard/admin access boundaries.
- GitHub release validation and honest pre-launch states.
- No new runtime dependencies were added for this milestone.
