'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  CircleAlert,
  Copy,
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
      { format: 'nsis', title: 'Windows installer', detail: 'A guided setup for your PC.', extension: '.exe' },
      { format: 'portable', title: 'Portable app', detail: 'A standalone app with no setup wizard.', extension: '.exe' },
      { format: 'portable-zip', title: 'Portable ZIP', detail: 'Unzip the app folder and run VEYRA without installing it.', extension: '.zip' },
    ],
  },
  {
    id: 'macos',
    label: 'macOS',
    detail: 'Choose the build for your Mac',
    architectures: ['arm64', 'x64'],
    packages: [
      { format: 'dmg', title: 'Disk image', detail: 'Open the image and move VEYRA to Applications.', extension: '.dmg' },
      { format: 'zip', title: 'ZIP file', detail: 'Unpack the app and move it to Applications.', extension: '.zip' },
    ],
  },
  {
    id: 'linux',
    label: 'Linux',
    detail: '64-bit · choose a package',
    architectures: ['x64'],
    packages: [
      { format: 'appimage', title: 'AppImage', detail: 'A portable application file.', extension: '.AppImage' },
      { format: 'deb', title: 'Debian / Ubuntu', detail: 'For Debian-based Linux distributions.', extension: '.deb' },
      { format: 'rpm', title: 'Fedora and compatible', detail: 'For RPM-based Linux distributions.', extension: '.rpm' },
      { format: 'tar.gz', title: 'Compressed archive', detail: 'Extract and update the app manually.', extension: '.tar.gz' },
    ],
  },
];

const platformMarks: Record<DesktopPlatform, string> = {
  windows: '/brand/platforms/windows.svg',
  macos: '/brand/platforms/apple.svg',
  linux: '/brand/platforms/linux.svg',
};

function formatArchitecture(platform: DesktopPlatform, architecture: DesktopArchitecture) {
  if (platform !== 'macos') return 'x64 · 64-bit';
  return architecture === 'arm64' ? 'Apple silicon · ARM64' : 'Intel · x64';
}

