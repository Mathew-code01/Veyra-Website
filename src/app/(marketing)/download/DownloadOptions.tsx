'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, CircleAlert, FileCheck2 } from 'lucide-react';
import {
  detectDesktopPlatform,
  formatReleaseSize,
  type DesktopArchitecture,
  type DesktopPlatform,
  type DesktopReleaseManifest,
} from '@/lib/releases/desktop-release';

const platformLabels: Record<DesktopPlatform, string> = { windows: 'Windows', macos: 'macOS', linux: 'Linux' };
const formatLabels = { nsis: 'Recommended installer', portable: 'Portable executable', dmg: 'DMG installer', zip: 'ZIP archive', appimage: 'AppImage', deb: 'Debian package', rpm: 'RPM package' };

export function DownloadOptions({ release, releasesUrl }: { release: DesktopReleaseManifest | null; releasesUrl: string }) {
  const [platform, setPlatform] = useState<DesktopPlatform | null>(null);
  const [architecture, setArchitecture] = useState<DesktopArchitecture | null>(null);

  useEffect(() => setPlatform(detectDesktopPlatform(navigator.userAgent)), []);

  const assets = useMemo(() => release?.assets.filter((asset) => asset.platform === platform && asset.arch === architecture) ?? [], [release, platform, architecture]);
  const architectures = useMemo(() => release?.assets.filter((asset) => asset.platform === platform).map((asset) => asset.arch).filter((arch, index, list) => list.indexOf(arch) === index) ?? [], [release, platform]);

  useEffect(() => {
    const onlyArchitecture = architectures[0];
    if (architectures.length === 1 && onlyArchitecture) setArchitecture(onlyArchitecture);
    else if (architecture && !architectures.includes(architecture)) setArchitecture(null);
  }, [architecture, architectures]);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-veyra-indigo">Stable channel</p>
          <h2 className="mt-2 text-2xl font-bold text-veyra-navy">Choose your VEYRA download</h2>
          {release ? <p className="mt-2 text-sm text-muted-foreground">Version {release.version} · Free to download and install</p> : <p className="mt-2 text-sm text-muted-foreground">No stable installer is published yet. Download availability appears here as soon as a verified release manifest is available.</p>}
        </div>
        {release && <a href={release.releaseUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-veyra-indigo hover:underline">Release notes <ArrowUpRight className="h-4 w-4" /></a>}
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-veyra-navy">
          Operating system
          <select value={platform ?? ''} onChange={(event) => setPlatform((event.target.value || null) as DesktopPlatform | null)} className="h-11 rounded-lg border border-border bg-white px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <option value="">Choose a platform</option>
            {(['windows', 'macos', 'linux'] as const).map((item) => <option key={item} value={item}>{platformLabels[item]}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-veyra-navy">
          Architecture
          <select value={architecture ?? ''} onChange={(event) => setArchitecture((event.target.value || null) as DesktopArchitecture | null)} disabled={architectures.length < 2} className="h-11 rounded-lg border border-border bg-white px-3 text-sm font-medium disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {architectures.length > 1 && <option value="">Choose your architecture</option>}
            {(architectures.length ? architectures : ['x64', 'arm64'] as DesktopArchitecture[]).map((arch) => <option key={arch} value={arch}>{arch === 'arm64' ? 'Apple Silicon / ARM64' : 'Intel / x64'}</option>)}
          </select>
        </label>
      </div>

      {release && platform === 'macos' && <div className="mt-5 flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><CircleAlert className="mt-0.5 h-5 w-5 shrink-0" /><p>{release.macOS.notarized ? 'This release is signed and notarized.' : 'This release is not notarized.'} macOS may show a first-launch security notice. Signing status is taken from the build verification report.</p></div>}
      {release && platform === 'macos' && !architecture && <p className="mt-4 text-sm text-muted-foreground">Choose Intel or Apple Silicon to see the matching installer.</p>}

      <div className="mt-6 grid gap-3">
        {assets.map((asset) => <a key={asset.name} href={asset.url} className="flex flex-col gap-3 rounded-xl border border-border bg-white p-4 transition-colors hover:border-veyra-indigo/50 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex min-w-0 items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-veyra-indigo/10 text-veyra-indigo"><ArrowDownToLine className="h-5 w-5" /></span><span className="min-w-0"><strong className="block text-sm text-veyra-navy">{formatLabels[asset.format]}</strong><span className="mt-1 block break-all text-xs text-muted-foreground">{asset.name}</span></span></span>
          <span className="flex shrink-0 flex-wrap items-center gap-3 pl-[52px] text-xs text-muted-foreground sm:pl-0"><span>{formatReleaseSize(asset.sizeBytes)}</span><span title={asset.sha256} className="inline-flex items-center gap-1 font-semibold text-veyra-indigo"><FileCheck2 className="h-4 w-4" /> SHA-256 {asset.sha256.slice(0, 12)}…</span></span>
        </a>)}
      </div>

      {release && platform && architecture && assets.length === 0 && <div className="mt-5 flex gap-3 rounded-xl border border-border bg-secondary/50 p-4 text-sm text-muted-foreground"><CircleAlert className="h-5 w-5 shrink-0" /><p>No package is published for {platformLabels[platform]} {architecture}. Choose another supported architecture or check the release page.</p></div>}
      {!release && <a href={releasesUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-veyra-indigo hover:underline">Check GitHub Releases <ArrowUpRight className="h-4 w-4" /></a>}

      {release && <p className="mt-6 flex items-start gap-2 border-t border-border pt-5 text-xs leading-5 text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> Installer URLs, file sizes, platform labels and SHA-256 hashes come from the release manifest attached to the published VEYRA desktop release.</p>}
    </div>
  );
}
