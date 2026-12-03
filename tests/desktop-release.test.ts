import { describe, expect, it } from 'vitest';
import {
  detectDesktopPlatform,
  parseDesktopReleaseManifest,
} from '../src/lib/releases/desktop-release';

const manifest = {
  schemaVersion: 1,
  product: 'VEYRA',
  version: '0.5.7',
  channel: 'stable',
  tag: 'v0.5.7',
  releaseUrl: 'https://github.com/Mathew-code01/Veyra/releases/tag/v0.5.7',
  releaseNotes: 'https://github.com/Mathew-code01/Veyra/releases/tag/v0.5.7',
  macOS: { signed: false, notarized: false, architectures: [{ arch: 'arm64', signed: false, notarized: false }] },
  assets: [{ platform: 'windows', arch: 'x64', format: 'nsis', name: 'Veyra-Setup-0.5.7.exe', url: 'https://github.com/Mathew-code01/Veyra/releases/download/v0.5.7/Veyra-Setup-0.5.7.exe', sizeBytes: 1234, sha256: 'a'.repeat(64) }],
};

describe('desktop release manifest', () => {
  it('accepts a valid published artifact manifest', () => {
    expect(parseDesktopReleaseManifest(manifest)?.assets[0]?.format).toBe('nsis');
  });

  it('rejects invalid hashes, unsupported packages and non-GitHub URLs', () => {
    expect(parseDesktopReleaseManifest({ ...manifest, assets: [{ ...manifest.assets[0], sha256: 'invalid' }] })).toBeNull();
    expect(parseDesktopReleaseManifest({ ...manifest, assets: [{ ...manifest.assets[0], url: 'http://github.com/file' }] })).toBeNull();
    expect(parseDesktopReleaseManifest({ ...manifest, assets: [{ ...manifest.assets[0], format: 'msi' }] })).toBeNull();
  });

  it('detects supported visitor operating systems without guessing unknown devices', () => {
    expect(detectDesktopPlatform('Mozilla Windows NT 10.0')).toBe('windows');
    expect(detectDesktopPlatform('Mozilla Macintosh Mac OS X')).toBe('macos');
    expect(detectDesktopPlatform('X11 Linux x86_64')).toBe('linux');
    expect(detectDesktopPlatform('Unknown platform')).toBeNull();
  });
});
