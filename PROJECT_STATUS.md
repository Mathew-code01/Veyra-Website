# VEYRA Website - Project Status

Last updated: 2026-12-26
Repository: `C:\Users\MATTHEW\Desktop\veyra-website`
Default branch: `main` (`04ca7a4`, Website PR #4 merged)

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
  paid storage is used or required.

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

### Implemented and verified live

| Area | Status | Evidence |
| --- | --- | --- |
| Password auth (login, logout, session revocation) | Verified live | Exercised against the deployed website and Platform API on 2026-12-22 with temporary test users; cookies/protected redirects and revocation behaved correctly; temporary users removed. |
| Public auth and download routes | Verified live | `/login`, `/register`, `/forgot-password`, `/reset-password`, `/download`, `/download/latest/[platform]` respond publicly; unauthenticated `/download` remains accessible. |
| OAuth initiation | Verified live | Google and GitHub providers are enabled in Supabase and the initiation flow starts from the deployed site. Full interactive callback completion requires provider accounts. |
| Download centre | Implemented and live-verified for current release state | Reads the public GitHub Release `release-manifest.json`, validates it against GitHub release assets, offers OS/arch/package recommendations, SHA-256 copy, signing warnings and honest unavailable/error states. |
| Homepage and marketing pages | Implemented and browser-verified | Editorial layouts and real desktop captures; see prior browser verification notes. |
| Metadata | Implemented and build-verified | Marketing title template and per-route titles are in place. |

### Release and download distribution (GitHub-only)

- Current published GitHub releases (verified via GitHub API on 2026-12-22):
  `v0.5.8-beta.2` and `v0.5.8-beta.1`, both prereleases. **No stable release is
  published.** The stable download channel therefore reports no stable release, and the
  download page labels the published beta as an Early Access preview instead of
  presenting it as stable.
- `v0.5.8-beta.1` remains published for reference, but its Windows package is broken
  (no renderer and startup failures). Do not direct Windows users to beta.1.
- `v0.5.8-beta.2` carries 24 assets: Windows NSIS x64 and portable ZIP/exe, macOS DMG
  and ZIP for x64 and arm64, Linux AppImage/DEB/RPM/tar.gz x64, blockmaps, checksums,
  `beta*.yml` updater metadata and `release-manifest.json`. Packages are unsigned
  previews.
- Website download CTAs/buttons route to `/download`. No CTA points to `#` or a
  fabricated asset. `/download/{platform}` and `/download/latest/{platform}` redirect
  only to exact validated asset URLs.
- Website branch `fix/download-github-fallback` (PR #5, open, not merged at time of
  writing) adds an external GitHub Releases fallback link to temporary failure and
  verification-error states. It intentionally does **not** add that fallback to the
  no-stable-release (`not-found`) state. Tests: `tests/desktop-release.test.ts` 21/21
  passing; `tsc --noEmit` passing.

### Partially implemented / environment-limited

- **Pricing content**: layout is final, but plan and credit data require the Platform
  API. Without it the page shows honest unavailable/loading states.
- **Authenticated dashboard/admin surfaces**: functional and preserved; not
  exhaustively redesigned or live-verified without owner credentials.
- **Email confirmation/recovery delivery**: Supabase `mailer_autoconfirm=false`, no
  custom SMTP configured, email rate limit 2/hour, Platform `EMAIL_PROVIDER=mock`.
  Real email delivery is not verified.
- **Full desktop OAuth/device approval round trip**: requires interactive provider
  accounts and an installed desktop build.
- **Vercel project/env/log inspection**: CLI is logged out and no scoped token is
  available locally; live behavior was observed instead.

### Blocked on owner action

- Publish a verified stable release (requires new stable version, signed Windows plus
  signed/notarized macOS packages, and founder approval).
- Configure Vercel access/token if direct deployment/env inspection is required.
- Configure SMTP or accept limited email delivery.
- Configure production cloud AI credentials/BYOK and explicit cloud policy if cloud
  inference is desired.
- Approve interactive signed-installer and automatic-update end-to-end testing on
  target operating systems.

### Not implemented (by design)

- No fabricated testimonials, customer counts, awards, partnerships or compliance
  certifications.
- No paid CDN, R2 bucket, subscription infrastructure or new hosted service.
- No fake contact submission, fake download button or mock authenticated state.

## 4. Current limitations to keep visible in copy

- Unsigned macOS builds are not production-ready distribution and are not notarized.
- Portable Windows builds lack the same automatic update install path as NSIS.
- Linux DEB/RPM packages update manually or through distro tooling; AppImage is the
  intended in-app update format but the mechanism has not been verified end-to-end.
- No real automatic-update install/restart test has been performed.
- SHA-256 checksums provide integrity data, not publisher identity.

## 5. Known verification boundaries

- Build, typecheck, unit tests and live HTTP checks are evidence for those layers only;
  they do not prove installer launch, installation, or update E2E behavior.
- Website tests can time out starting Vitest workers on a heavily loaded machine
  (for example during local Electron packaging). Re-run on an idle machine before
  treating it as a failure.
