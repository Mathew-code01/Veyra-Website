import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  Download,
  FileCheck2,
  Laptop,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { DownloadOptions } from './DownloadOptions';
import { getDesktopReleaseLookup, getDesktopReleasesUrl } from '@/lib/releases/desktop-release';

export const metadata: Metadata = {
  title: 'Download VEYRA Desktop',
  description: 'Choose a verified VEYRA Desktop release for Windows, macOS or Linux. See package details, installation steps and update support.',
};

export const revalidate = 300;

const faqs = [
  {
    question: 'Is VEYRA free to download?',
    answer: 'The desktop application is free to download. AI usage may depend on the local model you choose, your own provider credentials, or an eligible VEYRA cloud plan.',
  },
  {
    question: 'Which operating systems are supported?',
    answer: 'The current build configuration targets Windows x64, macOS x64 and arm64, and Linux x64. A package is only downloadable when it is included in a verified published release.',
  },
  {
    question: 'Which package should I choose?',
    answer: 'On Windows, choose the installer for the standard setup and update flow; Portable is a standalone executable. On macOS, choose the package for your processor. On Linux, select the AppImage, DEB, RPM, or archive that matches your setup.',
  },
  {
    question: 'How do I install VEYRA?',
    answer: 'Download the package for your system, open it and follow the platform-specific steps below. Sign in or complete onboarding when VEYRA starts.',
  },
  {
    question: 'Will VEYRA update automatically?',
    answer: 'Supported installed builds can check for updates, download after your approval and offer installation on restart. Update support differs by package; Windows Portable and Linux DEB/RPM/archive packages are updated manually or through your package manager.',
  },
  {
    question: 'Can I change update channels?',
    answer: 'Stable is the default channel. Beta users can opt in from Desktop Settings > Updates when that option is available. A beta release is not treated as a stable release by the website.',
  },
  {
    question: 'What if a download fails?',
    answer: 'Use your browser’s download manager to retry or cancel. You can reopen this page or visit GitHub Releases. The website links directly to the release asset and does not proxy large installer files.',
  },
  {
    question: 'How can I verify a download?',
    answer: 'For published packages, this page shows the SHA-256 checksum from the release manifest. Compare it with the file using a trusted local checksum tool. A checksum detects file changes but does not independently verify publisher identity.',
  },
  {
    question: 'What if my operating system or architecture is unsupported?',
    answer: 'Do not install a different platform’s package. Check the release notes and contact VEYRA support to ask about future targets.',
  },
  {
    question: 'Where can I report an installation issue?',
    answer: 'Contact VEYRA support and include your operating system, architecture, package format and release version. Do not send private interview material or credentials.',
  },
];

const installationGuides = [
  {
    id: 'windows-install',
    title: 'Windows',
    lead: 'Windows x64 · NSIS installer or Portable executable',
    steps: [
      'Choose the Windows installer from the verified release. Open the downloaded .exe and follow the installation wizard.',
      'Launch VEYRA from the Start menu and sign in or complete onboarding.',
      'For Portable, open the downloaded executable from a trusted folder. Portable builds do not use the same in-app installation/update flow; replace the file manually when updating.',
    ],
    note: 'If a release is unsigned, Windows may show a SmartScreen warning. Do not disable security protections or continue if the file source is unexpected.',
  },
  {
    id: 'macos-install',
    title: 'macOS',
    lead: 'Intel x64 or Apple silicon arm64 · DMG or ZIP',
    steps: [
      'Select the build that matches your Mac processor. The download selector lists the architecture for each published file.',
      'For DMG, open the disk image and move VEYRA to Applications if the installer presents that option. For ZIP, extract the app before launching.',
      'Open VEYRA and complete sign-in or onboarding.',
    ],
    note: 'macOS builds need Developer ID signing and notarization for a production-grade Gatekeeper experience and reliable updates. Unsigned or unnotarized packages may prompt a security notice; the release status is shown before download.',
  },
  {
    id: 'linux-install',
    title: 'Linux',
    lead: 'x64 · AppImage, DEB, RPM or archive (availability varies by release)',
    steps: [
      'AppImage: download the .AppImage file, grant execute permission if required by your desktop environment, then launch it. AppImage is the in-app updater target.',
      'DEB: install the downloaded package using your Debian/Ubuntu-compatible package manager. Updates are handled manually or by your distribution.',
      'RPM: install the downloaded package using a compatible Fedora/RHEL-family package manager. Updates are handled manually or by your distribution.',
      'Archive: extract the .tar.gz file and follow the included application layout. Replace it manually when updating.',
    ],
    note: 'Linux formats are not interchangeable. Choose the package that fits your distribution; this page never auto-selects an AppImage, DEB, RPM or archive for you.',
  },
];

