'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Apple,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleAlert,
  Copy,
  Monitor,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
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
  Icon: LucideIcon;
  architectures: DesktopArchitecture[];
  packages: Array<{ format: DesktopPackageFormat; title: string; detail: string; extension: string }>;
}> = [
  {
    id: 'windows',
    label: 'Windows',
    detail: 'x64',
    Icon: Monitor,
    architectures: ['x64'],
    packages: [
      { format: 'nsis', title: 'Windows installer', detail: 'Guided installation with the NSIS updater path.', extension: '.exe' },
      { format: 'portable', title: 'Portable', detail: 'A standalone executable; replace it manually to update.', extension: '.exe' },
    ],
  },
  {
    id: 'macos',
    label: 'macOS',
    detail: 'Intel and Apple silicon',
    Icon: Apple,
    architectures: ['arm64', 'x64'],
    packages: [
      { format: 'dmg', title: 'Disk image', detail: 'A familiar drag-to-Applications installation package.', extension: '.dmg' },
      { format: 'zip', title: 'ZIP archive', detail: 'A compressed application archive; signed builds support in-app updates.', extension: '.zip' },
    ],
  },
  {
    id: 'linux',
    label: 'Linux',
    detail: 'x64 · choose your package',
    Icon: Terminal,
    architectures: ['x64'],
    packages: [
      { format: 'appimage', title: 'AppImage', detail: 'A portable application; this is the in-app updater target.', extension: '.AppImage' },
      { format: 'deb', title: 'Debian / Ubuntu', detail: 'Install and update with your distribution’s package tools.', extension: '.deb' },
      { format: 'rpm', title: 'Fedora / compatible', detail: 'Install and update with your distribution’s package tools.', extension: '.rpm' },
      { format: 'tar.gz', title: 'Compressed archive', detail: 'Extract the application and update it manually.', extension: '.tar.gz' },
    ],
  },
];

function formatArchitecture(architecture: DesktopArchitecture) {
  return architecture === 'arm64' ? 'Apple silicon · ARM64' : 'Intel · x64';
}

function getReleaseIssue(status: DesktopReleaseLookup['status'], betaRelease?: DesktopReleaseLookup['betaRelease']) {
  if (status === 'not-found') {
    if (betaRelease) {
      return {
        title: 'No stable desktop release yet',
        description: `A beta prerelease v${betaRelease.version} is available if you want to try it. Beta builds are separate from the stable channel.`,
      };
    }
    return {
      title: 'No stable desktop release yet',
      description: 'There is no published stable installer to download right now. We will list verified packages here when a stable release is available.',
    };
  }
  if (status === 'invalid') {
    return {
      title: 'Release details could not be verified',
      description: 'The latest release is missing a valid manifest or does not match its published assets. No installer links are shown until it can be verified.',
    };
  }
  return {
    title: 'Release service is temporarily unavailable',
    description: 'We could not reach or verify the GitHub release information. You can retry the release page, but this page will not guess installer URLs.',
  };
}

