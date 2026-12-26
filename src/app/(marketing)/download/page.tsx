import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownToLine,
  ArrowRight,
  CircleHelp,
  Cpu,
  Download,
  ExternalLink,
  Laptop,
  LockKeyhole,
  Mic,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { ClipLine, ScrollReveal, StaggerCard, StaggerGrid } from '@/components/marketing/motion-primitives';
import type { DesktopPackageFormat, DesktopPlatform } from '@/lib/releases/desktop-release';
import { DownloadOptions } from './DownloadOptions';
import { HeroScene } from './HeroScene';
import { InstallGuide, SafetyGuide } from './SafetyGuide';
import { Aurora, Marquee, SpotlightCard } from './download-motion';
import { getDesktopReleaseLookup, getDesktopReleasesUrl } from '@/lib/releases/desktop-release';

export const metadata: Metadata = {
  title: 'Download VEYRA Desktop',
  description: 'Download VEYRA for Windows, Mac or Linux and get your AI interview copilot ready in minutes.',
};

export const revalidate = 300;

const faqs = [
  {
    question: 'Is VEYRA free to download?',
    answer: 'Yes, the desktop app is free to download. Using AI inside it depends on what you choose: a model that runs on your computer, your own provider key, or an eligible VEYRA cloud plan.',
  },
  {
    question: 'Is it safe to install?',
    answer: 'Download VEYRA only from this page, and check the file’s fingerprint (SHA-256) against the one shown under “Check this file” before you open it. If they match, the file is exactly what we published. Windows and Mac may still show a caution screen the first time, because VEYRA is not registered with Microsoft and Apple yet. We explain that screen above.',
  },
  {
    question: 'Why does my computer show a warning?',
    answer: 'Apple and Microsoft charge publishers a yearly fee to be registered, and they warn about apps from publishers they do not know yet. VEYRA Desktop is new and is not registered yet, so you may see a notice the first time you open it. That notice is about publisher recognition, not a virus scan result. If your antivirus reports malware, do not continue.',
  },
  {
    question: 'Which computers does VEYRA work on?',
    answer: 'VEYRA is built for 64-bit Windows PCs, Intel and Apple silicon Macs, and 64-bit Linux computers. This page only offers a package for a computer type when that package is present in the published release, so check the list under “Works on”.',
  },
  {
    question: 'Which package should I choose?',
    answer: 'On Windows, pick the installer. On a Mac, first choose Intel or Apple silicon, then the disk image. On Linux, the AppImage works on most systems, or pick the format your system uses.',
  },
  {
    question: 'Will VEYRA update itself?',
    answer: 'Supported installs can check for updates and install them once you say yes. Some packages are updated by downloading a new copy, or through your Linux package manager.',
  },
  {
    question: 'Can I choose which updates I get?',
    answer: 'The regular version is recommended. Preview versions may be offered separately, and they are not the same as a finished release.',
  },
  {
    question: 'What if a download fails?',
    answer: 'Check your browser’s downloads area to retry or cancel. If nothing started, come back to this page and choose the package again. You can also contact VEYRA support.',
  },
  {
    question: 'How can I check that my download is genuine?',
    answer: 'Open “Check this file” next to a download to see its fingerprint (a SHA-256 code). Compare it with the code on your computer. If they match, the file is exactly the one published here; a matching fingerprint detects changes, but does not by itself prove who published the file.',
  },
  {
    question: 'My computer type is not listed. What now?',
    answer: 'Please do not install a package made for another system. Check the release notes and contact VEYRA support to ask about future support.',
  },
  {
    question: 'Where do I report a problem with installing?',
    answer: 'Contact VEYRA support and tell us your operating system, processor type, package and version. Please do not send private interview material or passwords.',
  },
];

const features = [
  {
    icon: Mic,
    title: 'Live Copilot',
    text: 'Get suggestions during a real conversation. It only starts when you say so.',
  },
  {
    icon: Sparkles,
    title: 'Practice Studio',
    text: 'Rehearse your answers out loud before the interview that counts.',
  },
  {
    icon: Cpu,
    title: 'Your choice of AI',
    text: 'Run a model on your own computer, use your own provider key, or choose a VEYRA cloud plan.',
  },
  {
    icon: LockKeyhole,
    title: 'Private by default',
    text: 'Capture is off until you turn it on, and your own background stays separate from AI suggestions.',
  },
];

