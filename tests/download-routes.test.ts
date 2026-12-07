import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { DesktopReleaseLookup, DesktopReleaseManifest } from '../src/lib/releases/desktop-release';

vi.mock('../src/lib/releases/desktop-release', async (importOriginal) => {
  const original = await importOriginal<typeof import('../src/lib/releases/desktop-release')>();
  return { ...original, getDesktopReleaseLookup: vi.fn() };
});

import { getDesktopReleaseLookup } from '../src/lib/releases/desktop-release';
import { GET as platformDownload } from '../src/app/(marketing)/download/[platform]/route';
import { GET as latestDownload } from '../src/app/(marketing)/download/latest/[platform]/route';

const release: DesktopReleaseManifest = {
  schemaVersion: 1,
  product: 'VEYRA',
  version: '1.2.3',
  channel: 'stable',
  tag: 'v1.2.3',
  publicationStatus: 'published',
  publishedAt: null,
  releaseUrl: 'https://github.com/Mathew-code01/Veyra/releases/tag/v1.2.3',
  releaseNotes: 'https://github.com/Mathew-code01/Veyra/releases/tag/v1.2.3',
  windows: { signed: false },
  macOS: {
    signed: false,
    notarized: false,
    architectures: [{ arch: 'arm64', signed: false, notarized: false }],
  },
  assets: [
    {
      platform: 'windows',
      arch: 'x64',
      format: 'nsis',
      name: 'Veyra-Setup-1.2.3.exe',
      url: 'https://github.com/Mathew-code01/Veyra/releases/download/v1.2.3/Veyra-Setup-1.2.3.exe',
      sizeBytes: 1200,
      sha256: 'a'.repeat(64),
    },
    {
      platform: 'windows',
      arch: 'x64',
      format: 'portable-zip',
      name: 'Veyra-Windows-Portable-1.2.3-x64.zip',
      url: 'https://github.com/Mathew-code01/Veyra/releases/download/v1.2.3/Veyra-Windows-Portable-1.2.3-x64.zip',
      sizeBytes: 1400,
      sha256: 'd'.repeat(64),
    },
    {
      platform: 'macos',
      arch: 'arm64',
      format: 'dmg',
      name: 'Veyra-1.2.3-arm64.dmg',
      url: 'https://github.com/Mathew-code01/Veyra/releases/download/v1.2.3/Veyra-1.2.3-arm64.dmg',
      sizeBytes: 2400,
      sha256: 'b'.repeat(64),
    },
    {
      platform: 'linux',
      arch: 'x64',
      format: 'appimage',
      name: 'Veyra-1.2.3-x64.AppImage',
      url: 'https://github.com/Mathew-code01/Veyra/releases/download/v1.2.3/Veyra-1.2.3-x64.AppImage',
      sizeBytes: 3600,
      sha256: 'c'.repeat(64),
    },
  ],
};

const lookup = (overrides: Partial<DesktopReleaseLookup> = {}): DesktopReleaseLookup => ({
  status: 'available',
  release,
  ...overrides,
});

const mockedLookup = vi.mocked(getDesktopReleaseLookup);

beforeEach(() => {
  mockedLookup.mockReset();
  mockedLookup.mockResolvedValue(lookup());
});

describe('branded desktop download routes', () => {
  it('redirects Windows requests to the matching verified release asset', async () => {
    const response = await platformDownload(
      new Request('https://veyra.example/download/windows'),
      { params: Promise.resolve({ platform: 'windows' }) },
    );

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe(release.assets[0]?.url);
    expect(response.headers.get('cache-control')).toContain('s-maxage=300');
    expect(response.headers.get('referrer-policy')).toBe('no-referrer');
  });

  it('redirects a Windows portable ZIP selection to the ZIP asset, not the installer', async () => {
    const response = await platformDownload(
      new Request('https://veyra.example/download/windows?arch=x64&format=portable-zip&channel=stable'),
      { params: Promise.resolve({ platform: 'windows' }) },
    );

    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe(release.assets[1]?.url);
    expect(response.headers.get('location')).toContain('.zip');
  });

  it('requires an explicit Mac architecture and Linux package choice', async () => {
    const macResponse = await latestDownload(
      new Request('https://veyra.example/download/latest/macos'),
      { params: Promise.resolve({ platform: 'macos' }) },
    );
    const linuxResponse = await latestDownload(
      new Request('https://veyra.example/download/latest/linux'),
      { params: Promise.resolve({ platform: 'linux' }) },
    );

    expect(macResponse.status).toBe(303);
    expect(macResponse.headers.get('location')).toBe('/download?downloadStatus=select-architecture&platform=macos');
    expect(linuxResponse.status).toBe(303);
    expect(linuxResponse.headers.get('location')).toBe('/download?downloadStatus=select-package&platform=linux');
  });

  it('rejects unknown platforms, formats, and channels without external redirects', async () => {
    const unknownPlatform = await platformDownload(
      new Request('https://veyra.example/download/android'),
      { params: Promise.resolve({ platform: 'android' }) },
    );
    const unknownFormat = await platformDownload(
      new Request('https://veyra.example/download/windows?format=anything'),
      { params: Promise.resolve({ platform: 'windows' }) },
    );
    const unknownChannel = await platformDownload(
      new Request('https://veyra.example/download/windows?channel=other'),
      { params: Promise.resolve({ platform: 'windows' }) },
    );

    expect(unknownPlatform.status).toBe(303);
    expect(unknownPlatform.headers.get('location')).toBe('/download?downloadStatus=invalid-selection');
    expect(unknownFormat.headers.get('location')).toBe('/download?downloadStatus=invalid-selection&platform=windows');
    expect(unknownChannel.headers.get('location')).toBe('/download?downloadStatus=invalid-selection&platform=windows');
  });

  it('sends missing releases and rate-limited service responses back to a branded page', async () => {
    mockedLookup.mockResolvedValueOnce({ status: 'not-found', release: null });
    const missing = await platformDownload(
      new Request('https://veyra.example/download/windows'),
      { params: Promise.resolve({ platform: 'windows' }) },
    );

    mockedLookup.mockResolvedValueOnce({ status: 'unavailable', release: null });
    const rateLimited = await platformDownload(
      new Request('https://veyra.example/download/windows'),
      { params: Promise.resolve({ platform: 'windows' }) },
    );

    expect(missing.headers.get('location')).toBe('/download?downloadStatus=no-release&platform=windows');
    expect(rateLimited.headers.get('location')).toBe('/download?downloadStatus=service-unavailable&platform=windows');
    expect(rateLimited.headers.get('cache-control')).toBe('no-store');
  });

  it('never redirects to an unapproved host even if release data is malformed', async () => {
    const malformedRelease = {
      ...release,
      assets: [{ ...release.assets[0]!, url: 'https://attacker.example/file.exe' }],
    } as DesktopReleaseManifest;
    mockedLookup.mockResolvedValueOnce(lookup({ release: malformedRelease }));

    const response = await platformDownload(
      new Request('https://veyra.example/download/windows'),
      { params: Promise.resolve({ platform: 'windows' }) },
    );

    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe('/download?downloadStatus=release-unverified&platform=windows');
  });
});
