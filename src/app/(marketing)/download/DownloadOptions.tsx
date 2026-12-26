'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  CircleAlert,
  Copy,
  Cpu,
  ExternalLink,
  Info,
  PartyPopper,
  ShieldCheck,
} from 'lucide-react';
import { MOTION } from '@/lib/motion';
import {
  detectDesktopPlatform,
  formatReleaseSize,
  type DesktopArchitecture,
  type DesktopPackageFormat,
  type DesktopPlatform,
  type DesktopReleaseLookup,
} from '@/lib/releases/desktop-release';

const platforms: Array<{
  id: DesktopPlatform;
  label: string;
  detail: string;
  architectures: DesktopArchitecture[];
  packages: Array<{ format: DesktopPackageFormat; title: string; detail: string; extension: string }>;
}> = [
  {
    id: 'windows',
    label: 'Windows',
    detail: '64-bit PC',
    architectures: ['x64'],
    packages: [
      { format: 'nsis', title: 'Windows installer', detail: 'Guided setup. The easiest choice for most people.', extension: '.exe' },
      { format: 'portable', title: 'Portable app', detail: 'Runs on its own, with no setup.', extension: '.exe' },
      { format: 'portable-zip', title: 'Portable ZIP', detail: 'Unzip the folder and run VEYRA without installing.', extension: '.zip' },
    ],
  },
  {
    id: 'macos',
    label: 'Mac',
    detail: 'Intel or Apple silicon',
    architectures: ['arm64', 'x64'],
    packages: [
      { format: 'dmg', title: 'Disk image', detail: 'Open it and drag VEYRA into Applications.', extension: '.dmg' },
      { format: 'zip', title: 'ZIP file', detail: 'Unzip it and move VEYRA into Applications.', extension: '.zip' },
    ],
  },
  {
    id: 'linux',
    label: 'Linux',
    detail: '64-bit · several formats',
    architectures: ['x64'],
    packages: [
      { format: 'appimage', title: 'AppImage', detail: 'One file that runs on most systems.', extension: '.AppImage' },
      { format: 'deb', title: 'Ubuntu and Debian', detail: 'For Debian-based systems.', extension: '.deb' },
      { format: 'rpm', title: 'Fedora and similar', detail: 'For RPM-based systems.', extension: '.rpm' },
      { format: 'tar.gz', title: 'Compressed archive', detail: 'Unpack it and run VEYRA from the folder.', extension: '.tar.gz' },
    ],
  },
];

const platformMarks: Record<DesktopPlatform, string> = {
  windows: '/brand/platforms/windows.svg',
  macos: '/brand/platforms/apple.svg',
  linux: '/brand/platforms/linux.svg',
};

const recommendedFormats: DesktopPackageFormat[] = ['nsis', 'dmg', 'appimage'];

function formatArchitecture(platform: DesktopPlatform, architecture: DesktopArchitecture) {
  if (platform !== 'macos') return '64-bit (x64)';
  return architecture === 'arm64' ? 'Apple silicon (M1, M2, M3…)' : 'Intel';
}

function getReleaseIssue(status: DesktopReleaseLookup['status'], betaRelease?: DesktopReleaseLookup['betaRelease']) {
  if (status === 'not-found') {
    if (betaRelease) {
      return {
        title: 'The full release is almost here',
        description: 'An early preview is available if you want to try VEYRA now. The recommended stable version is not out yet.',
      };
    }
    return {
      title: 'VEYRA Desktop is not available yet',
      description: 'We are getting the desktop download ready. Check back soon for the first installer.',
    };
  }
  if (status === 'invalid') {
    return {
      title: 'This download is not ready',
      description: 'We could not confirm the latest files, so no download has started. Please try again later.',
    };
  }
  return {
    title: 'Downloads are taking a moment',
    description: 'We could not check for the latest version just now. Please try again in a little while.',
  };
}

