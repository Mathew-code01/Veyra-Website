# VEYRA Website — Project Status

Last updated: 2026-12-11
Repository: `C:\Users\MATTHEW\Desktop\veyra-website`
Branch of record for this milestone: `feat/website-premium-experience`
(merged into `main`; see `git log` for the merge commit)

This document separates what is implemented, what has been verified in a browser or
build, what is only partially implemented, and what remains blocked by external
configuration. It should be read alongside `IMPLEMENTATION_LOG.md` and
`TASK_HANDOVER.md`.

---

## 1. Product and architecture

- Next.js **15.5.28**, App Router, TypeScript strict, Tailwind CSS 3 with CSS-variable
  design tokens, shadcn/Base UI primitives.
- Authentication is the existing **Veyra Platform + Supabase** flow. The website does
  not run a parallel auth system. No service-role keys or provider secrets are used in
  client code.
- The desktop application remains the owner of live capture, practice sessions,
  device permissions and AI provider configuration. The website owns marketing,
  account access, release information and download routing.
- Release distribution remains **GitHub Releases only**. No Cloudflare R2, paid CDN or
  paid storage was introduced.

## 2. Routes present in the application

Marketing: `/`, `/features`, `/how-it-works`, `/use-cases`, `/pricing`, `/download`,
`/download/[platform]`, `/download/latest/[platform]`, `/live-copilot`,
`/ai-configuration`, `/faq`, `/about`, `/contact`, `/privacy`, `/terms`.

Auth: `/login`, `/register`, `/forgot-password`, `/reset-password`, `/callback`,
`/desktop-auth`, `/desktop-auth/complete`.

Account: `/dashboard`, `/dashboard/billing`, `/dashboard/credits`, `/dashboard/devices`,
`/dashboard/live-assistant`, `/dashboard/notifications`, `/dashboard/practice`,
`/dashboard/settings`.

Admin: `/admin`, `/admin/audit`, `/admin/credits`, `/admin/devices`, `/admin/errors`,
`/admin/health`, `/admin/models`, `/admin/notifications`, `/admin/payments`,
`/admin/plans`, `/admin/pricing`, `/admin/releases`, `/admin/roles`,
`/admin/subscriptions`, `/admin/support`, `/admin/users`, `/admin/users/[userId]`.

Platform routes: `/api/csrf-token`, `/manifest.webmanifest`, `/robots.txt`,
`/sitemap.xml`, `/_not-found`.

## 3. Status by area

### Implemented and verified

| Area | Status | Evidence |
| --- | --- | --- |
| Design tokens | Implemented | One shared 12px radius scale, brand/ink/line/canvas tokens, consistent button variants. |
| Floating pill navbar | Implemented and browser-verified | Light/dark `HeaderTheme`, scroll transition, Product/Resources dropdowns, account menu, mobile panel with Escape/outside-click close and scroll lock. |
| Homepage | Implemented and browser-verified | Editorial hero with pointer-tracked CSS 3D stage, real desktop captures, staged motion, responsive recomposition. |
| Features page | Implemented and browser-verified | Rebuilt around real desktop capability sections and fresh screenshots; legacy card grid removed. |
| How It Works | Implemented and browser-verified | Rebuilt journey from install → onboarding → context → pipeline → session → controls. |
| Use cases | Implemented and browser-verified | Full editorial redesign across eight interview formats with honest availability copy. |
| Contact | Implemented and browser-verified | Honest support-status page; no fake form or invented email destination. |
| Privacy / Terms | Implemented and browser-verified | Redesigned legal layout, contents navigation, data table; wording preserved and gaps stated. |
| About | Implemented and browser-verified | New editorial product-principles page. |
| Pricing hero | Implemented and browser-verified | Left-aligned editorial hero with segmented billing control; live data still comes from the Platform. |
| AI configuration hero | Implemented and browser-verified | Grid-backed hero with "Before you choose" aside; remaining sections accurate. |
| Auth pages | Implemented and browser-verified | Shared `AuthLayout`, OAuth above email forms, real Supabase actions, accessible labels/errors, route metadata. |
| Download centre | Implemented and browser-verified (honest pre-launch) | Verified GitHub release manifest, OS detection, `/download/{platform}` routes, platform logos, checksum copy, no fake assets. |
| Desktop imagery | Implemented and verified visually | Real captures from `feat/desktop-premium-experience` @ `5bb1cdf` replace outdated mockups. |
| Metadata | Implemented and build-verified | Marketing title template restored; per-route titles for features/how-it-works/pricing/auth/etc. |

