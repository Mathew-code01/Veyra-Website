import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { createElement } from 'react';
import {
  detectDesktopPlatform,
  getDesktopReleaseLookup,
  getDesktopReleasesUrl,
  getLatestDesktopRelease,
  parseDesktopReleaseManifest,
} from '../src/lib/releases/desktop-release';
import { DownloadOptions } from '../src/app/(marketing)/download/DownloadOptions';

const manifest = {
  schemaVersion: 1,
  product: 'VEYRA',
  version: '0.5.7',
  channel: 'stable',
  tag: 'v0.5.7',
  publicationStatus: 'published',
  publishedAt: null,
  releaseUrl: 'https://github.com/Mathew-code01/Veyra/releases/tag/v0.5.7',
  releaseNotes: 'https://github.com/Mathew-code01/Veyra/releases/tag/v0.5.7',
  windows: { signed: false },
  macOS: { signed: false, notarized: false, architectures: [{ arch: 'arm64', signed: false, notarized: false }] },
  assets: [
    { platform: 'windows', arch: 'x64', format: 'nsis', name: 'Veyra-Setup-0.5.7.exe', url: 'https://github.com/Mathew-code01/Veyra/releases/download/v0.5.7/Veyra-Setup-0.5.7.exe', sizeBytes: 1_234_000, sha256: 'a'.repeat(64) },
    { platform: 'windows', arch: 'x64', format: 'portable-zip', name: 'Veyra-Windows-Portable-0.5.7-x64.zip', url: 'https://github.com/Mathew-code01/Veyra/releases/download/v0.5.7/Veyra-Windows-Portable-0.5.7-x64.zip', sizeBytes: 1_500_000, sha256: 'b'.repeat(64) },
  ],
};

