# VEYRA Website - Implementation Log

Last updated: 2026-12-26

---

## 1. Baseline inspection (2026-12-10)

- Confirmed Next.js 15.5.28 App Router, TypeScript strict, Tailwind 3 tokens,
  shadcn/Base UI, Supabase auth via the Veyra Platform client layer.
- Inventoried routes across marketing, auth, dashboard, admin and platform handlers.
- Reviewed download implementation, release manifest validation, auth provider/actions,
  CSP/security helpers and environment usage.
- Created `PROJECT_STATUS.md`, `IMPLEMENTATION_LOG.md`, `TASK_HANDOVER.md`.

## 2. Premium website transformation (2026-12-10)

- Added real desktop captures, shared radius/color tokens, floating pill navbar with
  light/dark themes, rebuilt homepage/features/how-it-works/use-cases/contact/privacy/
  terms/about/pricing hero/AI configuration hero/auth pages.
- Restored metadata title template and added route metadata layouts.
- Verified typecheck, lint, build (51 routes), Vitest (12 files / 51 tests), and
  Playwright captures at 1440px and 390px with no horizontal overflow or broken
  marketing images.

## 3. Cross-platform release distribution and website auth hardening (2026-12-22)

- Merged Website PR #4 (`04ca7a4`) covering dashboard sign-out, auth fixes, and
  release/download integration.
- Live verification against the deployed website and Platform API:
  - Password login, logout, session cookies, protected redirects and revocation
    verified with temporary users; temporary users removed.
  - OAuth initiation verified for Google and GitHub (provider callback completion
    still requires interactive accounts).
  - Public auth routes and unauthenticated `/download` verified.
  - Published GitHub releases confirmed as prereleases only: `v0.5.8-beta.2` and
    `v0.5.8-beta.1`; no stable release. Both carry 24 assets including manifests,
    checksums, blockmaps, `beta*.yml`, RPM and portable ZIP.
- Platform deploy verified live earlier the same day (PR #5 merge, Render deploy),
  including device/auth API flows with temporary users cleaned up.
- Desktop PR #4 merged (`be0637e`); local release tests 8/8, platform IPC 28/28,
  typecheck, lint, Windows CI smoke passed; installed `0.5.8-beta.2` preserved.

## 4. Download fallback and updater/AI follow-ups (2026-12-26)

- Inspected all Website download CTAs/buttons; they route to `/download` and no unsafe
  `href="#"` links remain.
- Branch `fix/download-github-fallback` (PR #5, open): adds a safe external GitHub
  Releases link (`target="_blank"`, `rel="noopener noreferrer"`) in
  service-unavailable, release-unverified, unavailable and invalid states, plus page
  level latest-version/workspace error states when status is not `not-found`. Keeps
  the intentional no-fallback behavior when no release is published yet. Passes
  validated `releasesUrl` server-side from `getDesktopReleasesUrl()`. Tests:
  `tests/desktop-release.test.ts` 21/21 passing; `tsc --noEmit` passing.
- Desktop follow-up branches prepared in parallel (not merged):
  - `fix/desktop-updater-state` (Desktop PR #5): preserves downloaded update state
    across later no-update checks and transient errors, blocks channel switching while
    checking/downloading/installing, resets state on channel switch, updates Settings
    UI. Focused updater tests 19/19; typecheck and lint passed.
  - `fix/desktop-ai-provider-wiring` (Desktop PR #6): exposes policy model
    classifications, resolves profile execution mode/preferred model with fail-closed
    local-only default, wires provider/model through interview runtime and live
    guidance, registers canonical `cloud:<providerId>` names. Focused tests 47/47;
    typecheck and lint passed.
  - `fix/desktop-security-overrides`: targeted dependency overrides resolving audit
    findings without breaking Electron packaging; `npm audit --audit-level=moderate`
    reports 0 vulnerabilities; local packaging verification in progress at time of
    writing.
- Updated status/handover documentation to reflect GitHub-only distribution state,
  published prereleases, signing/update limitations, and owner actions still required.

## 5. Deliberately not changed

- Platform client/service contracts and auth logic.
- Role-based dashboard/admin access boundaries.
- Existing published releases, tags, and website user changes.
- No new paid infrastructure, CDN, R2 requirement, or auth bypass.
