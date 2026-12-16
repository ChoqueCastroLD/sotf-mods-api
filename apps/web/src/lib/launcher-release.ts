/**
 * The latest SotF Mods Launcher release from GitHub (`releases/latest`): version, the
 * `SotF-Mods-Launcher-<version>.zip` asset and its size. Cached in memory for 10 minutes (GitHub
 * allows 60 anonymous calls an hour per address); a failure is remembered for 1 minute and the
 * callers fall back to the release page.
 */
import { LAUNCHER } from './site.ts';

export interface LauncherRelease {
  version: string;
  zipUrl: string;
  zipBytes: number;
  publishedAt: string | null;
}

const TTL_MS = 10 * 60 * 1000;
const FAILURE_TTL_MS = 60 * 1000;
let cached: { at: number; value: LauncherRelease | null } | null = null;
let pending: Promise<LauncherRelease | null> | null = null;

/** Parses the GitHub answer; null when the zip asset is missing. */
export function releaseOf(body: unknown): LauncherRelease | null {
  if (!body || typeof body !== 'object') return null;
  const release = body as { tag_name?: unknown; published_at?: unknown; assets?: unknown };
  const assets = Array.isArray(release.assets) ? (release.assets as Array<Record<string, unknown>>) : [];
  const zip = assets.find(
    (asset) => typeof asset.name === 'string' && /^SotF-Mods-Launcher-[\w.+-]+\.zip$/i.test(asset.name),
  );
  if (!zip || typeof zip.browser_download_url !== 'string') return null;
  if (!zip.browser_download_url.startsWith('https://github.com/ChoqueCastroLD/sotf-mods-launcher/releases/download/')) {
    return null;
  }
  const fromName = /^SotF-Mods-Launcher-([\w.+-]+)\.zip$/i.exec(String(zip.name))?.[1] ?? '';
  const version = (typeof release.tag_name === 'string' ? release.tag_name.replace(/^v/i, '') : '') || fromName;
  return {
    version: /^[\w.+-]{1,32}$/.test(version) ? version : fromName,
    zipUrl: zip.browser_download_url,
    zipBytes: typeof zip.size === 'number' ? zip.size : 0,
    publishedAt: typeof release.published_at === 'string' ? release.published_at : null,
  };
}

export async function latestLauncherRelease(fetchImpl: typeof fetch = fetch): Promise<LauncherRelease | null> {
  const now = Date.now();
  if (cached && now - cached.at < (cached.value ? TTL_MS : FAILURE_TTL_MS)) return cached.value;
  if (pending) return pending;
  pending = (async () => {
    try {
      const res = await fetchImpl(LAUNCHER.latestApi, {
        headers: { accept: 'application/vnd.github+json', 'user-agent': 'sotf-mods.com' },
        signal: AbortSignal.timeout(3000),
      });
      const value = res.ok ? releaseOf(await res.json()) : null;
      // Keep serving the last good release when GitHub fails.
      cached = { at: Date.now(), value: value ?? cached?.value ?? null };
      return cached.value;
    } catch {
      cached = { at: Date.now(), value: cached?.value ?? null };
      return cached.value;
    } finally {
      pending = null;
    }
  })();
  return pending;
}
