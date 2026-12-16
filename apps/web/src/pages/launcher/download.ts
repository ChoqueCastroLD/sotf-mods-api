/**
 * `GET /launcher/download`: 302 to the installer of the latest SotF Mods Launcher release. GitHub's
 * `releases/latest/download/…` URL always resolves the newest one, so no API call and no cache.
 */
import type { APIRoute } from 'astro';
import { LAUNCHER } from '../../lib/site.ts';

export const prerender = false;

export const GET: APIRoute = () =>
  new Response(null, { status: 302, headers: { location: LAUNCHER.setupUrl, 'cache-control': 'no-store' } });