function getReleaseIssue(status: DesktopReleaseLookup['status'], betaRelease?: DesktopReleaseLookup['betaRelease']) {
  if (status === 'not-found') {
    if (betaRelease) {
      return {
        title: 'The desktop app is getting ready',
        description: `A preview build is available for people who want to try it. The recommended stable download is not available yet.`,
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
      description: 'We could not confirm the latest desktop files, so no download has started. Please try again later.',
    };
  }
  return {
    title: 'Downloads are taking a moment',
    description: 'We could not check for the latest desktop version just now. Please try again in a little while.',
  };
}

const downloadStatusCopy: Record<string, { title: string; description: string }> = {
  'no-release': {
    title: 'The desktop installer is not available yet',
    description: 'No file was downloaded. We will show the installer here when it is ready.',
  },
  'service-unavailable': {
    title: 'We could not check the download just now',
    description: 'No file was downloaded. Please try again; your browser will not start a second download automatically.',
  },
  'release-unverified': {
    title: 'We could not confirm this download',
    description: 'No file was downloaded. Please try again later or contact VEYRA support.',
  },
  'no-compatible-package': {
    title: 'That package is not available',
    description: 'No file was downloaded. Choose another available format or check back later.',
  },
  'select-architecture': {
    title: 'Choose your Mac processor',
    description: 'Mac downloads are listed separately for Intel and Apple silicon.',
  },
  'select-package': {
    title: 'Choose a Linux package',
    description: 'Linux distributions use different package formats. Select the one that matches your system.',
  },
  'invalid-selection': {
    title: 'Choose a supported download',
    description: 'That selection is not available. Pick an operating system and package from the options below.',
  },
};

export function DownloadOptions({
  lookup,
  downloadStatus,
}: {
  lookup: DesktopReleaseLookup;
  downloadStatus?: string;
}) {
  const hasStableRelease = Boolean(lookup.release);
  const betaOnly = !hasStableRelease && Boolean(lookup.betaRelease);
  const [platform, setPlatform] = useState<DesktopPlatform | null>(null);
  const [detectedPlatform, setDetectedPlatform] = useState<DesktopPlatform | null>(null);
  const [architecture, setArchitecture] = useState<DesktopArchitecture | null>(null);
  const [previewSelected, setPreviewSelected] = useState(betaOnly);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);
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
  const releaseLabel = isBeta
    ? 'Early Access · Beta'
    : release
      ? 'Stable release'
      : lookup.status === 'unavailable'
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

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#E4E7F0] bg-white shadow-[0_24px_70px_rgba(15,27,61,0.08)]">
      <div className="grid gap-8 border-b border-[#E4E7F0] bg-[#F7F8FC] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8BDFB] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5638C4]">
              <span className={`h-1.5 w-1.5 rounded-full ${release ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              {releaseLabel}
            </span>
            {release && <span className="text-xs font-medium text-[#6B7694]">v{release.version}{releaseDate ? ` · Published ${releaseDate}` : ''}</span>}
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#0B1330] sm:text-3xl">
            {release ? 'Download VEYRA for your computer' : 'Get ready for VEYRA Desktop'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#596580]">
            {release
              ? isBeta
                ? 'Download the Early Access preview for your computer. It is not the stable release and may change.'
                : 'Choose your system and the right package. Your browser will handle the download.'
              : 'The desktop installer is not available yet. Choose a system to see what VEYRA is being prepared for.'}
          </p>
          {betaOnly && (
            <p className="mt-3 max-w-2xl rounded-lg border border-[#C8BDFB] bg-[#F5F2FF] px-3 py-2 text-xs leading-5 text-[#4B3A9E]">
              No stable version is available yet. This Early Access preview is the current download and may change before the stable release.
            </p>
          )}
          {lookup.betaRelease && lookup.release && (
            <button
              type="button"
              onClick={() => {
                setPreviewSelected((selected) => !selected);
                setArchitecture(null);
              }}
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#C8BDFB] bg-white px-3 text-xs font-semibold text-[#5638C4] transition-colors hover:bg-[#F5F2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
            >
              {previewSelected ? 'Return to stable version' : `Try preview · v${lookup.betaRelease.version}`}
              <ArrowRight aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${previewSelected ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
        {release && (
          <span className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#D8DCE8] bg-white px-4 text-sm font-semibold text-[#202B48]">
            Version {release.version}
          </span>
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
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-amber-300 bg-white px-4 text-sm font-semibold text-amber-950 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
              >
                Check again
              </button>
            )}
          </div>
        )}
        <fieldset>
          <legend className="text-sm font-semibold text-[#202B48]">Select your operating system</legend>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {platforms.map(({ id, label, detail }) => {
              const isSelected = platform === id;
              const mark = platformMarks[id];
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setPlatform(id);
                    setArchitecture(null);
                  }}
                  className={`group flex min-h-[78px] items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'border-[#6B4FE0] bg-[#F5F2FF] shadow-[inset_0_0_0_1px_#6B4FE0]'
                      : 'border-[#E4E7F0] bg-white hover:border-[#B9ACF6] hover:bg-[#FBFAFF]'
                  }`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg transition-colors ${isSelected ? 'bg-[#6B4FE0] text-white' : 'bg-[#F1F2F7] text-[#596580] group-hover:bg-[#F0ECFF] group-hover:text-[#5638C4]'}`}>
                    <Image
                      src={mark}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                      className={`h-5 w-5 object-contain ${isSelected ? 'brightness-0 invert' : 'brightness-0 opacity-60'}`}
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#0B1330]">
                      {label}
                      {detectedPlatform === id && <span className="rounded-full bg-[#E8E3FF] px-2 py-0.5 text-[10px] font-semibold text-[#5638C4]">Detected</span>}
                    </span>
                    <span className="mt-1 block text-xs text-[#6B7694]">{detail}</span>
                  </span>
                  {isSelected && <Check aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-[#5638C4]" />}
                </button>
              );
            })}
          </div>
        </fieldset>

        <AnimatePresence mode="wait">
          {selectedPlatform && (
            <motion.div
              key={selectedPlatform.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: MOTION.duration.base, ease: MOTION.ease.out }
              }
              className="mt-7"
            >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[#202B48]">Architecture</h3>
                <p className="mt-1 text-xs text-[#6B7694]">Choose the build that matches your computer.</p>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Choose architecture">
                {selectedPlatform.architectures.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={architecture === item}
                    onClick={() => {
                      setArchitecture(item);
                    }}
                    className={`min-h-10 rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2 ${
                      architecture === item
                        ? 'border-[#6B4FE0] bg-[#F5F2FF] text-[#5638C4]'
                        : 'border-[#E4E7F0] bg-white text-[#596580] hover:border-[#B9ACF6] hover:text-[#5638C4]'
                    }`}
                  >
                    {formatArchitecture(selectedPlatform.id, item)}
                  </button>
                ))}
              </div>
            </div>

            {platform === 'linux' && (
              <p className="mt-4 flex gap-2 rounded-lg border border-[#E4E7F0] bg-[#F7F8FC] p-3 text-xs leading-5 text-[#596580]">
                <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4FE0]" />
                Linux packages are listed separately. Choose AppImage, DEB, RPM or the compressed archive; VEYRA will not guess a package manager for you.
              </p>
            )}

            {release && platform === 'windows' && !release.windows.signed && (
              <p className="mt-4 flex gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs leading-5 text-amber-950">
                <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                This Windows release is unsigned. Windows may show a security warning. Only continue if you trust the release source; do not disable Windows security protections.
              </p>
            )}
            {release && platform === 'macos' && architecture &&
              !release.macOS.architectures.find((entry) => entry.arch === architecture)?.notarized && (
              <p className="mt-4 flex gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs leading-5 text-amber-950">
                <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                This build is not notarized. macOS may show a security notice when you open it. Do not bypass a warning if you are unsure about the file.
              </p>
            )}

            <div className="mt-5 grid gap-3">
              {selectedPlatform.packages.map(({ format, title, detail, extension }) => {
                const asset = architecture
                  ? availableAssets.find((candidate) => candidate.format === format)
                  : undefined;
                return (
                  <article key={format} className="rounded-xl border border-[#E4E7F0] bg-white p-4 transition-colors hover:border-[#D2CCF7] sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-semibold text-[#0B1330]">{title}</h4>
                          <span className="rounded-md bg-[#F1F2F7] px-2 py-1 font-mono text-[10px] font-semibold text-[#596580]">{extension}</span>
                          {format === 'nsis' || format === 'dmg' || format === 'appimage'
                            ? <span className="rounded-full bg-[#E8E3FF] px-2 py-1 text-[10px] font-semibold text-[#5638C4]">Recommended</span>
                            : null}
                        </div>
                        <p className="mt-1 text-xs leading-5 text-[#6B7694]">{detail}</p>
                        {asset ? (
                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#596580]">
                            <span>{asset.name}</span>
                            <span>{formatReleaseSize(asset.sizeBytes)}</span>
                            <details className="basis-full text-xs">
                              <summary className="min-h-8 w-fit cursor-pointer rounded-md py-1 font-medium text-[#5638C4] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                                Advanced: verify this file
                              </summary>
                              <div className="mt-2 flex flex-wrap items-center gap-2 break-all">
                                <span>SHA-256: {asset.sha256}</span>
                                <button
                                  type="button"
                                  onClick={() => void copyChecksum(asset.sha256)}
                                  className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md px-1 font-medium text-[#5638C4] hover:bg-[#F5F2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
                                  aria-label={`Copy SHA-256 checksum for ${asset.name}`}
                                >
                                  {copiedHash === asset.sha256 ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
                                  {copiedHash === asset.sha256 ? 'Copied' : 'Copy'}
                                </button>
                              </div>
                              <p className="mt-1 text-[#6B7694]">A matching checksum helps detect file changes. It does not by itself prove who published the file.</p>
                              <p className="mt-2 text-[#6B7694]">
                                Check it with <code className="rounded bg-[#F1F2F7] px-1 py-0.5 font-mono text-[11px]">certutil -hashfile &lt;file&gt; SHA256</code> on Windows,{' '}
                                <code className="rounded bg-[#F1F2F7] px-1 py-0.5 font-mono text-[11px]">shasum -a 256 &lt;file&gt;</code> on macOS, or{' '}
                                <code className="rounded bg-[#F1F2F7] px-1 py-0.5 font-mono text-[11px]">sha256sum &lt;file&gt;</code> on Linux.
                              </p>
                            </details>
                          </div>
                        ) : release ? (
                          <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#77819A]">
                            <CircleAlert aria-hidden="true" className="h-3.5 w-3.5" />
                            {needsArchitecture ? 'Choose a processor above to see this package' : 'Not included in this release'}
                          </p>
                        ) : null}
                      </div>
                      {asset ? (
                        <a
                          href={`/download/${platform}?arch=${asset.arch}&format=${encodeURIComponent(asset.format)}&channel=${release?.channel ?? 'stable'}`}
                          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#6B4FE0] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                        >
                          Download {extension}
                          <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
                        </a>
                      ) : (
                        <span className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E7F0] bg-[#F7F8FC] px-3 text-xs font-semibold text-[#77819A]">
                          {release ? (needsArchitecture ? 'Choose processor' : 'Not in this release') : 'Coming soon'}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {copyError && <p role="status" className="mt-3 text-xs text-rose-700">Could not copy the checksum. Select and copy the hash from the published release manifest.</p>}
            </motion.div>
          )}
        </AnimatePresence>

        {lookup.status !== 'available' && !release && (
          <div className="mt-7 flex flex-col gap-4 rounded-xl border border-[#E4E7F0] bg-[#F7F8FC] p-5 sm:flex-row sm:items-start">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-[#6B4FE0]">
              <CircleAlert aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-[#0B1330]">{getReleaseIssue(lookup.status, lookup.betaRelease).title}</h3>
              <p className="mt-1 text-sm leading-6 text-[#596580]">{getReleaseIssue(lookup.status, lookup.betaRelease).description}</p>
            </div>
            {lookup.status === 'unavailable' && (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-[#D8DCE8] bg-white px-4 text-sm font-semibold text-[#202B48] transition-colors hover:bg-[#F1F2F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
              >
                Check again
              </button>
            )}
          </div>
        )}

        {release && (
          <p className="mt-5 flex items-start gap-2 border-t border-[#E4E7F0] pt-5 text-xs leading-5 text-[#6B7694]">
            <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            Each listed download has been checked against the current published version. Your browser handles the transfer and its normal cancel controls.
          </p>
        )}
      </div>
    </div>
  );
}
