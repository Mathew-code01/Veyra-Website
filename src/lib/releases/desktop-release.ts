export type DesktopPlatform = 'windows' | 'macos' | 'linux';
export type DesktopArchitecture = 'x64' | 'arm64';
export type DesktopPackageFormat = 'nsis' | 'portable' | 'portable-zip' | 'dmg' | 'zip' | 'appimage' | 'deb' | 'rpm' | 'tar.gz';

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
  publicationStatus: 'published';
  publishedAt: string | null;
  minimumSupportedVersion?: string;
  releaseUrl: string;
  releaseNotes: string;
  windows: { signed: boolean };
  macOS: {
    signed: boolean;
    notarized: boolean;
    architectures: Array<{ arch: DesktopArchitecture; signed: boolean; notarized: boolean }>;
  };
  assets: DesktopReleaseAsset[];
}

export type DesktopReleaseLookupStatus = 'available' | 'not-found' | 'unavailable' | 'invalid';

export interface DesktopReleaseLookup {
  status: DesktopReleaseLookupStatus;
  release: DesktopReleaseManifest | null;
  betaRelease?: DesktopReleaseManifest | null;
}

const platforms = new Set<DesktopPlatform>(['windows', 'macos', 'linux']);
const architectures = new Set<DesktopArchitecture>(['x64', 'arm64']);
const formats = new Set<DesktopPackageFormat>(['nsis', 'portable', 'portable-zip', 'dmg', 'zip', 'appimage', 'deb', 'rpm', 'tar.gz']);
const releaseVersionPattern = /^(\d+)\.(\d+)\.(\d+)(?:-beta\.(\d+))?$/;
const DEFAULT_REPOSITORY = 'Mathew-code01/Veyra';
const GITHUB_REQUEST_TIMEOUT_MS = 4_000;
const MAX_GITHUB_JSON_BYTES = 512_000;
const RETRY_DELAY_MS = 200;

interface GitHubRepository {
  owner: string;
  name: string;
}

async function readLimitedResponseBody(response: Response): Promise<string | null> {
  const reader = response.body?.getReader();
  if (!reader) return response.text();

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_GITHUB_JSON_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

function getGitHubRepository(): GitHubRepository | null {
  const configured = process.env.VEYRA_DESKTOP_REPOSITORY?.trim() || DEFAULT_REPOSITORY;
  const match = /^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/.exec(configured);
  if (!match?.[1] || !match[2] || match[1].includes('..') || match[2].includes('..')) {
    console.error('[desktop-release] VEYRA_DESKTOP_REPOSITORY must be an owner/repository pair.');
    return null;
  }
  return { owner: match[1], name: match[2] };
}

export function getDesktopReleasesUrl(): string {
  const repository = getGitHubRepository();
  return repository
    ? `https://github.com/${repository.owner}/${repository.name}/releases`
    : `https://github.com/${DEFAULT_REPOSITORY}/releases`;
}

async function fetchGitHubJson(
  url: string,
  retryTransient: boolean,
): Promise<{ status: 'ok'; value: unknown } | { status: 'not-found' | 'unavailable' | 'invalid' }> {
  const attempts = retryTransient ? 2 : 1;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  // Optional server-only token avoids the shared unauthenticated GitHub API
  // limit. Never send it to github.com release asset downloads.
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token && new URL(url).hostname === 'api.github.com') {
    headers.Authorization = `Bearer ${token}`;
  }

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(GITHUB_REQUEST_TIMEOUT_MS),
        next: { revalidate: 300 },
      });

      if (!response.ok) {
        if (retryTransient && attempt === 0 && response.status >= 500) {
          await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
          continue;
        }
        if (response.status === 403 || response.status === 429) {
          console.warn(`[desktop-release] GitHub request was rate-limited or forbidden (${response.status}).`);
        }
        return { status: response.status === 404 ? 'not-found' : 'unavailable' };
      }

      const contentLength = Number(response.headers.get('content-length'));
      if (Number.isFinite(contentLength) && contentLength > MAX_GITHUB_JSON_BYTES) {
        console.warn('[desktop-release] GitHub returned release metadata larger than the accepted limit.');
        return { status: 'invalid' };
      }

      const body = await readLimitedResponseBody(response);
      if (body === null) {
        console.warn('[desktop-release] GitHub returned release metadata larger than the accepted limit.');
        return { status: 'invalid' };
      }

      try {
        return { status: 'ok', value: JSON.parse(body) as unknown };
      } catch {
        console.warn('[desktop-release] GitHub returned invalid JSON release metadata.');
        return { status: 'invalid' };
      }
    } catch (error) {
      const timedOut = error instanceof Error && error.name === 'TimeoutError';
      // A timeout usually means the network path is blocked; retrying only doubles
      // the wait before the honest unavailable state is shown. Retry other errors.
      if (!timedOut && attempt + 1 < attempts) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
        continue;
      }
      const reason = timedOut ? 'timed out' : 'unavailable';
      console.warn(`[desktop-release] GitHub release metadata request ${reason}.`);
    }
  }

  return { status: 'unavailable' };
}

