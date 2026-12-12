import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  CircleHelp,
  Download,
  Laptop,
  LockKeyhole,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { ClipLine, ScrollReveal } from '@/components/marketing/motion-primitives';
import { DownloadOptions } from './DownloadOptions';
import { getDesktopReleaseLookup } from '@/lib/releases/desktop-release';

export const metadata: Metadata = {
  title: 'Download VEYRA Desktop',
  description: 'Download VEYRA for Windows, macOS or Linux and get your AI interview copilot ready in minutes.',
};

export const revalidate = 300;

const faqs = [
  {
    question: 'Is VEYRA free to download?',
    answer: 'The desktop application is free to download. AI usage may depend on the local model you choose, your own provider credentials, or an eligible VEYRA cloud plan.',
  },
  {
    question: 'Which operating systems are supported?',
    answer: 'VEYRA Desktop is available as an Early Access preview for 64-bit Windows PCs, Intel and Apple silicon Macs, and 64-bit Linux computers. Choose the build that matches your computer.',
  },
  {
    question: 'Which package should I choose?',
    answer: 'Choose the Windows installer for a guided setup. On Mac, first select Intel or Apple silicon. On Linux, choose the package format that matches your distribution.',
  },
  {
    question: 'How do I install VEYRA?',
    answer: 'Download the package for your system, open it and follow the platform-specific steps below. Sign in or complete onboarding when VEYRA starts.',
  },
  {
    question: 'Will VEYRA update automatically?',
    answer: 'Supported builds can check for updates and install them after you approve. Some packages update through the app; others need a fresh download or your Linux package manager.',
  },
  {
    question: 'Can I change update channels?',
    answer: 'The regular version is recommended. Preview versions may be offered separately and are not the same as a finished release.',
  },
  {
    question: 'What if a download fails?',
    answer: 'Use your browser’s downloads area to retry or cancel. If the download did not start, return here and choose the package again. You can also contact VEYRA support.',
  },
  {
    question: 'How can I verify a download?',
    answer: 'Open “Advanced: verify this file” beside a package to see its optional SHA-256 value. A matching value helps detect file changes, but does not by itself prove who published it.',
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
    lead: 'Windows PC · 64-bit',
    steps: [
      'Download the Windows installer, or choose the portable app or portable ZIP if you prefer not to install. Open the file from your browser’s downloads area.',
      'For the installer, follow the setup steps and open VEYRA from the Start menu. For a portable package, extract it if needed and run VEYRA.exe.',
      'Sign in or follow the setup steps shown in VEYRA.',
    ],
    note: 'This preview is unsigned. Windows SmartScreen may warn about an unknown publisher. Check that the file came from this page, verify its SHA-256 value, and inspect the file’s Properties before running it. Never turn off Windows security protections or Microsoft Defender.',
  },
  {
    id: 'macos-install',
    title: 'macOS',
    lead: 'Intel or Apple silicon',
    steps: [
      'Choose Intel or Apple silicon to match your Mac.',
      'Open the downloaded DMG and move VEYRA to Applications, or extract the ZIP and move the app there.',
      'If macOS blocks the first launch because this preview is unsigned, open System Settings → Privacy & Security and use Open Anyway only after verifying the file came from this page.',
    ],
    note: 'This preview is not signed or notarized. macOS will show a security notice. Do not bypass a warning if you are unsure about the file.',
  },
  {
    id: 'linux-install',
    title: 'Linux',
    lead: '64-bit · choose the format for your distribution',
    steps: [
      'AppImage: make the file executable with chmod +x Veyra-*.AppImage, then run it.',
      'Debian/Ubuntu: install with sudo apt install ./Veyra-*.deb. Fedora/RPM: install with sudo dnf install ./Veyra-*.rpm.',
      'Compressed archive: extract it, keep the files together, and run the VEYRA executable. Use chmod +x if the executable permission was lost.',
    ],
    note: 'Linux packages are not interchangeable. Choose the format for your distribution; VEYRA will not guess for you.',
  },
];

const downloadStatuses = new Set([
  'no-release',
  'service-unavailable',
  'release-unverified',
  'no-compatible-package',
  'select-architecture',
  'select-package',
  'invalid-selection',
]);