export default async function DownloadPage() {
  const lookup = await getDesktopReleaseLookup();
  const release = lookup.release;
  const releasesUrl = getDesktopReleasesUrl();

  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header />
      <main>
        <section className="overflow-hidden bg-[#0B1330] text-white">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:gap-16 lg:px-12 lg:py-24">
            <div className="max-w-[600px]">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C6BDFB]">
                <span className="h-px w-7 bg-[#9A85F5]" />
                VEYRA Desktop
              </p>
              <h1 className="mt-6 max-w-[560px] text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl lg:text-[64px]">
                Meet VEYRA on your desktop.
              </h1>
              <p className="mt-6 max-w-[510px] text-base leading-7 text-[#D3D8EA] sm:text-lg sm:leading-8">
                Your interview preparation and optional, user-controlled live guidance in one desktop workspace. Choose the build for your system and get supported updates inside the app.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${release ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100' : 'border-white/15 bg-white/5 text-[#D3D8EA]'}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${release ? 'bg-emerald-300' : 'bg-[#AAB2C8]'}`} />
                  {release
                    ? `Stable v${release.version}`
                    : lookup.betaRelease
                      ? `Stable pending · beta v${lookup.betaRelease.version} available`
                      : 'Release preview · no stable build published'}
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1.5 text-[#D3D8EA]">Windows · macOS · Linux</span>
              </div>

              <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row">
                <a
                  href="#download-center"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#8B78F1] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#7660E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
                >
                  Choose your download <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href="#installation"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
                >
                  Installation guide <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-[#BCC4D9]">
                <span className="inline-flex items-center gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#B9ACF6]" /> Capture stays under your control</span>
                <span className="inline-flex items-center gap-2"><RefreshCw aria-hidden="true" className="h-4 w-4 text-[#B9ACF6]" /> Updates vary by package</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[720px]">
              <div className="absolute -inset-4 rounded-[30px] border border-white/10 sm:-inset-6" />
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#F7F8FC] p-2 shadow-[0_32px_100px_rgba(0,0,0,0.38)] sm:rounded-[20px] sm:p-3">
                <div className="flex items-center justify-between border-b border-[#E4E7F0] px-3 pb-2.5 pt-1 sm:px-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#6B4FE0]" />
                    <span className="text-[11px] font-semibold text-[#202B48]">VEYRA · Desktop workspace</span>
                  </div>
                  <span className="rounded-full border border-[#E4E7F0] bg-white px-2.5 py-1 text-[10px] font-medium text-[#596580]">Product preview</span>
                </div>
                <Image
                  src="/images/desktop/dashboard-overview.png"
                  alt="VEYRA Desktop workspace showing the overview, practice setup and user-controlled Live Copilot"
                  width={1280}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-auto w-full rounded-b-lg"
                />
              </div>
              <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-3 rounded-xl border border-white/15 bg-[#151F40] p-3.5 shadow-xl sm:left-auto sm:right-6 sm:max-w-[310px]">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#6B4FE0] text-white">
                  <LockKeyhole aria-hidden="true" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-semibold text-white">You stay in control</span>
                  <span className="mt-0.5 block text-[11px] leading-4 text-[#C5CCDF]">Capture starts only when you choose.</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#E4E7F0] bg-white">
          <div className="mx-auto grid max-w-[1440px] gap-4 px-5 py-5 text-xs text-[#596580] sm:grid-cols-3 sm:px-8 lg:px-12">
            <p className="flex items-center gap-2"><Laptop aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> Windows x64 · macOS x64 / arm64 · Linux x64</p>
            <p className="flex items-center gap-2"><FileCheck2 aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> Direct links to verified GitHub assets</p>
            <p className="flex items-center gap-2"><RefreshCw aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> No Cloudflare account or download proxy</p>
          </div>
        </section>

        <section id="download-center" className="scroll-mt-24 bg-[#F7F8FC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Downloads</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330] sm:text-4xl">One clear choice for your system.</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#596580]">See the exact release, architecture, package size and checksum before downloading. The selector recommends your operating system when it can identify it.</p>
              </div>
              <a href={releasesUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#5638C4] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                All releases on GitHub <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <DownloadOptions lookup={lookup} releasesUrl={releasesUrl} />
          </div>
        </section>

        <section id="installation" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Start here</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330] sm:text-4xl">Install with confidence.</h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">Use the steps for the package you selected. Keep your existing installation in place when updating; a supported update should not require an uninstall.</p>
              <a href="#updates" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5638C4] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                How updates work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <div className="divide-y divide-[#E4E7F0] border-y border-[#E4E7F0]">
              {installationGuides.map((guide, index) => (
                <details key={guide.id} open={index === 0} className="group py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block text-base font-semibold text-[#0B1330]">{guide.title}</span>
                      <span className="mt-1 block text-xs text-[#6B7694]">{guide.lead}</span>
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#E4E7F0] text-[#596580] transition-transform group-open:rotate-45">
                      <span aria-hidden="true" className="text-xl leading-none">+</span>
                    </span>
                  </summary>
                  <div className="pb-2 pt-4">
                    <ol className="space-y-3">
                      {guide.steps.map((step) => <li key={step} className="flex gap-3 text-sm leading-6 text-[#596580]"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#F0ECFF] text-[10px] font-bold text-[#5638C4]"><Check aria-hidden="true" className="h-3 w-3" /></span>{step}</li>)}
                    </ol>
                    <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950">{guide.note}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="updates" className="scroll-mt-24 bg-[#0B1330] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6BDFB]">Built to move forward</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Updates, without starting over.</h2>
              <p className="mt-4 text-sm leading-6 text-[#C5CCDF]">Supported desktop installations can check for updates, download in the background after your approval, then install when you choose a safe restart.</p>
            </div>
            <div className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
              <article className="bg-[#111B3B] p-6">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/5 text-[#B9ACF6]"><RefreshCw aria-hidden="true" className="h-5 w-5" /></span>
                <h3 className="mt-5 text-sm font-semibold">Check and choose</h3>
                <p className="mt-2 text-sm leading-6 text-[#C5CCDF]">Automatic checks follow your update preference. You can also check manually in Desktop Settings. Stable is the default; beta is opt-in.</p>
              </article>
              <article className="bg-[#111B3B] p-6">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/5 text-[#B9ACF6]"><Download aria-hidden="true" className="h-5 w-5" /></span>
                <h3 className="mt-5 text-sm font-semibold">Download in the background</h3>
                <p className="mt-2 text-sm leading-6 text-[#C5CCDF]">VEYRA shows progress and errors. It will not silently install an update or interrupt an active interview session.</p>
              </article>
              <article className="bg-[#111B3B] p-6">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/5 text-[#B9ACF6]"><ShieldCheck aria-hidden="true" className="h-5 w-5" /></span>
                <h3 className="mt-5 text-sm font-semibold">Install at a safe point</h3>
                <p className="mt-2 text-sm leading-6 text-[#C5CCDF]">When installation is ready, approve it and restart when convenient. A configured minimum version can block new sessions, never close an active one.</p>
              </article>
            </div>
            <p className="mt-5 text-xs leading-5 text-[#AEB7CE]">Windows NSIS and Linux AppImage are the intended in-app updater routes. Windows Portable and Linux DEB/RPM/archive require manual or package-manager updates. macOS updates require signed, notarized builds.</p>
          </div>
        </section>

        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Compatibility</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330]">The build matrix, plainly.</h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">These are the architectures in the current packaging configuration. A release must include a package before it becomes downloadable.</p>
            </div>
            <div className="divide-y divide-[#E4E7F0] border-y border-[#E4E7F0]">
              {[
                ['Windows', 'x64', 'NSIS installer · Portable executable'],
                ['macOS', 'x64 and arm64', 'DMG · ZIP'],
                ['Linux', 'x64', 'AppImage · DEB · RPM · tar.gz'],
              ].map(([system, architecture, packages]) => (
                <div key={system} className="grid gap-1 py-4 sm:grid-cols-[120px_140px_1fr] sm:items-center sm:gap-4">
                  <span className="text-sm font-semibold text-[#0B1330]">{system}</span>
                  <span className="text-xs font-medium text-[#5638C4]">{architecture}</span>
                  <span className="text-xs leading-5 text-[#596580]">{packages}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mx-auto mt-5 max-w-[1120px] text-xs leading-5 text-[#6B7694]">Minimum OS versions, disk-space figures and additional runtime requirements are not advertised here because they have not been independently established for published installers.</p>
        </section>

        <section className="bg-[#F7F8FC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-[1120px] gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Release notes</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330]">What shipped.</h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">This section only reflects a published, verified stable release. Drafts and prereleases are not presented as stable downloads.</p>
            </div>
            {release ? (
              <article className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Stable</span>
                  <span className="text-xs text-[#6B7694]">{release.publishedAt ? new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(release.publishedAt)) : 'Publication date not provided'}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B1330]">VEYRA Desktop v{release.version}</h3>
                <p className="mt-2 text-sm leading-6 text-[#596580]">See the release’s original notes and complete asset list on GitHub.</p>
                <a href={release.releaseNotes} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D8DCE8] px-4 text-sm font-semibold text-[#202B48] transition-colors hover:border-[#6B4FE0] hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                  Read release notes <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            ) : lookup.betaRelease ? (
              <article className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-900">Beta prerelease</span>
                  <span className="text-xs text-[#6B7694]">{lookup.betaRelease.publishedAt ? new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(lookup.betaRelease.publishedAt)) : 'Publication date not provided'}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B1330]">VEYRA Desktop v{lookup.betaRelease.version}</h3>
                <p className="mt-2 text-sm leading-6 text-[#596580]">This is a prerelease, not a stable version. Review its notes and available packages before choosing it.</p>
                <a href={lookup.betaRelease.releaseNotes} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D8DCE8] px-4 text-sm font-semibold text-[#202B48] transition-colors hover:border-[#6B4FE0] hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                  Read beta release notes <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            ) : (
              <div className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#F0ECFF] text-[#6B4FE0]"><Sparkles aria-hidden="true" className="h-5 w-5" /></span>
                <h3 className="mt-4 text-lg font-semibold text-[#0B1330]">No stable release notes to show yet.</h3>
                <p className="mt-2 text-sm leading-6 text-[#596580]">When the first verified stable release is published, its real version, publication date and release notes will appear here.</p>
                <a href={releasesUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#5638C4] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                  Check GitHub Releases <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </section>

        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-[1120px]">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]"><CircleHelp aria-hidden="true" className="h-4 w-4" /> Good to know</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330] sm:text-4xl">Download questions, answered.</h2>
            </div>
            <div className="mt-8 grid gap-x-12 md:grid-cols-2">
              {faqs.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E4E7F0] py-4">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-left text-sm font-semibold text-[#202B48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                    {faq.question}
                    <span aria-hidden="true" className="shrink-0 text-xl font-normal text-[#6B4FE0] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-3 pr-7 text-sm leading-6 text-[#596580]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F7F8FC] px-5 py-12 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-5 rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0B1330]">Not sure what’s available?</p>
              <p className="mt-1 text-sm leading-6 text-[#596580]">The release list is the source of truth. This page never invents filenames or points to an unpublished installer.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={releasesUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0B1330] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1A2A55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2">
                GitHub Releases <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D8DCE8] px-4 text-sm font-semibold text-[#202B48] transition-colors hover:border-[#6B4FE0] hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2">
                Contact support <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="mx-auto mt-5 flex max-w-[1120px] items-start gap-2 text-xs leading-5 text-[#6B7694]">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            GitHub Releases and Actions have storage, bandwidth, retention, rate-limit and runner-minute limits. No unlimited hosting or service-level guarantee is implied.
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