function isReleaseVersion(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const parts = releaseVersionPattern.exec(value);
  return parts !== null && parts.slice(1).filter((part) => part !== undefined).every((part) => Number.isSafeInteger(Number(part)));
}

function compareReleaseVersions(left: string, right: string): number {
  const leftParts = releaseVersionPattern.exec(left);
  const rightParts = releaseVersionPattern.exec(right);
  if (!leftParts || !rightParts) return 1;
  for (let index = 1; index <= 3; index += 1) {
    const difference = Number(leftParts[index]) - Number(rightParts[index]);
    if (difference !== 0) return Math.sign(difference);
  }
  if (leftParts[4] === rightParts[4]) return 0;
  if (leftParts[4] === undefined) return 1;
  if (rightParts[4] === undefined) return -1;
  return Math.sign(Number(leftParts[4]) - Number(rightParts[4]));
}

interface GitHubReleaseRecord {
  tag_name?: string;
  draft?: boolean;
  prerelease?: boolean;
  published_at?: string | null;
  assets?: Array<{ name?: string; browser_download_url?: string; size?: number; state?: string }>;
}

async function verifyReleaseRecord(
  release: GitHubReleaseRecord,
  repository: GitHubRepository,
  channel: 'stable' | 'beta',
): Promise<DesktopReleaseManifest | null> {
  if (
    release.draft !== false ||
    release.prerelease !== (channel === 'beta') ||
    typeof release.tag_name !== 'string'
  ) return null;

  const manifestAsset = release.assets?.find((asset) => asset.name === 'release-manifest.json');
  const manifestUrl = parseGitHubUrl(manifestAsset?.browser_download_url);
  if (!manifestAsset || manifestAsset.state !== 'uploaded' || typeof manifestAsset.size !== 'number' ||
    !Number.isSafeInteger(manifestAsset.size) ||
    manifestAsset.size <= 0 || !manifestUrl) return null;
  const manifestResponse = await fetchGitHubJson(manifestUrl.toString(), false);
  if (manifestResponse.status !== 'ok') return null;
  const manifest = parseDesktopReleaseManifest(manifestResponse.value);
  if (!manifest || manifest.tag !== release.tag_name || manifest.channel !== channel) return null;

  const releaseUrl = new URL(manifest.releaseUrl);
  if (releaseUrl.pathname !== `/${repository.owner}/${repository.name}/releases/tag/${encodeURIComponent(release.tag_name)}`) {
    return null;
  }
  const releasePath = releaseUrl.pathname.replace(/\/releases\/tag\/[^/]+$/, '');
  if (manifestUrl.pathname !== `${releasePath}/releases/download/${encodeURIComponent(manifest.tag)}/release-manifest.json`) {
    return null;
  }
  const publishedAssets = new Map<string, { url: string; size: number }>();
  for (const asset of release.assets ?? []) {
    if (asset.name && asset.browser_download_url && asset.state === 'uploaded' &&
      typeof asset.size === 'number' && Number.isSafeInteger(asset.size) && asset.size > 0) {
      publishedAssets.set(asset.name, { url: asset.browser_download_url, size: asset.size });
    }
  }
  if (!manifest.assets.every((asset) => {
    const publishedAsset = publishedAssets.get(asset.name);
    return publishedAsset?.url === asset.url && publishedAsset.size === asset.sizeBytes;
  })) return null;

  return {
    ...manifest,
    publishedAt: release.published_at && Number.isFinite(Date.parse(release.published_at)) ? release.published_at : null,
  };
}

