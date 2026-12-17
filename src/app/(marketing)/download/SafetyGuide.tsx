'use client';

import Image from 'next/image';
import { Fingerprint, Plus, ShieldAlert, ShieldCheck } from 'lucide-react';
import type {
  DesktopPackageFormat,
  DesktopPlatform,
  DesktopReleaseManifest,
} from '@/lib/releases/desktop-release';
import { SpotlightCard } from './download-motion';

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

const packageInstructions: Record<DesktopPackageFormat, string> = {
  nsis: 'Open the installer and follow its setup prompts.',
  portable: 'Run the downloaded application directly; no installation is needed.',
  'portable-zip': 'Extract the archive to a trusted folder, then run VEYRA from that folder.',
  dmg: 'Open the disk image and move VEYRA to Applications.',
  zip: 'Extract the archive and move VEYRA to Applications.',
  appimage: 'Use your file manager or distribution instructions to allow the downloaded AppImage to run.',
  deb: 'Install the package with a Debian-based distribution package manager.',
  rpm: 'Install the package with an RPM-based distribution package manager.',
  'tar.gz': 'Extract the archive and follow the included instructions to run VEYRA.',
};

function getSignatureStatus(release: DesktopReleaseManifest | null) {
  if (!release) return 'No release signature details are available right now.';

  const windowsStatus = release.windows.signed ? 'signed' : 'unsigned';
  const macStatus = release.macOS.signed
    ? release.macOS.notarized
      ? 'signed and notarized'
      : 'signed but not notarized'
    : 'unsigned and not notarized';

  return `Release metadata reports Windows as ${windowsStatus} and macOS as ${macStatus}.`;
}

export function SafetyGuide({ release }: { release: DesktopReleaseManifest | null }) {
  const checks = [
    {
      icon: ShieldCheck,
      title: 'Use the published release',
      text: 'Download only from the release linked by this page. Avoid third-party mirrors and files sent to you by someone else.',
    },
    {
      icon: Fingerprint,
      title: 'Compare the SHA-256 value',
      text: 'The checksum helps detect a changed or incomplete file. A matching checksum does not prove who published it or that a file is free of malware.',
    },
    {
      icon: ShieldAlert,
      title: 'Do not dismiss security warnings',
      text: `${getSignatureStatus(release)} An operating-system warning is not proof that a file is safe. Do not disable security protections or run a file if its checksum differs or your device reports malware.`,
    },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {checks.map(({ icon: Icon, title, text }) => (
          <SpotlightCard key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-[#C6BDFB]">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-sm font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#C5CCDF]">{text}</p>
          </SpotlightCard>
        ))}
      </div>
      <p className="mt-5 text-xs leading-5 text-[#AEB7CE]">
        If you are unsure whether a warning is legitimate, stop and contact support rather than bypassing it.
      </p>
    </div>
  );
}

export function InstallGuide({ release }: { release: DesktopReleaseManifest | null }) {
  if (!release) {
    return (
      <p className="rounded-xl border border-[#E4E7F0] bg-white p-5 text-sm leading-6 text-[#596580]">
        Install steps will appear when a release and its files can be verified. No package is available to install right now.
      </p>
    );
  }

  const guides = (Object.keys(platformDetails) as DesktopPlatform[])
    .map((platform) => ({
      platform,
      ...platformDetails[platform],
      assets: release.assets.filter((asset) => asset.platform === platform),
    }))
    .filter((guide) => guide.assets.length > 0);

  if (guides.length === 0) {
    return (
      <p className="rounded-xl border border-[#E4E7F0] bg-white p-5 text-sm leading-6 text-[#596580]">
        This release does not include an installable package for a supported computer type.
      </p>
    );
  }

  return (
    <div className="divide-y divide-[#E4E7F0] overflow-hidden rounded-2xl border border-[#E4E7F0] bg-white">
      {guides.map((guide, index) => (
        <details key={guide.platform} open={index === 0} className="group">
          <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-4 px-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6B4FE0] [&::-webkit-details-marker]:hidden">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#F1F2F7]">
              <Image src={guide.icon} alt="" aria-hidden="true" width={24} height={24} className="h-5 w-5 object-contain" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-semibold text-[#0B1330]">{guide.label}</span>
              <span className="mt-0.5 block text-xs text-[#6B7694]">Packages in version {release.version}</span>
            </span>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#E4E7F0] text-[#596580] transition-transform duration-200 group-open:rotate-45">
              <Plus aria-hidden="true" className="h-4 w-4" />
            </span>
          </summary>
          <div className="px-5 pb-5">
            <ul className="space-y-3">
              {guide.assets.map((asset) => (
                <li key={asset.name} className="rounded-xl bg-[#F7F8FC] p-4">
                  <p className="text-sm font-semibold text-[#0B1330]">
                    {packageLabels[asset.format]} · {asset.arch}
                  </p>
                  <p className="mt-1 break-all font-mono text-xs text-[#6B7694]">{asset.name}</p>
                  <p className="mt-2 text-sm leading-6 text-[#596580]">{packageInstructions[asset.format]}</p>
                </li>
              ))}
            </ul>
          </div>
        </details>
      ))}
    </div>
  );
}
