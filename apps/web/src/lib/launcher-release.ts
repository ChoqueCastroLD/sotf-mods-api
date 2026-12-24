/**
 * The latest SotF Mods Launcher release from GitHub (`releases/latest`): version, the
 * `SotF-Mods-Launcher-<version>.zip` asset and its size, and the SHA-256 GitHub publishes for the
 * installer. Cached in memory for 10 minutes (GitHub
 * allows 60 anonymous calls an hour per address); a failure is remembered for 1 minute and the
 * callers fall back to the release page.
 */
import { LAUNCHER } from './site.ts';

export interface LauncherRelease {
  version: string;
  zipUrl: string;
  zipBytes: number;
  publishedAt: string | null;
  /** SHA-256 (hex) of this release's installer; null when GitHub gives none. */
  setupSha256: string | null;
}

const SETUP_NAME = 'SotF-Mods-Launcher-Setup.exe';
const DOWNLOADS = 'https://github.com/ChoqueCastroLD/sotf-mods-launcher/releases/download/';
const VERSION = /^\d[\w.+-]{0,31}$/;

/** Installer of one release, or null when `version` is not a version. */
export function setupUrlOf(version: string): string | null {
  return VERSION.test(version) ? `${DOWNLOADS}v${version}/${SETUP_NAME}` : null;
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
  if (!zip.browser_download_url.startsWith(DOWNLOADS)) return null;
  const fromName = /^SotF-Mods-Launcher-([\w.+-]+)\.zip$/i.exec(String(zip.name))?.[1] ?? '';
  const version = (typeof release.tag_name === 'string' ? release.tag_name.replace(/^v/i, '') : '') || fromName;
  const known = /^[\w.+-]{1,32}$/.test(version) ? version : fromName;
  // Only when the page can link this exact file: a hash next to another installer is worse than none.
  const setup = assets.find((asset) => asset.name === SETUP_NAME && asset.browser_download_url === setupUrlOf(known));
  const digest = typeof setup?.digest === 'string' ? /^sha256:([0-9a-f]{64})$/i.exec(setup.digest)?.[1] : undefined;
  return {
    version: known,
    zipUrl: zip.browser_download_url,
    zipBytes: typeof zip.size === 'number' ? zip.size : 0,
    publishedAt: typeof release.published_at === 'string' ? release.published_at : null,
    setupSha256: digest?.toLowerCase() ?? null,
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
