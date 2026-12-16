import { describe, expect, it } from 'vitest';
import { releaseOf } from './launcher-release.ts';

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
    });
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
