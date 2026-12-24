/**
 * `GET /launcher/download`: 302 to the installer of the latest SotF Mods Launcher release. GitHub's
 * `releases/latest/download/…` URL always resolves the newest one, so no API call and no cache.
 * `?v=1.7.3` picks that release instead: `/launcher` shows a SHA-256 and is cached for an hour, so its
 * button must give the file the hash belongs to even when a newer release is out.
 */
import type { APIRoute } from 'astro';
import { setupUrlOf } from '../../lib/launcher-release.ts';
import { LAUNCHER } from '../../lib/site.ts';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const location = setupUrlOf(url.searchParams.get('v') ?? '') ?? LAUNCHER.setupUrl;
  return new Response(null, { status: 302, headers: { location, 'cache-control': 'no-store' } });
};
