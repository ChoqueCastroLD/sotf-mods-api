import { describe, expect, it } from 'vitest';
import { releaseOf, setupUrlOf } from './launcher-release.ts';

const asset = (name: string) => ({
  name,
  size: 36_962_678,
  browser_download_url: `https://github.com/ChoqueCastroLD/sotf-mods-launcher/releases/download/v1.6.1/${name}`,
});

describe('launcher release', () => {
  it('picks the zip of the release', () => {
    expect(
      releaseOf({
        tag_name: 'v1.6.1',
        published_at: '2026-12-16T02:54:26Z',
        assets: [asset('RedLoader.dll'), asset('SotF-Mods-Launcher-1.6.1.zip')],
      }),
    ).toEqual({
      version: '1.6.1',
      zipUrl:
        'https://github.com/ChoqueCastroLD/sotf-mods-launcher/releases/download/v1.6.1/SotF-Mods-Launcher-1.6.1.zip',
      zipBytes: 36_962_678,
      publishedAt: '2026-12-16T02:54:26Z',
      setupSha256: null,
    });
  });

  it('reads the SHA-256 of the installer, only for the file the page links', () => {
    const hash = 'aa873dc16bba5ef4199e69eb095986dafc8890d8f0c7268fda3623bd87a6358a';
    const sha = (setup: Record<string, unknown>) =>
      releaseOf({ tag_name: 'v1.6.1', assets: [asset('SotF-Mods-Launcher-1.6.1.zip'), setup] })?.setupSha256;
    const setup = asset('SotF-Mods-Launcher-Setup.exe');
    expect(sha({ ...setup, digest: `sha256:${hash}` })).toBe(hash);
    expect(sha({ ...setup, digest: 'sha256:<b>' })).toBeNull();
    expect(sha({ ...setup, digest: `sha256:${hash}`, browser_download_url: 'https://evil.example/x.exe' })).toBeNull();
  });

  it('builds installer links from versions only', () => {
    expect(setupUrlOf('1.7.3')).toBe(
      'https://github.com/ChoqueCastroLD/sotf-mods-launcher/releases/download/v1.7.3/SotF-Mods-Launcher-Setup.exe',
    );
    for (const bad of ['', '../x', '1/../../x', 'latest', '1.0?x=1']) expect(setupUrlOf(bad)).toBeNull();
  });

  it('refuses releases without the zip or with a foreign URL', () => {
    expect(releaseOf({ tag_name: 'v1', assets: [asset('RedLoader.dll')] })).toBeNull();
    expect(
      releaseOf({
        tag_name: 'v1',
        assets: [{ name: 'SotF-Mods-Launcher-1.zip', size: 1, browser_download_url: 'https://evil.example/x.zip' }],
      }),
    ).toBeNull();
  });
});
