/**
 * `/moderation/admin/servers` — server directory (T2-09). The screen lives in
 * `features/admin/ServersScreen.tsx`. The URL keeps the search, filters and page:
 * `?q=&kind=dedicated|lobby&state=online|offline|hidden|unlisted&page=&size=`.
 */
import { m } from '@sotf/i18n/messages';
import { createFileRoute } from '@tanstack/react-router';
import { SERVER_PAGE_SIZES, SERVER_STATES, serverBansQuery, serversPageQuery } from '../../../features/admin/api.ts';
import { paramsOf, ServersScreen, type ServersSearch } from '../../../features/admin/ServersScreen.tsx';
import { AdminRouteError } from '../../../features/admin/shared.tsx';

const KINDS = ['dedicated', 'lobby'] as const;

function oneOf<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && (values as readonly string[]).includes(value);
}

export function validateServersSearch(search: Record<string, unknown>): ServersSearch {
  const q = typeof search.q === 'string' ? search.q.trim().slice(0, 64) : '';
  const page = Number(search.page);
  const size = Number(search.size);
  return {
    ...(q ? { q } : {}),
    ...(oneOf(KINDS, search.kind) ? { kind: search.kind } : {}),
    ...(oneOf(SERVER_STATES, search.state) ? { state: search.state } : {}),
    ...(Number.isSafeInteger(page) && page > 1 && page <= 10_000 ? { page } : {}),
    ...((SERVER_PAGE_SIZES as readonly number[]).includes(size) && size !== SERVER_PAGE_SIZES[0] ? { size } : {}),
  };
}

export const Route = createFileRoute('/moderation/admin/servers')({
  staticData: { title: () => m.admin_servers_title() },
  validateSearch: validateServersSearch,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) =>
    Promise.all([
      context.queryClient.ensureQueryData(serversPageQuery(paramsOf(deps))),
      context.queryClient.ensureQueryData(serverBansQuery),
    ]),
  errorComponent: AdminRouteError,
  component: ServersRoute,
});

function ServersRoute() {
  return <ServersScreen search={Route.useSearch()} />;
}