const downloadStatusCopy: Record<string, { title: string; description: string }> = {
  'no-release': {
    title: 'The desktop installer is not available yet',
    description: 'No file was downloaded. We will show the installer here when it is ready.',
  },
  'service-unavailable': {
    title: 'We could not check the download just now',
    description: 'No file was downloaded. Please try again; your browser will not start a second download on its own.',
  },
  'release-unverified': {
    title: 'We could not confirm this download',
    description: 'No file was downloaded. Please try again later or contact VEYRA support.',
  },
  'no-compatible-package': {
    title: 'That package is not available',
    description: 'No file was downloaded. Choose another format or check back later.',
  },
  'select-architecture': {
    title: 'Choose your Mac type',
    description: 'Mac downloads are listed separately for Intel and Apple silicon.',
  },
  'select-package': {
    title: 'Choose a Linux package',
    description: 'Linux systems use different formats. Select the one that matches yours.',
  },
  'invalid-selection': {
    title: 'Choose a supported download',
    description: 'That selection is not available. Pick a computer type and package below.',
  },
};

function SecurityNote({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 flex gap-3 rounded-xl border border-[#D8CFFB] bg-[#F5F2FF] p-4 text-xs leading-5 text-[#3F2F8F]">
      <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4FE0]" />
      <p>
        {children}{' '}
        <a href="#safe" className="font-semibold underline underline-offset-2 hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
          See how to open it
        </a>
      </p>
    </div>
  );
}

const DEFAULT_RELEASES_URL = 'https://github.com/Mathew-code01/Veyra/releases';