const tickerItems = [
  'Live Copilot',
  'Practice Studio',
  'Windows, Mac and Linux',
  'Capture is off by default',
  'Run AI on your computer or in the cloud',
  'Updates when you are ready',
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

function formatDate(value: string | null | undefined) {
  return value
    ? new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value))
    : 'Publication date not provided';
}

export default async function DownloadPage({
  searchParams,
}: {
  searchParams?: Promise<{ downloadStatus?: string }>;
}) {
  const lookup = await getDesktopReleaseLookup();
  const releasesUrl = getDesktopReleasesUrl();
  const release = lookup.release;
  const params = await searchParams;
  const downloadStatus = params?.downloadStatus && downloadStatuses.has(params.downloadStatus)
    ? params.downloadStatus
    : undefined;
  const displayRelease = release ?? lookup.betaRelease ?? null;
  const hasDownload = Boolean(displayRelease);
  const platformDetails: Record<DesktopPlatform, { label: string; icon: string }> = {
    windows: { label: 'Windows', icon: '/brand/platforms/windows.svg' },
    macos: { label: 'Mac', icon: '/brand/platforms/apple.svg' },
    linux: { label: 'Linux', icon: '/brand/platforms/linux.svg' },
  };
  const packageLabels: Record<DesktopPackageFormat, string> = {
    nsis: 'Windows installer',
    portable: 'Windows portable app',
    'portable-zip': 'Windows portable ZIP',
    dmg: 'Mac disk image',
    zip: 'ZIP archive',
    appimage: 'AppImage',
    deb: 'Debian package',
    rpm: 'RPM package',
    'tar.gz': 'Compressed archive',
  };
  const availablePlatforms = (Object.keys(platformDetails) as DesktopPlatform[])
    .map((id) => ({
      id,
      ...platformDetails[id],
      assets: displayRelease?.assets.filter((asset) => asset.platform === id) ?? [],
    }))
    .filter((platform) => platform.assets.length > 0);

  return (
    <div className="min-h-screen bg-white text-[#0F1B3D]">
      <Header theme="dark" />
      <main>
        {/* ------------------------------------------------------------ */}
        {/* Hero                                                         */}
        {/* ------------------------------------------------------------ */}
        <section className="veyra-halftone-dark relative overflow-hidden bg-[#0B1330] text-white">
          <Aurora />
          <div className="relative mx-auto grid max-w-[1440px] gap-16 px-5 pb-24 pt-28 sm:px-8 sm:pb-28 sm:pt-32 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:gap-16 lg:px-12 lg:pb-32 lg:pt-36">
            <div className="max-w-[600px]">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#C6BDFB]">
                <span className="h-px w-7 bg-[#9A85F5]" />
                VEYRA Desktop
              </p>
              <h1 className="mt-6 max-w-[560px] text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl lg:text-[64px]">
                <ClipLine delay={0.04}>Your next interview</ClipLine>
                <ClipLine delay={0.12}>starts with VEYRA.</ClipLine>
              </h1>
              <p className="mt-6 max-w-[510px] text-base leading-7 text-[#D3D8EA] sm:text-lg sm:leading-8">
                Download VEYRA for your computer and have your AI interview copilot ready in minutes.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 text-xs font-medium">
                <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 ${release ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100' : 'border-white/15 bg-white/5 text-[#D3D8EA]'}`}>
                  <span className="relative flex h-1.5 w-1.5">
                    {hasDownload && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/70 motion-reduce:animate-none" />}
                    <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${hasDownload ? 'bg-emerald-300' : 'bg-[#AAB2C8]'}`} />
                  </span>
                  {release
                    ? `Version ${release.version}`
                    : lookup.betaRelease
                      ? `Early Access ${lookup.betaRelease.version} is ready`
                      : lookup.status !== 'not-found'
                        ? 'Download details temporarily unavailable'
                        : 'Desktop installer coming soon'}
                </span>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-3.5 py-1.5 text-[#D3D8EA]">
                  {availablePlatforms.length > 0 ? (
                    availablePlatforms.map((platform) => (
                      <Image key={platform.id} src={platform.icon} alt="" aria-hidden="true" width={16} height={16} className="h-3.5 w-3.5 object-contain brightness-0 invert" />
                    ))
                  ) : (
                    ['windows', 'apple', 'linux'].map((brand) => (
                      <Image key={brand} src={`/brand/platforms/${brand}.svg`} alt="" aria-hidden="true" width={16} height={16} className="h-3.5 w-3.5 object-contain brightness-0 invert" />
                    ))
                  )}
                  {availablePlatforms.length > 0
                    ? `Available: ${availablePlatforms.map((platform) => platform.label).join(' · ')}`
                    : 'Windows, Mac and Linux'}
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row">
                <a
                  href="#download-center"
                  className="group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#8B78F1] px-6 text-sm font-semibold text-white shadow-[0_12px_34px_rgba(139,120,241,0.45)] transition-all hover:bg-[#7660E8] hover:shadow-[0_16px_44px_rgba(139,120,241,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
                >
                  <span aria-hidden="true" className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/25 transition-transform duration-700 group-hover:translate-x-[400%]" />
                  <span className="relative">{hasDownload ? 'Choose your download' : 'See supported computers'}</span>
                  <ArrowDownToLine aria-hidden="true" className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#installation"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
                >
                  How to install <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-[#BCC4D9]">
                <span className="inline-flex items-center gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#B9ACF6]" /> You choose when a live session starts</span>
                <span className="inline-flex items-center gap-2"><RefreshCw aria-hidden="true" className="h-4 w-4 text-[#B9ACF6]" /> Update when you are ready</span>
              </div>
            </div>

            <HeroScene />
          </div>
        </section>

        {/* ticker */}
        <section aria-label="Highlights" className="border-y border-white/5 bg-[#0B1330] py-5">
          <Marquee items={tickerItems} />
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Download center                                              */}
        {/* ------------------------------------------------------------ */}
        <section id="download-center" className="relative scroll-mt-24 bg-[#F7F8FC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1120px]">
            <ScrollReveal className="mb-9 max-w-2xl">
              <p className="text-sm font-semibold text-[#6B4FE0]">Downloads</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330] sm:text-4xl">Pick your computer, then download.</h2>
              <p className="mt-3 text-sm leading-6 text-[#596580]">We try to spot your computer for you. If we guess wrong, just choose a different one below.</p>
            </ScrollReveal>
            <DownloadOptions lookup={lookup} downloadStatus={downloadStatus} releasesUrl={releasesUrl} />
          </div>
        </section>

        {/* quick trust strip */}
        <section className="border-b border-[#E4E7F0] bg-white">
          <div className="mx-auto grid max-w-[1440px] gap-4 px-5 py-5 text-xs text-[#596580] sm:grid-cols-3 sm:px-8 lg:px-12">
            <p className="flex items-center gap-2"><Laptop aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> Windows PCs, Intel and Apple silicon Macs, and Linux</p>
            <p className="flex items-center gap-2"><ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> Every download is checked before it appears</p>
            <p className="flex items-center gap-2"><RefreshCw aria-hidden="true" className="h-4 w-4 text-[#6B4FE0]" /> Updates for supported installs</p>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Safety                                                       */}
        {/* ------------------------------------------------------------ */}
        <section id="safe" className="relative scroll-mt-24 overflow-hidden bg-[#0B1330] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <Aurora />
          <div className="relative mx-auto max-w-[1120px]">
            <ScrollReveal className="mb-10 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#C6BDFB]"><ShieldCheck aria-hidden="true" className="h-4 w-4" /> Good to know before you install</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Seeing a security notice? That is expected.</h2>
              <p className="mt-4 text-sm leading-6 text-[#C5CCDF] sm:text-base sm:leading-7">
                VEYRA Desktop is new, and it is not registered with Apple and Microsoft yet. Until it is, your computer may ask you to confirm once before it opens. Here is exactly what to click.
              </p>
            </ScrollReveal>
            <SafetyGuide />
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Install                                                      */}
        {/* ------------------------------------------------------------ */}
        <section id="installation" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <ScrollReveal>
              <p className="text-sm font-semibold text-[#6B4FE0]">Start here</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330] sm:text-4xl">Installing takes about a minute.</h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">Follow the steps for your computer. Updating later? Keep your current install in place. You do not need to uninstall first.</p>
              <a href="#updates" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5638C4] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                How updates work <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <InstallGuide />
            </ScrollReveal>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* What you get                                                 */}
        {/* ------------------------------------------------------------ */}
        <section className="bg-[#F7F8FC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1120px]">
            <ScrollReveal className="max-w-2xl">
              <p className="text-sm font-semibold text-[#6B4FE0]">Inside VEYRA Desktop</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330] sm:text-4xl">Everything you need, on your own computer.</h2>
            </ScrollReveal>
            <StaggerGrid className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ icon: Icon, title, text }) => (
                <StaggerCard key={title}>
                  <SpotlightCard className="h-full rounded-2xl border border-[#E4E7F0] bg-white p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#8B78F1] to-[#5638C4] text-white shadow-[0_10px_24px_rgba(107,79,224,0.35)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold text-[#0B1330]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#596580]">{text}</p>
                  </SpotlightCard>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Updates                                                      */}
        {/* ------------------------------------------------------------ */}
        <section id="updates" className="relative scroll-mt-24 overflow-hidden bg-[#0B1330] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <Aurora />
          <div className="relative mx-auto max-w-[1120px]">
            <ScrollReveal className="max-w-2xl">
              <p className="text-sm font-semibold text-[#C6BDFB]">Built to keep up with you</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Updates, without starting over.</h2>
              <p className="mt-4 text-sm leading-6 text-[#C5CCDF]">Supported installs can look for updates, download them in the background once you agree, and install them when you choose to restart.</p>
            </ScrollReveal>
            <StaggerGrid className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                { icon: RefreshCw, title: 'It checks, you decide', text: 'VEYRA looks for updates on its own, or you can check by hand in Desktop Settings. The regular version is the default. Previews are opt-in.' },
                { icon: Download, title: 'It downloads quietly', text: 'You see progress and any problems. VEYRA never installs an update silently, and never interrupts a live interview session.' },
                { icon: ShieldCheck, title: 'It installs when you are ready', text: 'Approve the update and restart when it suits you. An update can stop a new session from starting, but it will never close one that is running.' },
              ].map(({ icon: Icon, title, text }) => (
                <StaggerCard key={title}>
                  <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[#C6BDFB]"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                    <h3 className="mt-5 text-base font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#C5CCDF]">{text}</p>
                  </SpotlightCard>
                </StaggerCard>
              ))}
            </StaggerGrid>
            <p className="mt-6 text-xs leading-5 text-[#AEB7CE]">Automatic updates only work for supported installs. Some Windows and Linux packages are updated by downloading a new copy, or through your Linux package manager. Mac updates depend on the app being registered with Apple.</p>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Compatibility + permissions                                  */}
        {/* ------------------------------------------------------------ */}
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1120px] gap-14 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <p className="text-sm font-semibold text-[#6B4FE0]">Works on</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330]">Made for your computer.</h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">
                {displayRelease
                  ? `These are the platforms and package types in version ${displayRelease.version}.${displayRelease.channel === 'beta' ? ' This is an Early Access release.' : ''}`
                  : 'A download only appears when there is a ready-to-use installer for that computer type.'}
              </p>
              <div className="mt-6 divide-y divide-[#E4E7F0] border-y border-[#E4E7F0]">
                {availablePlatforms.length > 0 ? (
                  availablePlatforms.map(({ id, label, icon, assets }) => {
                    const architectures = [...new Set(assets.map((asset) => asset.arch))];
                    const formats = [...new Set(assets.map((asset) => asset.format))];
                    return (
                      <div key={id} className="flex items-center gap-4 py-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#F1F2F7]">
                          <Image src={icon} alt="" aria-hidden="true" width={24} height={24} className="h-5 w-5 object-contain brightness-0 opacity-70" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-[#0B1330]">
                            {label}
                            <span className="ml-1 text-xs font-medium text-[#5638C4]">{architectures.join(' · ')}</span>
                          </span>
                          <span className="mt-0.5 block text-xs text-[#596580]">
                            {formats.map((format) => packageLabels[format]).join(' · ')}
                          </span>
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-4 text-sm leading-6 text-[#596580]">
                    <p>
                      No verified release packages are available right now. Check back later rather than installing a package from another source.
                    </p>
                    {lookup.status !== 'not-found' && (
                      <a
                        href={releasesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#D8DCE8] bg-white px-4 text-sm font-semibold text-[#202B48] transition-colors hover:bg-[#F1F2F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                      >
                        View releases on GitHub
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <p className="text-sm font-semibold text-[#6B4FE0]">Your choice</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330]">You stay in control.</h2>
              <div className="mt-6 space-y-4">
                {[
                  { icon: Mic, text: 'VEYRA asks for microphone access only when you start a live session or voice practice. You decide whether to allow it.' },
                  { icon: Cpu, text: 'AI model files are downloaded only when you choose to install one. VEYRA also uses the internet for signing in and for any online services you pick.' },
                  { icon: LockKeyhole, text: 'Capture is off until you turn it on.' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex gap-4 rounded-2xl border border-[#E4E7F0] bg-[#FBFAFF] p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F0ECFF] text-[#6B4FE0]"><Icon aria-hidden="true" className="h-5 w-5" /></span>
                    <p className="text-sm leading-6 text-[#596580]">{text}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Latest version                                               */}
        {/* ------------------------------------------------------------ */}
        <section className="bg-[#F7F8FC] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-[1120px] gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <ScrollReveal>
              <p className="text-sm font-semibold text-[#6B4FE0]">Latest version</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330]">Stay up to date.</h2>
              <p className="mt-4 text-sm leading-6 text-[#596580]">The version shown here is the one you will get when you download.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              {release ? (
                <article className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">Stable</span>
                    <span className="text-xs text-[#6B7694]">{formatDate(release.publishedAt)}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B1330]">VEYRA Desktop {release.version}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#596580]">The current stable version is ready for the computers listed above.</p>
                </article>
              ) : lookup.betaRelease ? (
                <article className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">Early Access</span>
                    <span className="text-xs text-[#6B7694]">{formatDate(lookup.betaRelease.publishedAt)}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0B1330]">VEYRA Desktop {lookup.betaRelease.version}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#596580]">This early version is separate from the recommended stable release and may change before launch.</p>
                </article>
              ) : lookup.status === 'not-found' ? (
                <div className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#F0ECFF] text-[#6B4FE0]"><Sparkles aria-hidden="true" className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-semibold text-[#0B1330]">The first desktop version is on its way.</h3>
                  <p className="mt-2 text-sm leading-6 text-[#596580]">We will show its version and downloads here as soon as they are ready.</p>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E4E7F0] bg-white p-6 sm:p-8">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#F0ECFF] text-[#6B4FE0]"><Sparkles aria-hidden="true" className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-semibold text-[#0B1330]">We could not check the latest version just now.</h3>
                  <p className="mt-2 text-sm leading-6 text-[#596580]">No download has started. Please try again in a little while, or view published files directly on GitHub Releases.</p>
                  <a
                    href={releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#D8DCE8] bg-white px-4 text-sm font-semibold text-[#202B48] transition-colors hover:bg-[#F1F2F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                  >
                    View releases on GitHub
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </ScrollReveal>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* FAQ                                                          */}
        {/* ------------------------------------------------------------ */}
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-[1120px]">
            <ScrollReveal className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B4FE0]"><CircleHelp aria-hidden="true" className="h-4 w-4" /> Questions</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#0B1330] sm:text-4xl">Download questions, answered.</h2>
            </ScrollReveal>
            <div className="mt-8 grid gap-x-12 md:grid-cols-2">
              {faqs.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E4E7F0] py-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-md text-left text-sm font-semibold text-[#202B48] transition-colors hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F0ECFF] text-[#6B4FE0] transition-transform duration-300 group-open:rotate-45">
                      <Plus aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="pb-3 pr-9 pt-2 text-sm leading-6 text-[#596580]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Closing call to action                                       */}
        {/* ------------------------------------------------------------ */}
        <section className="bg-white px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
          <ScrollReveal className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[28px] bg-[#0B1330] px-6 py-12 text-white sm:px-12 sm:py-16">
            <Aurora />
            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div className="max-w-xl">
                <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Ready when you are.</h2>
                <p className="mt-3 text-sm leading-6 text-[#C5CCDF] sm:text-base sm:leading-7">Download VEYRA, sign in and run your first practice session today.</p>
                <p className="mt-4 text-xs text-[#AEB7CE]">Need a hand choosing a download? <Link href="/contact" className="font-semibold text-white underline underline-offset-2">Contact support</Link></p>
              </div>
              <a
                href="#download-center"
                className="group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-6 text-sm font-semibold text-[#0B1330] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1330]"
              >
                Download VEYRA <ArrowDownToLine aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </ScrollReveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
