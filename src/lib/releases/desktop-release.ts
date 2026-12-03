export type DesktopPlatform = 'windows' | 'macos' | 'linux';
export type DesktopArchitecture = 'x64' | 'arm64';
export type DesktopPackageFormat = 'nsis' | 'portable' | 'dmg' | 'zip' | 'appimage' | 'deb' | 'rpm';

export interface DesktopReleaseAsset {
  platform: DesktopPlatform;
  arch: DesktopArchitecture;
  format: DesktopPackageFormat;
  name: string;
  url: string;
  sizeBytes: number;
  sha256: string;
}

export interface DesktopReleaseManifest {
  schemaVersion: 1;
  product: 'VEYRA';
  version: string;
  channel: 'stable' | 'beta';
  tag: string;
  releaseUrl: string;
  releaseNotes: string;
  macOS: {
    signed: boolean;
    notarized: boolean;
    architectures: Array<{ arch: DesktopArchitecture; signed: boolean; notarized: boolean }>;
  };
  assets: DesktopReleaseAsset[];
}

const platforms = new Set<DesktopPlatform>(['windows', 'macos', 'linux']);
const architectures = new Set<DesktopArchitecture>(['x64', 'arm64']);
const formats = new Set<DesktopPackageFormat>(['nsis', 'portable', 'dmg', 'zip', 'appimage', 'deb', 'rpm']);

function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    return new URL(value).protocol === 'https:' && new URL(value).hostname === 'github.com';
  } catch {
    return false;
  }
}

export function parseDesktopReleaseManifest(value: unknown): DesktopReleaseManifest | null {
  if (!value || typeof value !== 'object') return null;
  const manifest = value as Partial<DesktopReleaseManifest>;
  if (
    manifest.schemaVersion !== 1 || manifest.product !== 'VEYRA' ||
    typeof manifest.version !== 'string' || !/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(manifest.version) ||
    (manifest.channel !== 'stable' && manifest.channel !== 'beta') ||
    typeof manifest.tag !== 'string' || !isHttpsUrl(manifest.releaseUrl) ||
    !isHttpsUrl(manifest.releaseNotes) || !Array.isArray(manifest.assets) ||
    !manifest.macOS || typeof manifest.macOS.signed !== 'boolean' ||
    typeof manifest.macOS.notarized !== 'boolean' || !Array.isArray(manifest.macOS.architectures)
  ) return null;

  const assetsValid = manifest.assets.every((asset) =>
    asset && platforms.has(asset.platform) && architectures.has(asset.arch) && formats.has(asset.format) &&
    typeof asset.name === 'string' && asset.name.length > 0 && isHttpsUrl(asset.url) &&
    Number.isSafeInteger(asset.sizeBytes) && asset.sizeBytes > 0 && /^[a-f\d]{64}$/i.test(asset.sha256),
  );
  const signingValid = manifest.macOS.architectures.every((entry) =>
    entry && architectures.has(entry.arch) && typeof entry.signed === 'boolean' && typeof entry.notarized === 'boolean',
  );
  return assetsValid && signingValid ? manifest as DesktopReleaseManifest : null;
}

export async function getLatestDesktopRelease(): Promise<DesktopReleaseManifest | null> {
  const [owner, repository] = (process.env.VEYRA_DESKTOP_REPOSITORY ?? 'Mathew-code01/Veyra').split('/');
  if (!owner || !repository || owner.includes('..') || repository.includes('..')) return null;
  try {
    const releaseResponse = await fetch(`https://api.github.com/repos/${owner}/${repository}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      next: { revalidate: 300 },
    });
    if (!releaseResponse.ok) return null;
    const release = await releaseResponse.json() as { assets?: Array<{ name?: string; browser_download_url?: string }> };
    const manifestAsset = release.assets?.find((asset) => asset.name === 'release-manifest.json');
    if (!manifestAsset?.browser_download_url || !isHttpsUrl(manifestAsset.browser_download_url)) return null;
    const manifestResponse = await fetch(manifestAsset.browser_download_url, { next: { revalidate: 300 } });
    if (!manifestResponse.ok) return null;
    return parseDesktopReleaseManifest(await manifestResponse.json());
  } catch {
    return null;
  }
}

export function detectDesktopPlatform(userAgent: string): DesktopPlatform | null {
  if (/windows/i.test(userAgent)) return 'windows';
  if (/macintosh|mac os/i.test(userAgent)) return 'macos';
  if (/linux|x11/i.test(userAgent)) return 'linux';
  return null;
}

export function formatReleaseSize(bytes: number): string {
  return new Intl.NumberFormat('en', { maximumFractionDigits: 1 }).format(bytes / (1024 * 1024)) + ' MB';
}
