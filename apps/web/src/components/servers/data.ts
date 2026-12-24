/**
 * Data of `/servers` (server directory, T2-09): the view (search, type, sort, page) from the URL and
 * the public `GET /api/v2/servers` list. The page is edge-cached for 15 s like the API.
 */
import type { ServerDTO } from '@sotf/contracts/servers';
import { serverApi } from '../../lib/api.ts';

export const SERVER_SORTS = ['default', 'votes', 'players', 'new'] as const;
export type ServerSort = (typeof SERVER_SORTS)[number];
export const SERVER_KINDS = ['dedicated', 'lobby'] as const;
export type ServerKind = (typeof SERVER_KINDS)[number];
export const SERVERS_PAGE_SIZE = 30;

export interface ServerListView {
  q: string;
  kind: ServerKind | null;
  sort: ServerSort;
  /** Manifest id: only servers that run this mod. */
  mod: string;
  page: number;
}

/** The list view from the query (tolerant: anything invalid falls back to the default). */
export function listViewOf(params: URLSearchParams): ServerListView {
  const q = (params.get('q') ?? '').replace(/\s+/g, ' ').trim().slice(0, 64);
  const sort = params.get('sort');
  const kind = params.get('kind');
  const page = Number.parseInt(params.get('page') ?? '', 10);
  return {
    q,
    kind: (SERVER_KINDS as readonly string[]).includes(kind ?? '') ? (kind as ServerKind) : null,
    sort: (SERVER_SORTS as readonly string[]).includes(sort ?? '') ? (sort as ServerSort) : 'default',
    mod: (params.get('mod') ?? '').trim().slice(0, 128),
    page: Number.isInteger(page) && page >= 1 && page <= 10_000 ? page : 1,
  };
}

/** Query string of a list view (defaults omitted). */
export function listQueryOf(view: ServerListView): string {
  const params = new URLSearchParams();
  if (view.q) params.set('q', view.q);
  if (view.kind) params.set('kind', view.kind);
  if (view.sort !== 'default') params.set('sort', view.sort);
  if (view.mod) params.set('mod', view.mod);
  if (view.page > 1) params.set('page', String(view.page));
  const query = params.toString();
  return query ? `?${query}` : '';
}

export async function loadServers(view: ServerListView): Promise<{ items: ServerDTO[]; total: number } | null> {
  try {
    const list = await serverApi().servers.list(
      {
        query: {
          sort: view.sort,
          page: view.page,
          limit: SERVERS_PAGE_SIZE,
          ...(view.q ? { q: view.q } : {}),
          ...(view.kind ? { kind: view.kind } : {}),
          ...(view.mod ? { mod: view.mod } : {}),
        },
      },
      { signal: AbortSignal.timeout(5000) },
    );
    return { items: list.data, total: list.meta.total };
  } catch {
    return null;
  }
}