### Browser verification performed

- 1440×960: `/`, `/features`, `/how-it-works`, `/use-cases`, `/download`, `/contact`,
  `/privacy`, `/terms`, `/login`, `/register`, `/pricing`, `/faq`, `/about`,
  `/live-copilot`, `/ai-configuration`.
- 390×844: `/`, `/use-cases`, `/contact`, `/download`, `/login`, `/terms`.
- Every captured route reported `scrollWidth === clientWidth` (no horizontal overflow).
- No broken images on marketing routes; auth console `ERR_CONNECTION_REFUSED` comes
  from the local Platform API not running, not a page defect.
- Dark navbar theme verified at the top of `/download` and `/faq`.
- Automated suite: 12 test files / 51 tests passed with
  `vitest --pool=forks --maxWorkers=1`. The auth tests were aligned with the existing
  CSRF flow (they predated it), so the suite is green again.

### Partially implemented

- **Pricing content**: layout is final, but plan and credit data require the Platform
  API. Without it the page correctly shows an unavailable/regional-pricing state and a
  credit-package loading state; this is an environment limitation, not mocked data.
- **Live Copilot and AI Configuration body sections**: both now use the rebuilt
  interactive compositions (overlay workbench, execution-path explorer) with explicit
  "illustrative preview" labelling. Remaining work is live-data verification against a
  running Platform, not the visual layer.
- **Dashboard/account/admin visual pass**: authentication, routing and role boundaries
  were preserved and inspected, but these authenticated routes were not exhaustively
  restyled in this milestone. They remain functional existing surfaces.
- **Contact form**: intentionally not implemented. There is no configured email or
  support destination in the repository, so the page states support availability
  honestly instead of simulating submission.

### Blocked by external configuration

- **Full browser → desktop authentication round trip.** Requires configured Supabase
  redirect URLs, desktop deep-link/allow-list registration and a packaged desktop build.
  The website-side flow is implemented; the end-to-end exchange cannot be proven in
  this environment.
- **Published installers.** No stable release asset is currently published, so the
  download centre renders the pre-launch state. It will surface real assets once the
  release manifest contains them.
- **Pricing and credits.** The Platform API is not running locally.
- **Email confirmation delivery.** Depends on Supabase project email configuration.

### Not implemented (by design)

- No fabricated testimonials, customer counts, awards, partnerships or compliance
  certifications.
- No Three.js/React Three Fiber scene; the hero uses a deliberately lighter CSS 3D
  perspective treatment for performance and clarity.
- No paid CDN, R2 bucket, subscription infrastructure or new hosted service.
- No fake contact submission, fake download button or mock authenticated state.

## 4. Design system state

- Radii: shared `--radius: 12px` scale; pill (`rounded-full`) reserved for navigation,
  chips and compact controls.
- Colour: indigo brand (`#6B4FE0`), navy ink (`#0F1B3D`), muted ink (`#3B4766`),
  line `#E4E7F0`, canvas `#F7F8FC`; dark surfaces use `#0B1330`.
- Buttons: primary, outline, secondary, ghost, destructive and link variants; sizes
  `xs`–`lg`; consistent focus-visible ring, disabled and active states.
- Motion: framer-motion for menus/account panel, CSS transitions for header state,
  pointer-tracked hero perspective, all respecting `prefers-reduced-motion`.

## 5. Known limitations

- Authenticated dashboard/admin pages were preserved rather than fully redesigned.
- Local screenshots were captured against a production build with no Platform API.
- Supabase OAuth and desktop deep-link configuration must be validated in deployment.