type BetaReleaseLookup =
  | { status: 'ok'; release: DesktopReleaseManifest | null }
  | { status: 'unavailable' | 'invalid'; release: null };

async function getLatestBetaRelease(repository: GitHubRepository): Promise<BetaReleaseLookup> {
  const response = await fetchGitHubJson(
    `https://api.github.com/repos/${repository.owner}/${repository.name}/releases?per_page=10`,
    false,
  );
  if (response.status !== 'ok') {
    return { status: response.status === 'not-found' ? 'ok' : response.status, release: null };
  }
  if (!Array.isArray(response.value)) return { status: 'invalid', release: null };

  const candidates = response.value.filter((value): value is GitHubReleaseRecord => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const release = value as GitHubReleaseRecord;
    return release.draft === false &&
      release.prerelease === true &&
      typeof release.tag_name === 'string' &&
      /^v\d+\.\d+\.\d+-beta\.\d+$/.test(release.tag_name);
  });
  candidates.sort((left, right) => compareReleaseVersions(right.tag_name!.slice(1), left.tag_name!.slice(1)));
  const latestBeta = candidates[0];
  if (!latestBeta) return { status: 'ok', release: null };

  try {
    const release = await verifyReleaseRecord(latestBeta, repository, 'beta');
    return release ? { status: 'ok', release } : { status: 'invalid', release: null };
  } catch {
    console.warn('[desktop-release] Published beta release metadata did not match the expected repository and asset structure.');
    return { status: 'invalid', release: null };
  }
}

async function getBetaFallbackLookup(repository: GitHubRepository): Promise<DesktopReleaseLookup> {
  const beta = await getLatestBetaRelease(repository);
  if (beta.status !== 'ok') return { status: beta.status, release: null };
  return { status: 'not-found', release: null, betaRelease: beta.release };
}

function parseGitHubUrl(value: unknown): URL | null {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'github.com' && !url.port &&
      !url.username && !url.password && !url.search && !url.hash ? url : null;
  } catch {
    return null;
  }
}

