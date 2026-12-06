# VEYRA Deployment and Desktop Release Architecture

## Ecosystem

The website and platform provide account and product services. Desktop installers and updater metadata are distributed from public GitHub Releases. GitHub Actions performs release builds and checks. The platform is not a dependency for downloading or updating the desktop application.

## GitHub distribution flow

1. A version tag (`vX.Y.Z` or `vX.Y.Z-beta.N`) is pushed to the desktop repository. It must match `package.json`.
2. The Release workflow runs typecheck, lint, secret checks and tests, then builds Windows x64, macOS x64/arm64, and Linux x64 packages.
3. The workflow generates the website manifest, per-package SHA-256 values, and electron-builder update metadata. Windows NSIS uses `latest.yml` or `beta.yml`; macOS ZIP uses `latest-mac.yml` or `beta-mac.yml`; Linux AppImage uses `latest-linux.yml` or `beta-linux.yml`.
4. All assets are staged on a draft GitHub Release. The workflow verifies names, sizes, checksums, metadata, versions, URLs, and release state before publishing it. Existing releases are never overwritten.
5. The website server reads the latest stable GitHub Release and its `release-manifest.json`, cross-checks each manifest URL against the Release's asset list, and caches the result briefly. If there is no stable release, it may look for the newest published beta prerelease and applies the same manifest and asset checks; beta remains an explicit opt-in preview and never replaces the stable channel. An invalid manifest or network/API error shows a clear unavailable state and a GitHub Releases fallback.

CI artifacts are temporary verification outputs, not public release assets. The release workflow requires only the automatically provided `GITHUB_TOKEN`: repository contents are read-only by default and the publish job alone receives write permission. No PAT, Cloudflare account, R2 bucket, custom download domain, or platform API credential is required for public desktop downloads.

## Download experience

Homepage, navigation, footer, marketing, and authenticated-app desktop download CTAs route to `/download`. The page discovers real package URLs from the published stable manifest, lists operating system, available architecture, package format, file size, and SHA-256, and never constructs a future asset URL. Users manually choose Linux package formats and macOS architecture. There are no production installer URLs while the repository has no published release.

The default repository is `Mathew-code01/Veyra`; `VEYRA_DESKTOP_REPOSITORY` may configure the repository at website runtime. GitHub API calls are unauthenticated and rate-limited. Requests have a four-second timeout, at most one retry for transient server/network failures, and a 512 KB JSON response limit; Next.js caches release lookup results for five minutes. If GitHub cannot be reached or metadata fails validation, the page does not construct an installer URL and links to GitHub Releases instead. GitHub Releases and Actions have storage, bandwidth, retention, and runner-minute limits and no unlimited-free-hosting guarantee. Monitor asset availability, caching, Actions usage, and API responses as usage grows.

The Download page detects the visitor's operating system where possible but requires a manual package choice. macOS architecture is selected explicitly; Linux package formats are never auto-selected because AppImage, DEB, and RPM target different installation workflows. A package only gets an enabled download action when its platform, architecture, format, positive size, SHA-256, GitHub URL, release tag, and published asset listing all validate. Beta packages are shown only after a published GitHub prerelease, matching beta manifest, and actual asset URLs validate.

## Automatic update boundaries

- Packaged apps check after startup and periodically, and expose a manual check in Settings. Downloads require consent; progress, errors, and channel state are visible.
- Stable users exclude prereleases. Beta channel users opt in and use beta updater metadata.
- Windows NSIS is the Windows in-app update target; portable Windows is manual. macOS auto-updates require signed/notarized builds. Linux AppImage is the in-app update target; DEB/RPM/archive updates are manual or managed by the distribution.
- A configured minimum supported version is a validated version field in updater metadata. It can block new interview starts after a successful check, but it does not interrupt an active session or silently install an update. A missing network means no new policy can be fetched; the app reports the update check failure.
- SHA-256 values in the website manifest and electron-updater's SHA-512 metadata detect integrity errors but are not proof of publisher identity. Signed Windows and notarized macOS packages remain required for stable releases.

## Signing credentials

Stable release publishing requires Windows Authenticode signing (`WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD`) and macOS signing/notarization (`MACOS_CERTIFICATE_P12`, `MACOS_CERTIFICATE_PASSWORD`, `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID`). These belong in desktop-repository Actions secrets. Never put signing credentials in website code or renderer code. Unsigned macOS preview builds can trigger Gatekeeper warnings and are not production-ready.

## Current release state

As checked on 2026-12-06, the desktop repository has no GitHub release or version tag. The website correctly displays its no-stable-release state. Do not publish a stable release or claim installer/update testing until signed artifacts are built, published, installed, and upgraded on each target operating system.

## Future distribution providers

GitHub is the only enabled provider. A future provider may be added behind an opt-in generic HTTPS feed boundary after separate security and operational review. It must be disabled by default and must not make Cloudflare, paid object storage, or a custom domain a prerequisite.
