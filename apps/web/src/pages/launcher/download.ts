/**
 * `GET /launcher/download`: 302 to the zip of the latest SotF Mods Launcher release
 * (`SotF-Mods-Launcher-<version>.zip` on GitHub). Without an answer from GitHub, 302 to the release
 * page. Never cached, so the link always follows the newest release.
 */
import type { APIRoute } from 'astro';
import { latestLauncherRelease } from '../../lib/launcher-release.ts';
import { LAUNCHER } from '../../lib/site.ts';

export const prerender = false;

export const GET: APIRoute = async () => {
  const release = await latestLauncherRelease();
  return new Response(null, {
    status: 302,
    headers: { location: release?.zipUrl ?? LAUNCHER.releaseUrl, 'cache-control': 'no-store' },
  });
};
