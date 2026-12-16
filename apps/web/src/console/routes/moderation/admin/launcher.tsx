/**
 * `/moderation/admin/launcher` — SotF Mods Launcher telemetry: installs, usage, mods, errors and
 * crash reports. `?range=7d|90d` (30 days by default), `?code=SML-…` opens a crash report. The
 * screen lives in `features/admin/LauncherScreen.tsx`.
 */
import { m } from '@sotf/i18n/messages';
import { createFileRoute } from '@tanstack/react-router';
import { type LauncherRange, launcherStatsQuery } from '../../../features/admin/api.ts';
import { LauncherScreen } from '../../../features/admin/LauncherScreen.tsx';
import { AdminRouteError } from '../../../features/admin/shared.tsx';

const RANGES: readonly LauncherRange[] = ['7d', '30d', '90d'];
const CODE = /^SML-[A-Z0-9]{2,12}(-[A-Z0-9]{2,12}){0,3}$/i;

export const Route = createFileRoute('/moderation/admin/launcher')({
  staticData: { title: () => m.admin_launcher_title() },
  validateSearch: (search: Record<string, unknown>): { range?: LauncherRange; code?: string } => ({
    ...(RANGES.includes(search.range as LauncherRange) && search.range !== '30d'
      ? { range: search.range as LauncherRange }
      : {}),
    ...(typeof search.code === 'string' && CODE.test(search.code) ? { code: search.code.toUpperCase() } : {}),
  }),
  loaderDeps: ({ search }) => ({ range: search.range ?? '30d' }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(launcherStatsQuery(deps.range)),
  errorComponent: AdminRouteError,
  component: LauncherRoute,
});

function LauncherRoute() {
  const search = Route.useSearch();
  return <LauncherScreen range={search.range ?? '30d'} code={search.code ?? ''} />;
}