export function DownloadOptions({
  lookup,
  releasesUrl,
}: {
  lookup: DesktopReleaseLookup;
  releasesUrl: string;
}) {
  const [platform, setPlatform] = useState<DesktopPlatform | null>(null);
  const [detectedPlatform, setDetectedPlatform] = useState<DesktopPlatform | null>(null);
  const [architecture, setArchitecture] = useState<DesktopArchitecture | null>(null);
  const [previewSelected, setPreviewSelected] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState('');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);
  const release = previewSelected ? lookup.betaRelease ?? lookup.release : lookup.release;
  const isBeta = release?.channel === 'beta';
  const selectedPlatform = platforms.find((item) => item.id === platform);

  useEffect(() => {
    const detected = detectDesktopPlatform(navigator.userAgent);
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
              {isBeta ? 'Beta prerelease' : release ? 'Stable release' : 'Release preview'}
            </span>
            {release && <span className="text-xs font-medium text-[#6B7694]">v{release.version}{releaseDate ? ` · Published ${releaseDate}` : ''}</span>}
          </div>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-[#0B1330] sm:text-3xl">Choose your VEYRA download</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#596580]">
            {release
              ? isBeta
                ? 'Beta preview selected. Choose your system and package; every link below points to an asset verified against this prerelease.'
                : 'Select your system and package. Every download below links to the matching asset on the verified GitHub release.'
              : 'Choose a system to see the package formats VEYRA builds for. Downloads stay disabled until a real, verified release is published.'}
          </p>
          {lookup.betaRelease && (
            <button
              type="button"
              onClick={() => {
                setPreviewSelected((selected) => !selected);
                setArchitecture(null);
                setDownloadMessage('');
              }}
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#C8BDFB] bg-white px-3 text-xs font-semibold text-[#5638C4] transition-colors hover:bg-[#F5F2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
            >
              {previewSelected ? 'Return to stable' : `View beta preview · v${lookup.betaRelease.version}`}
              <ArrowRight aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${previewSelected ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
        <a
          href={release?.releaseUrl ?? releasesUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#D8DCE8] bg-white px-4 text-sm font-semibold text-[#202B48] transition-colors hover:border-[#6B4FE0] hover:text-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
        >
          {release ? 'Release notes' : 'GitHub Releases'}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>

      <div className="p-6 sm:p-8">
        <fieldset>
          <legend className="text-sm font-semibold text-[#202B48]">Select your operating system</legend>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {platforms.map(({ id, label, detail, Icon }) => {
              const isSelected = platform === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setPlatform(id);
                    setArchitecture(null);
                    setDownloadMessage('');
                  }}
                  className={`group flex min-h-[78px] items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'border-[#6B4FE0] bg-[#F5F2FF] shadow-[inset_0_0_0_1px_#6B4FE0]'
                      : 'border-[#E4E7F0] bg-white hover:border-[#B9ACF6] hover:bg-[#FBFAFF]'
                  }`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg transition-colors ${isSelected ? 'bg-[#6B4FE0] text-white' : 'bg-[#F1F2F7] text-[#596580] group-hover:bg-[#F0ECFF] group-hover:text-[#5638C4]'}`}>
                    <Icon aria-hidden={true} className="h-5 w-5" />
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

        {selectedPlatform && (
          <div className="mt-7">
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
                      setDownloadMessage('');
                    }}
                    className={`min-h-10 rounded-lg border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2 ${
                      architecture === item
                        ? 'border-[#6B4FE0] bg-[#F5F2FF] text-[#5638C4]'
                        : 'border-[#E4E7F0] bg-white text-[#596580] hover:border-[#B9ACF6] hover:text-[#5638C4]'
                    }`}
                  >
                    {formatArchitecture(item)}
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
            {release && platform === 'macos' && !release.macOS.notarized && (
              <p className="mt-4 flex gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs leading-5 text-amber-950">
                <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                This release is not notarized. macOS may show a Gatekeeper warning on first launch; this is not a claim that the package is signed or notarized.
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
                            <button
                              type="button"
                              onClick={() => void copyChecksum(asset.sha256)}
                              className="inline-flex min-h-8 items-center gap-1.5 rounded-md px-1 font-medium text-[#5638C4] hover:bg-[#F5F2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]"
                              aria-label={`Copy SHA-256 checksum for ${asset.name}`}
                            >
                              {copiedHash === asset.sha256 ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
                              {copiedHash === asset.sha256 ? 'Checksum copied' : `SHA-256 ${asset.sha256.slice(0, 12)}…`}
                            </button>
                          </div>
                        ) : (
                          <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#77819A]">
                            <CircleAlert aria-hidden="true" className="h-3.5 w-3.5" />
                            {release ? 'Not included in this release' : 'Not published yet'}
                          </p>
                        )}
                      </div>
                      {asset ? (
                        <a
                          href={asset.url}
                          onClick={() => setDownloadMessage(`Your browser is opening ${asset.name}. Check its download manager for progress or to cancel.`)}
                          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#6B4FE0] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#5638C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0] focus-visible:ring-offset-2"
                        >
                          Download {extension}
                          <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
                        </a>
                      ) : (
                        <span className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E7F0] bg-[#F7F8FC] px-3 text-xs font-semibold text-[#77819A]">
                          Unavailable
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {copyError && <p role="status" className="mt-3 text-xs text-rose-700">Could not copy the checksum. Select and copy the hash from the published release manifest.</p>}
            {downloadMessage && <p role="status" className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-xs leading-5 text-emerald-900">{downloadMessage}</p>}
          </div>
        )}

        {lookup.status !== 'available' && !release && (
          <div className="mt-7 flex flex-col gap-4 rounded-xl border border-[#E4E7F0] bg-[#F7F8FC] p-5 sm:flex-row sm:items-start">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-[#6B4FE0]">
              <CircleAlert aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-[#0B1330]">{getReleaseIssue(lookup.status, lookup.betaRelease).title}</h3>
              <p className="mt-1 text-sm leading-6 text-[#596580]">{getReleaseIssue(lookup.status, lookup.betaRelease).description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <a href={releasesUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-[#5638C4] underline underline-offset-4 hover:text-[#3F2B9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B4FE0]">
                  Open GitHub Releases <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}

        {release && (
          <p className="mt-5 flex items-start gap-2 border-t border-[#E4E7F0] pt-5 text-xs leading-5 text-[#6B7694]">
            <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            Asset links, sizes and SHA-256 values are validated against the published GitHub release. A checksum detects accidental changes; it does not independently prove who published a file.
          </p>
        )}
      </div>
    </div>
  );
}