export default async function DownloadPage({
  searchParams,
}: {
  searchParams?: Promise<{ downloadStatus?: string }>;
}) {
  const lookup = await getDesktopReleaseLookup();
  const release = lookup.release;
  const params = await searchParams;
  const downloadStatus = params?.downloadStatus && downloadStatuses.has(params.downloadStatus)
    ? params.downloadStatus
    : undefined;

  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header theme="dark" />
      <main>
        <section className="veyra-halftone-dark relative overflow-hidden bg-[#0B1330] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,120,241,0.22),transparent_68%)]" />
          <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:gap-16 lg:px-12 lg:pb-24 lg:pt-36">
            <div className="max-w-[600px]">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C6BDFB]">
                <span className="h-px w-7 bg-[#9A85F5]" />
                VEYRA Desktop
              </p>
              <h1 className="mt-6 max-w-[560px] text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl lg:text-[64px]">
                <ClipLine delay={0.04}>Your next interview</ClipLine>
                <ClipLine delay={0.12}>starts with VEYRA.</ClipLine>
              </h1>
              <p className="mt-6 max-w-[510px] text-base leading-7 text-[#D3D8EA] sm:text-lg sm:leading-8">
                Download VEYRA for your computer and get your AI interview copilot ready in minutes.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${release ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100' : 'border-white/15 bg-white/5 text-[#D3D8EA]'}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${release ? 'bg-emerald-300' : 'bg-[#AAB2C8]'}`} />
                  {release
                    ? `Stable v${release.version}`
                    : lookup.betaRelease
                      ? `Early Access v${lookup.betaRelease.version} available`
                      : 'Desktop installer coming soon'}
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1.5 text-[#D3D8EA]">Windows · Mac · Linux</span>
              </div>

              <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row">
                <a
                  href="#download-center"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#8B78F1] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#7660E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
                >
                  {release || lookup.betaRelease ? 'Choose your download' : 'See supported computers'} <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href="#installation"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
                >
                  Installation guide <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-[#BCC4D9]">
                <span className="inline-flex items-center gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#B9ACF6]" /> You choose when to start a live session</span>
                <span className="inline-flex items-center gap-2"><RefreshCw aria-hidden="true" className="h-4 w-4 text-[#B9ACF6]" /> Update when you are ready</span>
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
            <p className="flex items-center gap-2"><Laptop aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> Windows PCs · Intel and Apple silicon Macs · Linux</p>
            <p className="flex items-center gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> Download details checked before links appear</p>
            <p className="flex items-center gap-2"><RefreshCw aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> Updates available for supported installs</p>
          </div>
        </section>

        <section id="download-center" className="scroll-mt-24 bg-[#F7F8FC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Downloads</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330] sm:text-4xl">One clear choice for your system.</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#596580]">We will recommend the right computer type when we can identify it. You can always choose a different system below.</p>
              </div>
            </div>
            <DownloadOptions lookup={lookup} downloadStatus={downloadStatus} />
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
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#E4E7F0] text-[#596580] transition-transform duration-200 group-open:rotate-45">
                      <Plus aria-hidden="true" className="h-4 w-4" />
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
            <ScrollReveal className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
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
            </ScrollReveal>
            <p className="mt-5 text-xs leading-5 text-[#AEB7CE]">Automatic updates are available only for supported app installations. Some Windows and Linux packages update manually or through your distribution; Mac updates depend on the app being properly signed and notarized.</p>
          </div>
        </section>

        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Compatibility</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330]">Made for your computer.</h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">We are preparing VEYRA for these computer types. A download will appear only when a compatible installer is ready.</p>
            </div>
            <div className="divide-y divide-[#E4E7F0] border-y border-[#E4E7F0]">
              {[
                ['Windows PC', '64-bit', 'Guided installer · Portable app'],
                ['Mac', 'Intel · Apple silicon', 'Disk image · ZIP file'],
                ['Linux', '64-bit', 'AppImage · Debian · Fedora · Archive'],
              ].map(([system, architecture, packages]) => (
                <div key={system} className="grid gap-1 py-4 sm:grid-cols-[120px_140px_1fr] sm:items-center sm:gap-4">
                  <span className="text-sm font-semibold text-[#0B1330]">{system}</span>
                  <span className="text-xs font-medium text-[#5638C4]">{architecture}</span>
                  <span className="text-xs leading-5 text-[#596580]">{packages}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mx-auto mt-5 max-w-[1120px] text-xs leading-5 text-[#6B7694]">The available version and file size will be shown beside each download when an installer is ready.</p>
        </section>

        <section className="bg-[#F7F8FC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Your choice</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330]">Permissions stay in your hands.</h2>
            </div>
            <div className="divide-y divide-[#E4E7F0] border-y border-[#E4E7F0]">
              <p className="py-4 text-sm leading-6 text-[#596580]">VEYRA may ask for microphone access when you choose a live session or voice practice. You can decide whether to allow it.</p>
              <p className="py-4 text-sm leading-6 text-[#596580]">Model files are downloaded only when you choose a model to install. Your browser also uses the network for sign-in and any online services you choose.</p>
            </div>
          </div>
        </section>

        <section className="bg-[#F7F8FC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-[1120px] gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4FE0]">Latest version</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330]">Stay up to date.</h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">This page shows the current stable version only when its downloads are ready.</p>
            </div>
            {release ? (
              <article className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-800">Stable</span>
                  <span className="text-xs text-[#6B7694]">{release.publishedAt ? new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(release.publishedAt)) : 'Publication date not provided'}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B1330]">VEYRA Desktop v{release.version}</h3>
                <p className="mt-2 text-sm leading-6 text-[#596580]">The current stable version is ready for the compatible systems listed above.</p>
              </article>
            ) : lookup.betaRelease ? (
              <article className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-900">Preview version</span>
                  <span className="text-xs text-[#6B7694]">{lookup.betaRelease.publishedAt ? new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(lookup.betaRelease.publishedAt)) : 'Publication date not provided'}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B1330]">VEYRA Desktop v{lookup.betaRelease.version}</h3>
                <p className="mt-2 text-sm leading-6 text-[#596580]">This early preview is separate from the recommended stable version and may change.</p>
              </article>
            ) : (
              <div className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#F0ECFF] text-[#6B4FE0]"><Sparkles aria-hidden="true" className="h-5 w-5" /></span>
                <h3 className="mt-4 text-lg font-semibold text-[#0B1330]">The first desktop version is on its way.</h3>
                <p className="mt-2 text-sm leading-6 text-[#596580]">We will add its version and compatible downloads here as soon as they are ready.</p>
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
                    <Plus aria-hidden="true" className="h-4 w-4 shrink-0 text-[#6B4FE0] transition-transform duration-200 group-open:rotate-45" />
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
              <p className="text-sm font-semibold text-[#0B1330]">Need help choosing a download?</p>
              <p className="mt-1 text-sm leading-6 text-[#596580]">Tell us which computer you use and we’ll help you find the right option.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D8DCE8] px-4 text-sm font-semibold text-[#202B48] transition-colors hover:border-[#6B4FE0] hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2">
                Contact support <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
