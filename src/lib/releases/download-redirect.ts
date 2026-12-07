import { getDesktopReleaseLookup, type DesktopPackageFormat, type DesktopPlatform } from './desktop-release';

const platforms = new Set<DesktopPlatform>(['windows', 'macos', 'linux']);
const architectures = new Set(['x64', 'arm64']);
const formats: Record<DesktopPlatform, Set<DesktopPackageFormat>> = {
  windows: new Set(['nsis', 'portable', 'portable-zip']),
  macos: new Set(['dmg', 'zip']),
  linux: new Set(['appimage', 'deb', 'rpm', 'tar.gz']),
};
const defaultFormats: Partial<Record<DesktopPlatform, DesktopPackageFormat>> = {
  windows: 'nsis',
  macos: 'dmg',
};

type DownloadProblem =
  | 'no-release'
  | 'service-unavailable'
  | 'release-unverified'
  | 'no-compatible-package'
  | 'select-architecture'
  | 'select-package'
  | 'invalid-selection';

function returnToDownload(platform: DesktopPlatform, problem: DownloadProblem): Response {
  const location = `/download?downloadStatus=${problem}&platform=${platform}`;
  return new Response(null, {
    status: 303,
    headers: {
      Location: location,
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
    },
  });
}

function returnToDownloadWithoutPlatform(problem: DownloadProblem): Response {
  return new Response(null, {
    status: 303,
    headers: {
      Location: `/download?downloadStatus=${problem}`,
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
    },
  });
}

export async function redirectToDesktopDownload(requestUrl: string, platformValue: string): Promise<Response> {
  if (!platforms.has(platformValue as DesktopPlatform)) {
    return returnToDownloadWithoutPlatform('invalid-selection');
  }

  const platform = platformValue as DesktopPlatform;
  const request = new URL(requestUrl);
  const channelValue = request.searchParams.get('channel');
  if (channelValue !== null && channelValue !== 'stable' && channelValue !== 'beta') {
    return returnToDownload(platform, 'invalid-selection');
  }

  const releaseLookup = await getDesktopReleaseLookup();
  const release = channelValue === 'beta'
    ? releaseLookup.betaRelease ?? null
    : releaseLookup.release;

  if (!release) {
    const problem: DownloadProblem = releaseLookup.status === 'not-found'
      ? 'no-release'
      : releaseLookup.status === 'unavailable'
        ? 'service-unavailable'
        : 'release-unverified';
    return returnToDownload(platform, problem);
  }

  const architectureValue = request.searchParams.get('arch') ?? (platform === 'macos' ? null : 'x64');
  if (!architectureValue) return returnToDownload(platform, 'select-architecture');
  if (!architectures.has(architectureValue)) return returnToDownload(platform, 'invalid-selection');

  const formatValue = request.searchParams.get('format') ?? defaultFormats[platform] ?? null;
  if (!formatValue) return returnToDownload(platform, 'select-package');
  if (!formats[platform].has(formatValue as DesktopPackageFormat)) {
    return returnToDownload(platform, 'invalid-selection');
  }

  const asset = release.assets.find((candidate) =>
    candidate.platform === platform &&
    candidate.arch === architectureValue &&
    candidate.format === formatValue,
  );
  if (!asset) return returnToDownload(platform, 'no-compatible-package');

  let releaseUrl: URL;
  let assetUrl: URL;
  try {
    releaseUrl = new URL(release.releaseUrl);
    assetUrl = new URL(asset.url);
  } catch {
    return returnToDownload(platform, 'release-unverified');
  }
  const releasePath = releaseUrl.pathname.replace(/\/releases\/tag\/[^/]+$/, '');
  if (
    releaseUrl.origin !== 'https://github.com' ||
    assetUrl.origin !== 'https://github.com' ||
    assetUrl.username ||
    assetUrl.password ||
    assetUrl.search ||
    assetUrl.hash ||
    assetUrl.pathname !== `${releasePath}/releases/download/${encodeURIComponent(release.tag)}/${encodeURIComponent(asset.name)}`
  ) {
    return returnToDownload(platform, 'release-unverified');
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: asset.url,
      'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=300',
      'Referrer-Policy': 'no-referrer',
    },
  });
}
