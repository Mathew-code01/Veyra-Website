# VEYRA Website - Task Handover

Date: 2026-12-26
Default branch: `main` (`04ca7a4`)

---

## 1. What to pick up first

1. **Review/merge focused PRs.** Website PR #5 (`fix/download-github-fallback`) and
   Desktop PRs #5 (`fix/desktop-updater-state`), #6
   (`fix/desktop-ai-provider-wiring`), plus the dependency-overrides branch
   (`fix/desktop-security-overrides`) are prepared but not merged. Do not merge to
   `main` without owner approval.
2. **Owner release approval.** No stable release exists yet. Stable publication
   requires Windows Authenticode signing, signed and notarized macOS x64/arm64 packages,
   and founder approval. Only prereleases `v0.5.8-beta.2` (usable) and `v0.5.8-beta.1`
   (broken Windows package) are published.
3. **Interactive verification on real machines.** Install each package on its target
   OS, verify launch/user data/uninstall, and perform same-channel automatic update
   tests (check, download, progress, signature validation, defer during active session,
   restart/install). Also verify AppImage update behavior; DEB/RPM/portable remain
   manual update paths.
4. **External configuration still needed:** SMTP for real email delivery, Vercel
   access/token if deployment inspection is required, and owner-approved cloud AI
   credentials/policy if cloud inference is wanted.

## 2. Environment and commands

```powershell
# from C:\Users\MATTHEW\Desktop\veyra-website
npm install             # or pnpm install
npm run dev             # http://localhost:5173
npm run typecheck
npm run lint
npm test
npm run build
npm run start           # production server on 5173
```

Focused release/download tests:

```powershell
npx vitest run tests/desktop-release.test.ts
```

The production server is preferred for final visual checks; the dev server compiles
slowly on this machine.

## 3. Environment variables

- Use `.env.example` as the source of truth. Never commit `.env.local`.
- The browser only receives public Supabase URL/anon key values through the existing
  config layer. Service-role keys and provider secrets stay server-side.
- `VEYRA_DESKTOP_REPOSITORY` may select the GitHub repository (default
  `Mathew-code01/Veyra`). No manifest URL, CDN, or cloud-storage secret is required.
- Without the Platform API running, `/pricing`, auth actions and dashboard pages show
  honest unavailable/loading states. That is expected locally.

## 4. Release and download operations

- Write architecture and procedures: `../Veyra/docs/release-distribution.md` (Desktop
  repo); this repository also carries `RELEASE_AND_UPDATER.md` and
  `DESKTOP_INTEGRATION.md`.
- Website release lookup is implemented in `src/lib/releases/desktop-release.ts`.
- Download UI: `src/app/(marketing)/download/page.tsx` and `DownloadOptions.tsx`.
- GitHub Releases is the only distribution provider. Do not add R2/Cloudflare
  requirements.
- Release tags must match `package.json` and point to `main`. Beta tags publish as
  prereleases automatically after verification; stable tags stage a draft and require
  manual publication from the default branch after signing/approval checks.
- Never overwrite or republish an existing tag/release. Use a new version.

## 5. Known constraints and honest limitations

- Unsigned macOS builds are not production-ready or notarized.
- Windows portable builds do not auto-install updates like NSIS.
- Linux DEB/RPM update through package tooling/manually; AppImage automatic updates
  have not been E2E verified.
- Automatic update install/restart and installer execution on target OSes have not
  been verified end-to-end.
- `v0.5.8-beta.1` Windows package is broken; do not recommend it.
- Website tests occasionally time out starting Vitest workers when the machine is busy
  packaging Electron. Re-run on an idle machine.

## 6. Files most likely to matter

- `src/components/layout/header.tsx` - navigation and theme behavior.
- `src/app/(marketing)/download/page.tsx` and `DownloadOptions.tsx` - release centre.
- `src/lib/releases/desktop-release.ts` - GitHub release manifest validation and URL
  helpers.
- `tests/desktop-release.test.ts` - release/download UI and validation tests.
- `src/components/auth/AuthLayout.tsx` and `src/app/(auth)/*/page.tsx`.
- `PROJECT_STATUS.md` / `IMPLEMENTATION_LOG.md` - current truth and history.

## 7. Verification checklist before shipping again

- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm test` (or serial Vitest under load)
- [ ] `npm run build`
- [ ] Confirm every download CTA resolves to `/download` and real validated assets or
      an honest unavailable state.
- [ ] Confirm `not-found` does not offer misleading release links and temporary error
      states offer the GitHub Releases fallback.
- [ ] Confirm no horizontal scroll or broken images on marketing routes.
- [ ] Confirm dark navbar on every dark hero.