export function parseDesktopReleaseManifest(value: unknown): DesktopReleaseManifest | null {
  if (!value || typeof value !== 'object') return null;
  const manifest = value as Partial<DesktopReleaseManifest>;
  const releaseUrl = parseGitHubUrl(manifest.releaseUrl);
  const releaseNotes = parseGitHubUrl(manifest.releaseNotes);
  const versionTag = typeof manifest.version === 'string' ? `v${manifest.version}` : '';
  if (
    manifest.schemaVersion !== 1 || manifest.product !== 'VEYRA' ||
    !isReleaseVersion(manifest.version) ||
    (manifest.channel !== 'stable' && manifest.channel !== 'beta') ||
    manifest.tag !== versionTag ||
    (manifest.minimumSupportedVersion !== undefined &&
      (!isReleaseVersion(manifest.minimumSupportedVersion) || compareReleaseVersions(manifest.minimumSupportedVersion, manifest.version) > 0)) ||
    manifest.publicationStatus !== 'published' ||
    !(manifest.publishedAt === null || (typeof manifest.publishedAt === 'string' && Number.isFinite(Date.parse(manifest.publishedAt)))) ||
    !releaseUrl || !releaseNotes || releaseUrl.pathname !== releaseNotes.pathname ||
    !releaseUrl.pathname.endsWith(`/releases/tag/${encodeURIComponent(versionTag)}`) ||
    !manifest.windows || typeof manifest.windows.signed !== 'boolean' || !Array.isArray(manifest.assets) || manifest.assets.length === 0 ||
    !manifest.macOS || typeof manifest.macOS.signed !== 'boolean' ||
    typeof manifest.macOS.notarized !== 'boolean' || !Array.isArray(manifest.macOS.architectures)
  ) return null;

  const assetsValid = manifest.assets.every((asset) =>
    asset && platforms.has(asset.platform) && architectures.has(asset.arch) && formats.has(asset.format) &&
    typeof asset.name === 'string' && asset.name.length > 0 && !asset.name.includes('/') && !asset.name.includes('\\') &&
    (asset.platform === 'macos'
      ? asset.format === 'dmg' || asset.format === 'zip'
      : asset.platform === 'windows'
        ? asset.arch === 'x64' && (asset.format === 'nsis' || asset.format === 'portable' || asset.format === 'portable-zip')
        : asset.arch === 'x64' && (asset.format === 'appimage' || asset.format === 'deb' || asset.format === 'rpm' || asset.format === 'tar.gz')) &&
    (() => {
      const assetUrl = parseGitHubUrl(asset.url);
      return assetUrl !== null &&
        assetUrl.pathname === `${releaseUrl.pathname.replace(/\/releases\/tag\/[^/]+$/, '')}/releases/download/${encodeURIComponent(versionTag)}/${encodeURIComponent(asset.name)}`;
    })() &&
    Number.isSafeInteger(asset.sizeBytes) && asset.sizeBytes > 0 && /^[a-f\d]{64}$/i.test(asset.sha256),
  );
  const signingValid = manifest.macOS.architectures.every((entry) =>
    entry && architectures.has(entry.arch) && typeof entry.signed === 'boolean' && typeof entry.notarized === 'boolean',
  );
  return assetsValid && signingValid ? manifest as DesktopReleaseManifest : null;
}

export async function getDesktopReleaseLookup(): Promise<DesktopReleaseLookup> {
  const repository = getGitHubRepository();
  if (!repository) return { status: 'invalid', release: null };

  const releaseResponse = await fetchGitHubJson(
    `https://api.github.com/repos/${repository.owner}/${repository.name}/releases/latest`,
    true,
  );
  if (releaseResponse.status === 'not-found') {
    return getBetaFallbackLookup(repository);
  }
  if (releaseResponse.status !== 'ok') return { status: releaseResponse.status, release: null };
  const release = releaseResponse.value as GitHubReleaseRecord | null;
  if (!release || typeof release !== 'object') return { status: 'invalid', release: null };
  try {
    if (typeof release.draft !== 'boolean' || typeof release.prerelease !== 'boolean' || typeof release.tag_name !== 'string') {
      return { status: 'invalid', release: null };
    }
    if (release.draft || release.prerelease) {
      return getBetaFallbackLookup(repository);
    }
    const manifest = await verifyReleaseRecord(release, repository, 'stable');
    if (!manifest) return { status: 'invalid', release: null };
    return {
      status: 'available',
      release: manifest,
    };
  } catch {
    console.warn('[desktop-release] Published release metadata did not match the expected repository and asset structure.');
    return { status: 'invalid', release: null };
  }
}

export async function getLatestDesktopRelease(): Promise<DesktopReleaseManifest | null> {
  return (await getDesktopReleaseLookup()).release;
}

export function detectDesktopPlatform(userAgent: string): DesktopPlatform | null {
  if (/ipad|iphone|ipod|android|cros/i.test(userAgent)) return null;
  if (/windows/i.test(userAgent)) return 'windows';
  if (/macintosh|mac os/i.test(userAgent)) return 'macos';
  if (/linux|x11/i.test(userAgent)) return 'linux';
  return null;
}

export function formatReleaseSize(bytes: number): string {
  return new Intl.NumberFormat('en', { maximumFractionDigits: 1 }).format(bytes / (1024 * 1024)) + ' MB';
}