function GitHubReleasesFallback({ href, tone = 'light' }: { href: string; tone?: 'light' | 'amber' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border bg-white px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${tone === 'amber' ? 'border-amber-300 text-amber-950 hover:bg-amber-100 focus-visible:ring-amber-700' : 'border-[#D8DCE8] text-[#202B48] hover:bg-[#F1F2F7] focus-visible:ring-[#6B4FE0]'}`}
    >
      View releases on GitHub
      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
    </a>
  );
}

export function DownloadOptions({
  lookup,
  downloadStatus,
  releasesUrl = DEFAULT_RELEASES_URL,
}: {
  lookup: DesktopReleaseLookup;
  downloadStatus?: string;
  releasesUrl?: string;
}) {
  const hasStableRelease = Boolean(lookup.release);
  const betaOnly = !hasStableRelease && Boolean(lookup.betaRelease);
  const [platform, setPlatform] = useState<DesktopPlatform | null>(null);
  const [detectedPlatform, setDetectedPlatform] = useState<DesktopPlatform | null>(null);
  const [architecture, setArchitecture] = useState<DesktopArchitecture | null>(null);
  const [previewSelected, setPreviewSelected] = useState(betaOnly);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);
  const [startedKey, setStartedKey] = useState<string | null>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const release = betaOnly
    ? lookup.betaRelease
    : previewSelected
      ? lookup.betaRelease ?? lookup.release
      : lookup.release;
  const isBeta = release?.channel === 'beta';
  const selectedPlatform = platforms.find((item) => item.id === platform);

  useEffect(() => {
    const tabletUsingMacDesktopMode = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    const detected = tabletUsingMacDesktopMode ? null : detectDesktopPlatform(navigator.userAgent);
    setDetectedPlatform(detected);
    setPlatform(detected);
  }, []);

  useEffect(() => {
    if (!selectedPlatform) {
      setArchitecture(null);
      return;
    }
    if (selectedPlatform.architectures.length === 1) {
      setArchitecture(selectedPlatform.architectures[0] ?? null);
      return;
    }
    if (architecture && !selectedPlatform.architectures.includes(architecture)) setArchitecture(null);
  }, [architecture, selectedPlatform]);

  const availableAssets = useMemo(
    () => release?.assets.filter((asset) => asset.platform === platform && asset.arch === architecture) ?? [],
    [architecture, platform, release],
  );
  const releaseDate = release?.publishedAt
    ? new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(release.publishedAt))
    : null;
  const isTemporaryIssue = lookup.status === 'unavailable' || lookup.status === 'invalid';
  const releaseLabel = isBeta
    ? 'Early Access'
    : release
      ? 'Stable release'
      : isTemporaryIssue
        ? 'Temporary issue'
        : 'Coming soon';
  const showDownloadStatus = Boolean(
    downloadStatus && downloadStatusCopy[downloadStatus] &&
    !(downloadStatus === 'no-release' && release),
  );
  const needsArchitecture = Boolean(
    selectedPlatform && selectedPlatform.architectures.length > 1 && !architecture,
  );

  async function copyChecksum(checksum: string) {
    try {
      await navigator.clipboard.writeText(checksum);
      setCopiedHash(checksum);
      setCopyError(false);
    } catch {
      setCopyError(true);
      setCopiedHash(null);
    }
  }

  const macArch = platform === 'macos' && architecture
    ? release?.macOS.architectures.find((entry) => entry.arch === architecture)
    : undefined;

  return (
    <div className="rounded-[28px] bg-gradient-to-br from-[#8B78F1]/50 via-[#E4E7F0] to-[#C8BDFB]/50 p-px shadow-[0_30px_90px_rgba(91,64,212,0.14)]">
      <div className="overflow-hidden rounded-[27px] bg-white">
        {/* header */}
        <div className="relative overflow-hidden border-b border-[#E4E7F0] bg-[#F7F8FC] p-6 sm:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(139,120,241,0.22),transparent_70%)]" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C8BDFB] bg-white px-3 py-1 text-xs font-semibold text-[#5638C4]">
                  <span className="relative flex h-2 w-2">
                    {release && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 motion-reduce:animate-none" />}
                    <span className={`relative inline-flex h-2 w-2 rounded-full ${release ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  </span>
                  {releaseLabel}
                </span>
                {release && <span className="text-xs font-medium text-[#6B7694]">Version {release.version}{releaseDate ? ` · Published ${releaseDate}` : ''}</span>}
              </div>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#0B1330] sm:text-3xl">
                {release ? 'Download VEYRA for your computer' : isTemporaryIssue ? 'Download details are temporarily unavailable' : 'Get ready for VEYRA Desktop'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#596580]">
                {release
                  ? isBeta
                    ? 'This is an Early Access version. It is ready to use, and it may change before the full release.'
                    : 'Pick your computer, then pick a package. Your browser takes care of the download.'
                  : isTemporaryIssue
                    ? 'We could not check the latest files just now. Please try again in a little while; no download has started.'
                    : 'The desktop installer is not available yet. Choose a computer type to see what VEYRA is being prepared for.'}
              </p>
            </div>
            {lookup.betaRelease && lookup.release && (
              <button
                type="button"
                onClick={() => {
                  setPreviewSelected((selected) => !selected);
                  setArchitecture(null);
                }}
                className="inline-flex min-h-10 shrink-0 items-center gap-2 self-start rounded-lg border border-[#C8BDFB] bg-white px-3.5 text-xs font-semibold text-[#5638C4] transition-colors hover:bg-[#F5F2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
              >
                {previewSelected ? 'Back to the stable version' : `Try the preview · v${lookup.betaRelease.version}`}
                <ArrowRight aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${previewSelected ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
          {betaOnly && (
            <p className="relative mt-4 flex max-w-2xl gap-2 rounded-lg border border-[#C8BDFB] bg-[#F5F2FF] px-3 py-2.5 text-xs leading-5 text-[#4B3A9E]">
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              There is no stable version yet, so this Early Access version is the current download.
            </p>
          )}
        </div>

        <div className="p-6 sm:p-8">
          {showDownloadStatus && downloadStatus && downloadStatusCopy[downloadStatus] && (
            <div role="status" aria-live="polite" className="mb-6 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-semibold text-amber-950">{downloadStatusCopy[downloadStatus].title}</h3>
                <p className="mt-1 text-sm leading-6 text-amber-900">{downloadStatusCopy[downloadStatus].description}</p>
              </div>
              {(downloadStatus === 'service-unavailable' || downloadStatus === 'release-unverified') && (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-amber-300 bg-white px-4 text-sm font-semibold text-amber-950 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    Try again
                  </button>
                  <GitHubReleasesFallback href={releasesUrl} tone="amber" />
                </div>
              )}
            </div>
          )}

          {/* step 1 */}
          <fieldset>
            <legend className="flex items-center gap-2.5 text-sm font-semibold text-[#202B48]">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#6B4FE0] text-[11px] font-bold text-white">1</span>
              Choose your computer
            </legend>
            <LayoutGroup id="platform-picker">
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {platforms.map(({ id, label, detail }) => {
                  const isSelected = platform === id;
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      aria-pressed={isSelected}
                      whileHover={reduceMotion ? undefined : { y: -4, rotateX: 4 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      style={{ transformPerspective: 800 }}
                      onClick={() => {
                        setPlatform(id);
                        setArchitecture(null);
                        setStartedKey(null);
                      }}
                      className="group relative flex min-h-[88px] items-center gap-4 rounded-2xl border border-[#E4E7F0] bg-white px-4 py-3 text-left transition-colors hover:border-[#B9ACF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="platform-ring"
                          className="absolute inset-0 rounded-2xl border-2 border-[#6B4FE0] bg-[#F5F2FF]"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-colors ${isSelected ? 'bg-gradient-to-br from-[#8B78F1] to-[#5638C4] shadow-[0_10px_24px_rgba(107,79,224,0.4)]' : 'bg-[#F1F2F7] group-hover:bg-[#F0ECFF]'}`}>
                        <Image
                          src={platformMarks[id]}
                          alt=""
                          aria-hidden="true"
                          width={28}
                          height={28}
                          className={`h-6 w-6 object-contain ${isSelected ? 'brightness-0 invert' : 'brightness-0 opacity-60'}`}
                        />
                      </span>
                      <span className="relative min-w-0">
                        <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#0B1330]">
                          {label}
                          {detectedPlatform === id && <span className="rounded-full bg-[#E8E3FF] px-2 py-0.5 text-[10px] font-semibold text-[#5638C4]">Your computer</span>}
                        </span>
                        <span className="mt-1 block text-xs text-[#6B7694]">{detail}</span>
                      </span>
                      {isSelected && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="relative ml-auto grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#6B4FE0] text-white">
                          <Check aria-hidden="true" className="h-3.5 w-3.5" />
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </LayoutGroup>
          </fieldset>

          <AnimatePresence mode="wait">
            {selectedPlatform && (
              <motion.div
                key={selectedPlatform.id}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={reduceMotion ? { duration: 0 } : { duration: MOTION.duration.base, ease: MOTION.ease.out }}
                className="mt-9"
              >
                {/* step 2: processor (Mac only) */}
                {selectedPlatform.architectures.length > 1 && (
                  <div className="mb-9">
                    <h3 className="flex items-center gap-2.5 text-sm font-semibold text-[#202B48]">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-[#6B4FE0] text-[11px] font-bold text-white">2</span>
                      Which Mac do you have?
                    </h3>
                    <p className="mt-2 flex gap-2 text-xs leading-5 text-[#6B7694]">
                      <Cpu aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4FE0]" />
                      Not sure? Click the Apple menu, then About This Mac. If it says “Chip: Apple M…”, choose Apple silicon. If it says “Processor: Intel”, choose Intel.
                    </p>
                    <LayoutGroup id="arch-picker">
                      <div className="mt-4 grid gap-3 sm:grid-cols-2" role="group" aria-label="Choose your Mac type">
                        {selectedPlatform.architectures.map((item) => {
                          const on = architecture === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={on}
                              onClick={() => {
                                setArchitecture(item);
                                setStartedKey(null);
                              }}
                              className="relative min-h-12 rounded-xl border border-[#E4E7F0] bg-white px-4 py-3 text-left text-sm font-semibold text-[#202B48] transition-colors hover:border-[#B9ACF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                            >
                              {on && <motion.span layoutId="arch-ring" className="absolute inset-0 rounded-xl border-2 border-[#6B4FE0] bg-[#F5F2FF]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                              <span className="relative flex items-center justify-between gap-3">
                                {formatArchitecture(selectedPlatform.id, item)}
                                {on && <Check aria-hidden="true" className="h-4 w-4 text-[#5638C4]" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </LayoutGroup>
                  </div>
                )}

                <h3 className="flex items-center gap-2.5 text-sm font-semibold text-[#202B48]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#6B4FE0] text-[11px] font-bold text-white">{selectedPlatform.architectures.length > 1 ? 3 : 2}</span>
                  Pick a package
                </h3>

                {platform === 'linux' && (
                  <p className="mt-3 flex gap-2 text-xs leading-5 text-[#6B7694]">
                    <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4FE0]" />
                    Linux systems use different formats. Choose the one that matches yours. The AppImage works on most.
                  </p>
                )}

                <AnimatePresence>
                  {startedKey && (
                    <motion.div
                      key="started"
                      role="status"
                      aria-live="polite"
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                        <PartyPopper aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                        <div className="text-sm leading-6 text-emerald-950">
                          <p className="font-semibold">Your download should be starting.</p>
                          <p className="mt-0.5 text-emerald-900">
                            When it finishes, open the file and follow the{' '}
                            <a href="#installation" className="font-semibold underline underline-offset-2">install steps</a>.
                            Seeing a warning? It is{' '}
                            <a href="#safe" className="font-semibold underline underline-offset-2">expected, and here is why</a>.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-4 grid gap-3">
                  {selectedPlatform.packages.map(({ format, title, detail, extension }, index) => {
                    const asset = architecture
                      ? availableAssets.find((candidate) => candidate.format === format)
                      : undefined;
                    const recommended = recommendedFormats.includes(format);
                    return (
                      <motion.article
                        key={format}
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={reduceMotion ? { duration: 0 } : { duration: 0.35, delay: 0.05 * index, ease: MOTION.ease.out }}
                        className={`rounded-2xl border bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(91,64,212,0.1)] sm:p-5 ${recommended && asset ? 'border-[#C8BDFB]' : 'border-[#E4E7F0] hover:border-[#D2CCF7]'}`}
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-sm font-semibold text-[#0B1330]">{title}</h4>
                              <span className="rounded-md bg-[#F1F2F7] px-2 py-1 font-mono text-[10px] font-semibold text-[#596580]">{extension}</span>
                              {recommended && asset && <span className="rounded-full bg-[#E8E3FF] px-2 py-1 text-[10px] font-semibold text-[#5638C4]">Best for most people</span>}
                            </div>
                            <p className="mt-1 text-xs leading-5 text-[#6B7694]">{detail}</p>
                            {asset ? (
                              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#596580]">
                                <span className="break-all">{asset.name}</span>
                                <span className="font-semibold text-[#202B48]">{formatReleaseSize(asset.sizeBytes)}</span>
                                <details className="basis-full text-xs">
                                  <summary className="min-h-8 w-fit cursor-pointer rounded-md py-1 font-medium text-[#5638C4] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                                    Check this file
                                  </summary>
                                  <p className="mt-2 text-[#6B7694]">This is the file’s fingerprint. After downloading, compare it with the one on your computer. If they match, the file is exactly what we published.</p>
                                  <div className="mt-2 flex flex-wrap items-center gap-2 break-all">
                                    <span>SHA-256: {asset.sha256}</span>
                                    <button
                                      type="button"
                                      onClick={() => void copyChecksum(asset.sha256)}
                                      className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md px-1.5 font-medium text-[#5638C4] hover:bg-[#F5F2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
                                      aria-label={`Copy the file fingerprint for ${asset.name}`}
                                    >
                                      {copiedHash === asset.sha256 ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
                                      {copiedHash === asset.sha256 ? 'Copied' : 'Copy'}
                                    </button>
                                  </div>
                                  <p className="mt-2 text-[#6B7694]">
                                    To see yours, type{' '}
                                    <code className="rounded bg-[#F1F2F7] px-1 py-0.5 font-mono text-[11px]">certutil -hashfile &lt;file&gt; SHA256</code> on Windows,{' '}
                                    <code className="rounded bg-[#F1F2F7] px-1 py-0.5 font-mono text-[11px]">shasum -a 256 &lt;file&gt;</code> on Mac, or{' '}
                                    <code className="rounded bg-[#F1F2F7] px-1 py-0.5 font-mono text-[11px]">sha256sum &lt;file&gt;</code> on Linux.
                                  </p>
                                </details>
                              </div>
                            ) : release ? (
                              <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#77819A]">
                                <CircleAlert aria-hidden="true" className="h-3.5 w-3.5" />
                                {needsArchitecture ? 'Choose your Mac type above to see this package' : 'Not included in this release'}
                              </p>
                            ) : null}
                          </div>
                          {asset ? (
                            <a
                              href={`/download/${platform}?arch=${asset.arch}&format=${encodeURIComponent(asset.format)}&channel=${release?.channel ?? 'stable'}`}
                              onClick={() => setStartedKey(`${asset.platform}-${asset.arch}-${asset.format}`)}
                              className="group/btn relative inline-flex min-h-12 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-b from-[#7C63EC] to-[#5638C4] px-5 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(91,64,212,0.35)] transition-shadow hover:shadow-[0_14px_34px_rgba(91,64,212,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                            >
                              <span aria-hidden="true" className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/25 transition-transform duration-700 group-hover/btn:translate-x-[400%]" />
                              <span className="relative">Download {extension}</span>
                              <ArrowDownToLine aria-hidden="true" className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
                            </a>
                          ) : (
                            <span className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E7F0] bg-[#F7F8FC] px-3 text-xs font-semibold text-[#77819A]">
                              {release ? (needsArchitecture ? 'Choose your Mac type' : 'Not in this release') : isTemporaryIssue ? 'Unavailable' : 'Coming soon'}
                            </span>
                          )}
                        </div>
                      </motion.article>
                    );
                  })}
                </div>

                {release && platform === 'windows' && !release.windows.signed && (
                  <SecurityNote>
                    The first time you open it, Windows may show a blue “Windows protected your PC” screen. It appears because Windows does not recognise VEYRA as a known publisher yet. Confirm the file’s fingerprint matches before you continue.
                  </SecurityNote>
                )}
                {release && platform === 'macos' && architecture && !macArch?.notarized && (
                  <SecurityNote>
                    The first time you open it, your Mac may say it cannot verify VEYRA. That is because VEYRA is not notarized with Apple yet. Confirm the file’s fingerprint matches before you continue.
                  </SecurityNote>
                )}

                {copyError && <p role="status" className="mt-3 text-xs text-rose-700">We could not copy that. Please select the text and copy it by hand.</p>}
              </motion.div>
            )}
          </AnimatePresence>

          {!selectedPlatform && release && (
            <p className="mt-6 rounded-xl border border-dashed border-[#D8DCE8] bg-[#FBFAFF] px-4 py-5 text-center text-sm text-[#6B7694]">
              Choose your computer above and your download options will appear here.
            </p>
          )}

          {lookup.status !== 'available' && !release && (
            <div className="mt-7 flex flex-col gap-4 rounded-xl border border-[#E4E7F0] bg-[#F7F8FC] p-5 sm:flex-row sm:items-start">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-[#6B4FE0]">
                <CircleAlert aria-hidden="true" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#0B1330]">{getReleaseIssue(lookup.status, lookup.betaRelease).title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#596580]">{getReleaseIssue(lookup.status, lookup.betaRelease).description}</p>
              </div>
              {isTemporaryIssue && (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-[#D8DCE8] bg-white px-4 text-sm font-semibold text-[#202B48] transition-colors hover:bg-[#F1F2F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                  >
                    Try again
                  </button>
                  <GitHubReleasesFallback href={releasesUrl} />
                </div>
              )}
            </div>
          )}

          {release && (
            <p className="mt-6 flex items-start gap-2 border-t border-[#E4E7F0] pt-5 text-xs leading-5 text-[#6B7694]">
              <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              Every download listed here is checked against the latest published version before it appears.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
