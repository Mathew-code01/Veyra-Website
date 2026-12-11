# VEYRA Website — Task Handover

Date: 2026-12-10
Milestone branch: `feat/website-premium-experience` (merged into `main`)

---

## 1. What to pick up first

1. **Deploy-time auth verification.** Configure Supabase redirect URLs for the deployed
   website origin (`/callback`, `/desktop-auth/complete`) and register the desktop deep
   link in the packaged application. Then perform a real Google/GitHub sign-in from the
   desktop app and confirm the single-use exchange returns the session to the app.
2. **Publish a verified release.** Add real installers to the GitHub Release that the
   release manifest reads. The download centre will then show version, architecture,
   size and checksum instead of the pre-launch state. Do not hardcode assets.
3. **Run the website against a running Platform API.** Confirm pricing, credits,
   dashboard, billing and device pages with live data and capture the authenticated
   states that could not be verified locally.
4. **Optional polish:** bring the remaining `/live-copilot` and `/ai-configuration` body
   sections onto the newest editorial component set, and give the authenticated
   dashboard/admin surfaces the same design pass as the marketing pages.

## 2. Environment and commands

```powershell
# from C:\Users\MATTHEW\Desktop\veyra-website
pnpm install            # or npm install
pnpm run dev            # http://localhost:5173
pnpm run typecheck
pnpm run lint
pnpm test
pnpm run build
pnpm run start          # production server on 5173
```

The production server is required for final visual checks; the dev server compiles
slowly on this machine.

## 3. Environment variables

- Use `.env.example` as the source of truth. Never commit `.env.local`.
- The browser only receives public Supabase URL/anon key values through the existing
  config layer. Service-role keys and provider secrets stay server-side.
- Without the Platform API running, `/pricing`, auth actions and dashboard pages will
  show honest unavailable/loading states. That is expected locally.

## 4. Known constraints

- Screenshots used by the marketing site are real captures of the desktop app on
  `feat/desktop-premium-experience` @ `5bb1cdf`; if the desktop UI changes, recapture
  them rather than editing mockups.
- The website does not test or fake desktop capture, screen-share invisibility, cloud
  inference, payments or automatic updates. Keep that discipline when editing copy.
- `npm test` occasionally times out starting Vitest workers when the machine is busy
  running a production build or browser automation. Re-run on an idle machine before
  treating it as a test failure.
- The dark navbar is enabled per page with `<Header theme="dark" />`. Any new page with
  a dark hero must opt in, or its links will lose contrast.

## 5. Files most likely to matter

- `src/components/layout/header.tsx` — theme maps, sticky behaviour, menus.
- `src/app/globals.css` — tokens and radius scale.
- `src/components/ui/button.tsx` — shared variants; changing it affects every page.
- `src/components/marketing/sections/hero.tsx` — homepage 3D stage.
- `src/app/(marketing)/download/page.tsx` and `DownloadOptions.tsx` — release centre.
- `src/lib/releases/desktop-release.ts` — GitHub release manifest validation.
- `src/components/auth/AuthLayout.tsx` and `src/app/(auth)/*/page.tsx`.
- `PROJECT_STATUS.md` / `IMPLEMENTATION_LOG.md` — current truth and history.

## 6. Verification checklist before shipping again

- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] Capture `/`, `/features`, `/how-it-works`, `/use-cases`, `/download`, `/pricing`,
      `/faq`, `/about`, `/contact`, `/privacy`, `/terms`, `/login`, `/register` at
      1440px and 390px.
- [ ] Confirm no horizontal scroll and no broken images.
- [ ] Confirm dark navbar on every dark hero.
- [ ] Exercise mobile menu, dropdowns, Escape and outside-click.
- [ ] Confirm download CTAs are real asset redirects or the honest pre-launch state.