function jsonResponse(value: unknown, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function stableRelease() {
  const installer = manifest.assets[0];
  if (!installer) throw new Error('Expected the manifest fixture to contain an installer');
  return {
    tag_name: 'v0.5.7',
    draft: false,
    prerelease: false,
    published_at: '2026-12-05T12:00:00Z',
    assets: [
      { name: 'release-manifest.json', browser_download_url: 'https://github.com/Mathew-code01/Veyra/releases/download/v0.5.7/release-manifest.json', size: 2_000, state: 'uploaded' },
      ...manifest.assets.map((asset) => ({
        name: asset.name,
        browser_download_url: asset.url,
        size: asset.sizeBytes,
        state: 'uploaded',
      })),
    ],
  };
}

function betaReleaseFixture() {
  const version = '0.5.8-beta.1';
  const tag = `v${version}`;
  const name = `Veyra-Setup-${version}.exe`;
  const url = `https://github.com/Mathew-code01/Veyra/releases/download/${tag}/${name}`;
  return {
    manifest: {
      ...manifest,
      version,
      channel: 'beta',
      tag,
      releaseUrl: `https://github.com/Mathew-code01/Veyra/releases/tag/${tag}`,
      releaseNotes: `https://github.com/Mathew-code01/Veyra/releases/tag/${tag}`,
      assets: [{ ...manifest.assets[0], name, url }],
    },
    release: {
      tag_name: tag,
      draft: false,
      prerelease: true,
      published_at: '2026-12-06T12:00:00Z',
      assets: [
        { name: 'release-manifest.json', browser_download_url: `https://github.com/Mathew-code01/Veyra/releases/download/${tag}/release-manifest.json`, size: 2_000, state: 'uploaded' },
        { name, browser_download_url: url, size: manifest.assets[0]?.sizeBytes, state: 'uploaded' },
      ],
    },
  };
}

beforeEach(() => {
  // Rendering must not depend on the host OS: DownloadOptions auto-selects a
  // platform from navigator.userAgent, which differs between Windows, macOS
  // and Linux CI runners and changes the tab transition timing under test.
  Object.defineProperty(window.navigator, 'userAgent', {
    value: 'VeyraTest/1.0',
    configurable: true,
  });
  Object.defineProperty(window.navigator, 'platform', {
    value: 'VeyraTest',
    configurable: true,
  });
  Object.defineProperty(window.navigator, 'maxTouchPoints', {
    value: 0,
    configurable: true,
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('desktop release manifest', () => {
  it('shows package formats as unavailable without creating broken installer links', async () => {
    render(createElement(DownloadOptions, {
      lookup: { status: 'not-found', release: null },
    }));

    fireEvent.click(screen.getByRole('button', { name: /Linux/ }));

    expect(await screen.findByText('VEYRA Desktop is not available yet')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(4);
    expect(document.querySelector('a[href*="/releases/download/"]')).toBeNull();
    expect(document.querySelector('a[href^="https://github.com/"]')).toBeNull();
  });

  it('shows a service-unavailable message, a retry action and a GitHub Releases fallback', () => {
    render(createElement(DownloadOptions, {
      lookup: { status: 'unavailable', release: null },
    }));

    expect(screen.getByText('Downloads are taking a moment')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    const fallback = screen.getByRole('link', { name: /View releases on GitHub/ });
    expect(fallback).toHaveAttribute('href', 'https://github.com/Mathew-code01/Veyra/releases');
    expect(fallback).toHaveAttribute('target', '_blank');
    expect(fallback).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('never claims a download is coming soon when release verification is temporarily unavailable', async () => {
    render(createElement(DownloadOptions, {
      lookup: { status: 'invalid', release: null },
    }));

    expect(screen.getByText('Download details are temporarily unavailable')).toBeInTheDocument();
    expect(screen.getByText('Temporary issue')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View releases on GitHub/ })).toBeInTheDocument();
    expect(screen.queryByText('Coming soon')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Windows/ }));
    expect(await screen.findAllByText('Unavailable')).toHaveLength(3);
    expect(screen.queryByText('Coming soon')).not.toBeInTheDocument();
  });

  it('offers the GitHub Releases fallback when a selected download fails verification', () => {
    render(createElement(DownloadOptions, {
      lookup: { status: 'available', release: parseDesktopReleaseManifest(manifest) },
      downloadStatus: 'release-unverified',
    }));

    const fallback = screen.getAllByRole('link', { name: /View releases on GitHub/ });
    expect(fallback).toHaveLength(1);
    expect(fallback[0]).toHaveAttribute('href', 'https://github.com/Mathew-code01/Veyra/releases');
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('uses a caller-provided validated releases URL for the fallback', () => {
    render(createElement(DownloadOptions, {
      lookup: { status: 'unavailable', release: null },
      releasesUrl: 'https://github.com/example/veyra-releases/releases',
    }));

    expect(screen.getByRole('link', { name: /View releases on GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/example/veyra-releases/releases',
    );
  });

  it('reports temporary unavailability instead of no release when the beta lookup fails', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/releases/latest')) return jsonResponse({}, 404);
      if (url.includes('/releases?per_page=10')) return jsonResponse({}, 503);
      return jsonResponse({}, 404);
    });

    const lookup = await getDesktopReleaseLookup();

    expect(lookup.status).toBe('unavailable');
    expect(lookup.release).toBeNull();
    expect(lookup.betaRelease).toBeUndefined();
  });

  it('reports invalid metadata instead of no release when the beta manifest cannot be verified', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const beta = betaReleaseFixture();
    vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/releases/latest')) return jsonResponse({}, 404);
      if (url.includes('/releases?per_page=10')) return jsonResponse([beta.release]);
      return jsonResponse({ ...beta.manifest, assets: [] });
    });

    const lookup = await getDesktopReleaseLookup();

    expect(lookup.status).toBe('invalid');
    expect(lookup.release).toBeNull();
    expect(lookup.betaRelease).toBeUndefined();
  });

  it('sends an optional server token only to the GitHub API host', async () => {
    const originalToken = process.env.GITHUB_TOKEN;
    process.env.GITHUB_TOKEN = 'server-test-token';
    const release = stableRelease();
    const seen: Array<{ host: string; authorization: string | null }> = [];
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      seen.push({ host: url.hostname, authorization: new Headers(init?.headers).get('authorization') });
      return jsonResponse(String(input).includes('/releases/latest') ? release : manifest);
    });

    try {
      const result = await getDesktopReleaseLookup();
      expect(result.status).toBe('available');
      expect(seen.filter((entry) => entry.host === 'api.github.com').every((entry) => entry.authorization === 'Bearer server-test-token')).toBe(true);
      expect(seen.filter((entry) => entry.host === 'github.com').every((entry) => entry.authorization === null)).toBe(true);
    } finally {
      if (originalToken === undefined) delete process.env.GITHUB_TOKEN;
      else process.env.GITHUB_TOKEN = originalToken;
    }
  });

  it('offers the validated beta download by default when no stable release exists', async () => {
    const beta = betaReleaseFixture();
    vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/releases/latest')) return jsonResponse({}, 404);
      if (url.includes('/releases?per_page=10')) return jsonResponse([beta.release]);
      return jsonResponse(beta.manifest);
    });

    const lookup = await getDesktopReleaseLookup();
    expect(lookup.status).toBe('not-found');
    expect(lookup.release).toBeNull();
    expect(lookup.betaRelease?.version).toBe('0.5.8-beta.1');

    render(createElement(DownloadOptions, {
      lookup,
    }));
    expect(screen.getByText('Early Access')).toBeInTheDocument();
    expect(screen.getByText(/no stable version/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Try the preview/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Windows/ }));
    expect(await screen.findByRole('link', { name: /Download \.exe/ })).toHaveAttribute(
      'href',
      '/download/windows?arch=x64&format=nsis&channel=beta',
    );
    expect(screen.queryByText('Coming soon')).not.toBeInTheDocument();
  });

  it('keeps stable as the default when both channels are available', () => {
    const beta = betaReleaseFixture();
    const stableRelease = parseDesktopReleaseManifest(manifest);
    const betaManifest = parseDesktopReleaseManifest(beta.manifest);
    if (!stableRelease || !betaManifest) throw new Error('Expected the fixtures to be valid');

    render(createElement(DownloadOptions, {
      lookup: { status: 'available', release: stableRelease, betaRelease: betaManifest },
    }));

    expect(screen.getByText('Stable release')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Try the preview/ }));
    expect(screen.getByText('Early Access')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Back to the stable version/ })).toBeInTheDocument();
  });

  it('asks for a Mac processor instead of claiming packages are missing', async () => {
    const macRelease = parseDesktopReleaseManifest({
      ...manifest,
      macOS: {
        signed: false,
        notarized: false,
        architectures: [
          { arch: 'arm64', signed: false, notarized: false },
          { arch: 'x64', signed: false, notarized: false },
        ],
      },
      assets: [
        { platform: 'macos', arch: 'arm64', format: 'dmg', name: 'Veyra-0.5.7-arm64.dmg', url: 'https://github.com/Mathew-code01/Veyra/releases/download/v0.5.7/Veyra-0.5.7-arm64.dmg', sizeBytes: 2_200_000, sha256: 'c'.repeat(64) },
        { platform: 'macos', arch: 'arm64', format: 'zip', name: 'Veyra-0.5.7-arm64.zip', url: 'https://github.com/Mathew-code01/Veyra/releases/download/v0.5.7/Veyra-0.5.7-arm64.zip', sizeBytes: 2_300_000, sha256: 'd'.repeat(64) },
      ],
    });
    if (!macRelease) throw new Error('Expected the Mac fixture to be valid');

    render(createElement(DownloadOptions, {
      lookup: { status: 'available', release: macRelease },
    }));
    fireEvent.click(screen.getByRole('button', { name: /^Mac/ }));

    expect(screen.getAllByText('Choose your Mac type above to see this package')).toHaveLength(2);
    expect(screen.getAllByText('Choose your Mac type')).toHaveLength(2);
    expect(screen.queryByText('Not included in this release')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Apple silicon/ }));
    expect(await screen.findByRole('link', { name: 'Download .dmg' })).toHaveAttribute(
      'href',
      '/download/macos?arch=arm64&format=dmg&channel=stable',
    );
  });

  it('links an available package directly to its verified release asset', async () => {
    const release = parseDesktopReleaseManifest(manifest);
    if (!release) throw new Error('Expected the manifest fixture to be valid');
    render(createElement(DownloadOptions, {
      lookup: { status: 'available', release },
    }));

    fireEvent.click(screen.getByRole('button', { name: /Windows/ }));

    const downloadLink = await screen.findByRole('link', { name: /Download \.exe/ });
    expect(downloadLink).toHaveAttribute('href', '/download/windows?arch=x64&format=nsis&channel=stable');
    expect(screen.getByRole('link', { name: 'Download .zip' })).toHaveAttribute(
      'href',
      '/download/windows?arch=x64&format=portable-zip&channel=stable',
    );
    downloadLink.addEventListener('click', (event) => event.preventDefault(), { once: true });
    fireEvent.click(downloadLink);
    expect(screen.queryByText(/Download requested/)).not.toBeInTheDocument();

    const installerCard = screen.getByText('Windows installer').closest('article');
    const portableZipCard = screen.getByText('Portable ZIP').closest('article');
    if (!installerCard || !portableZipCard) throw new Error('Expected Windows installer and portable ZIP cards');

    fireEvent.click(within(installerCard).getByText('Check this file'));
    expect(screen.getByText(`SHA-256: ${'a'.repeat(64)}`)).toBeInTheDocument();
    expect(screen.getByText('1.2 MB')).toBeInTheDocument();
    fireEvent.click(within(portableZipCard).getByText('Check this file'));
    expect(screen.getByText(`SHA-256: ${'b'.repeat(64)}`)).toBeInTheDocument();
  });

  it('exposes every published Linux format, including the configured tar archive', async () => {
    const formats = [
      ['appimage', 'Veyra-0.5.7-x64.AppImage'],
      ['deb', 'Veyra-0.5.7-x64.deb'],
      ['rpm', 'Veyra-0.5.7-x64.rpm'],
      ['tar.gz', 'Veyra-0.5.7-x64.tar.gz'],
    ] as const;
    const release = parseDesktopReleaseManifest({
      ...manifest,
      assets: [
        ...manifest.assets,
        ...formats.map(([format, name], index) => ({
          platform: 'linux',
          arch: 'x64',
          format,
          name,
          url: `https://github.com/Mathew-code01/Veyra/releases/download/v0.5.7/${name}`,
          sizeBytes: 2_000_000 + index,
          sha256: String(index + 1).repeat(64),
        })),
      ],
    });
    if (!release) throw new Error('Expected Linux package fixtures to be valid');

    render(createElement(DownloadOptions, {
      lookup: { status: 'available', release },
    }));
    fireEvent.click(screen.getByRole('button', { name: /Linux/ }));

    for (const [format, name] of formats) {
      const extension = format === 'appimage' ? '.AppImage' : format === 'tar.gz' ? '.tar.gz' : `.${format}`;
      expect(await screen.findByRole('link', { name: `Download ${extension}` })).toHaveAttribute(
        'href',
        `/download/linux?arch=x64&format=${encodeURIComponent(format)}&channel=stable`,
      );
    }
  });

  it('accepts a valid published artifact manifest and rejects incomplete or unsafe entries', () => {
    expect(parseDesktopReleaseManifest(manifest)?.assets[0]?.format).toBe('nsis');
    expect(parseDesktopReleaseManifest({ ...manifest, assets: [] })).toBeNull();
    expect(parseDesktopReleaseManifest({ ...manifest, assets: [{ ...manifest.assets[0], sha256: 'invalid' }] })).toBeNull();
    expect(parseDesktopReleaseManifest({ ...manifest, assets: [{ ...manifest.assets[0], url: 'http://github.com/file' }] })).toBeNull();
    expect(parseDesktopReleaseManifest({ ...manifest, assets: [{ ...manifest.assets[0], format: 'msi' }] })).toBeNull();
    expect(parseDesktopReleaseManifest({
      ...manifest,
      assets: [{ ...manifest.assets[1], platform: 'macos' }],
    })).toBeNull();
    expect(parseDesktopReleaseManifest({ ...manifest, tag: 'v0.5.8' })).toBeNull();
    expect(parseDesktopReleaseManifest({ ...manifest, publicationStatus: 'draft' })).toBeNull();
    expect(parseDesktopReleaseManifest({
      ...manifest,
      assets: [{
        ...manifest.assets[0],
        platform: 'linux',
        format: 'tar.gz',
        name: 'Veyra-0.5.7-x64.tar.gz',
        url: 'https://github.com/Mathew-code01/Veyra/releases/download/v0.5.7/Veyra-0.5.7-x64.tar.gz',
      }],
    })?.assets[0]?.format).toBe('tar.gz');
  });

  it('detects supported visitor operating systems without guessing unknown devices', () => {
    expect(detectDesktopPlatform('Mozilla Windows NT 10.0')).toBe('windows');
    expect(detectDesktopPlatform('Mozilla Macintosh Mac OS X')).toBe('macos');
    expect(detectDesktopPlatform('X11 Linux x86_64')).toBe('linux');
    expect(detectDesktopPlatform('Unknown platform')).toBeNull();
  });

  it('uses only a published stable GitHub release with matching manifest asset URLs', async () => {
    const originalFetch = globalThis.fetch;
    const release = stableRelease();
    const installer = manifest.assets[0];
    if (!installer) throw new Error('Expected the manifest fixture to contain an installer');
    vi.stubGlobal('fetch', async (input: RequestInfo | URL) =>
      jsonResponse(String(input).includes('/releases/latest') ? release : manifest));

    try {
      const result = await getDesktopReleaseLookup();
      expect(result.status).toBe('available');
      expect(result.release?.version).toBe('0.5.7');
      expect(result.release?.publishedAt).toBe(release.published_at);

      vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes('/releases/latest')) return jsonResponse({ ...release, prerelease: true });
        if (url.includes('/releases?per_page=10')) return jsonResponse([]);
        return jsonResponse(manifest);
      });
      expect((await getDesktopReleaseLookup()).status).toBe('not-found');

      vi.stubGlobal('fetch', async (input: RequestInfo | URL) =>
        jsonResponse(String(input).includes('/releases/latest')
          ? release
          : { ...manifest, assets: [{ ...installer, url: 'https://downloads.example.invalid/installer.exe' }] }));
      expect((await getDesktopReleaseLookup()).status).toBe('invalid');

      vi.stubGlobal('fetch', async (input: RequestInfo | URL) =>
        jsonResponse(String(input).includes('/releases/latest')
          ? {
              ...release,
              assets: release.assets.map((asset) =>
                asset.name === installer.name
                  ? { ...asset, size: installer.sizeBytes + 1 }
                  : asset,
              ),
            }
          : manifest));
      expect((await getDesktopReleaseLookup()).status).toBe('invalid');

      vi.stubGlobal('fetch', async (input: RequestInfo | URL) =>
        jsonResponse(String(input).includes('/releases/latest')
          ? {
              ...release,
              assets: release.assets.map((asset) =>
                asset.name === installer.name
                  ? { ...asset, browser_download_url: 'https://github.com/another-owner/another-repo/releases/download/v0.5.7/Veyra-Setup-0.5.7.exe' }
                  : asset,
              ),
            }
          : manifest));
      expect((await getDesktopReleaseLookup()).status).toBe('invalid');

      vi.stubGlobal('fetch', async () => jsonResponse({}, 404));
      expect((await getDesktopReleaseLookup()).status).toBe('not-found');
      expect(await getLatestDesktopRelease()).toBeNull();
    } finally {
      vi.stubGlobal('fetch', originalFetch);
    }
  });

  it('bounds GitHub requests and retries a transient service error once', async () => {
    const release = stableRelease();
    const calls: string[] = [];
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      calls.push(url);
      expect(init?.signal).toBeDefined();
      if (url.includes('/releases/latest') && calls.filter((entry) => entry.includes('/releases/latest')).length === 1) {
        return jsonResponse({}, 503);
      }
      return jsonResponse(url.includes('/releases/latest') ? release : manifest);
    });

    const result = await getDesktopReleaseLookup();

    expect(result.status).toBe('available');
    expect(calls.filter((entry) => entry.includes('/releases/latest'))).toHaveLength(2);
  });

  it('fails to a safe unavailable state after a request timeout', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.stubGlobal('fetch', async () => {
      throw new DOMException('Request timed out', 'TimeoutError');
    });

    const result = await getDesktopReleaseLookup();

    expect(result.status).toBe('unavailable');
    expect(result.release).toBeNull();
  });

  it('rejects unexpectedly large release responses without parsing them', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.stubGlobal('fetch', async () => new Response('{"assets":[]}', {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Content-Length': '600000' },
    }));

    const result = await getDesktopReleaseLookup();

    expect(result.status).toBe('invalid');
    expect(result.release).toBeNull();
  });

  it('limits streamed release responses when the server omits content length', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.stubGlobal('fetch', async () => new Response(new Uint8Array(512_001)));

    const result = await getDesktopReleaseLookup();

    expect(result.status).toBe('invalid');
    expect(result.release).toBeNull();
  });

  it('returns a fixed safe GitHub fallback rather than an arbitrary configured URL', () => {
    expect(getDesktopReleasesUrl()).toBe('https://github.com/Mathew-code01/Veyra/releases');
  });
});
