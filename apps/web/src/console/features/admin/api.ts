/**
 * Data of the admin screens (`/moderation/admin/*`, WP-83 on the WP-50/WP-51/WP-52/WP-60 backend).
 * Every admin read and write needs 👑 admin and a valid session.
 *
 * Query keys live under `['admin', …]`:
 *
 *   ['admin', 'game-builds']            every game build, newest first (the ecosystem screen's picker)
 *   ['admin', 'game-builds', 'list', p] one page of the game builds screen (search, filters, sort)
 *   ['admin', 'game-builds', 'steam']   state of the Steam sync
 *   ['admin', 'loader-releases']        RedLoader / RedManager releases
 *   ['admin', 'ecosystem']              loader × build status (public compat read)
 *   ['admin', 'categories']             every category (retired included)
 *   ['admin', 'active-categories']      the public list (active only: tells retired ones apart)
 *   ['admin', 'tags']                   every tag
 *   ['admin', 'recategorize']           keyword-rule suggestions
 *   ['admin', 'announcements']          announcements
 *   ['admin', 'setting', key]           one `SiteSetting`
 *   ['admin', 'rum', range]             RUM p75 per template × country
 *   ['admin', 'operations']             job queues, dead letters, downloads, CDN purges
 *   ['admin', 'servers', 'list', p]     one page of the server directory (search, filters)
 *   ['admin', 'servers', 'bans']        banned IP hashes of the server directory
 */
import { keepPreviousData, type QueryClient, queryOptions } from '@tanstack/react-query';
import { api } from '../../lib/api.ts';
import type { SiteSettingKey } from './constants.ts';

type Out<F extends (...args: never[]) => Promise<unknown>> = Awaited<ReturnType<F>>;
type In<F extends (...args: never[]) => Promise<unknown>> = NonNullable<Parameters<F>[0]>;

export type GameBuildPage = Out<typeof api.admin.listGameBuilds>;
export type GameBuild = GameBuildPage['items'][number];
export type SteamSyncStatus = Out<typeof api.admin.steamSyncStatus>;
export type LoaderRelease = Out<typeof api.admin.listLoaderReleases>['items'][number];
export type Ecosystem = Out<typeof api.compat.ecosystem>;
export type EcosystemEntry = Ecosystem['entries'][number];
export type Category = Out<typeof api.admin.listCategories>['items'][number];
export type Tag = Out<typeof api.admin.listTags>['items'][number];
export type Suggestion = Out<typeof api.admin.recategorize>['suggestions'][number];
export type Announcement = Out<typeof api.admin.listAnnouncements>['items'][number];
export type SiteSetting = Out<typeof api.admin.getSetting>;
export type Rum = Out<typeof api.admin.rum>;
export type RumRow = Rum['rows'][number];
export type Operations = Out<typeof api.admin.operations>;
export type DeadLetterGroup = NonNullable<Operations['deadLetters']>[number];
export type DeadLetterResult = Out<typeof api.admin.retryDeadLetters>;
export type DiscardDeadLettersInput = In<typeof api.admin.discardDeadLetters>['body'];

export type CreateGameBuildInput = In<typeof api.admin.createGameBuild>['body'];
export type UpdateGameBuildInput = In<typeof api.admin.updateGameBuild>['body'];
export type CreateLoaderInput = In<typeof api.admin.createLoaderRelease>['body'];
export type EcosystemInput = In<typeof api.admin.putEcosystem>['body'];
export type CategoryInput = In<typeof api.admin.createCategory>['body'];
export type TagInput = In<typeof api.admin.createTag>['body'];
export type RecategorizeChange = NonNullable<NonNullable<In<typeof api.admin.recategorize>['body']>['changes']>[number];
export type AnnouncementInput = In<typeof api.admin.createAnnouncement>['body'];
export type RumRange = NonNullable<NonNullable<In<typeof api.admin.rum>['query']>['range']>;

export const adminKeys = {
  all: ['admin'] as const,
  gameBuilds: ['admin', 'game-builds'] as const,
  loaders: ['admin', 'loader-releases'] as const,
  ecosystem: ['admin', 'ecosystem'] as const,
  categories: ['admin', 'categories'] as const,
  tags: ['admin', 'tags'] as const,
  recategorize: ['admin', 'recategorize'] as const,
  announcements: ['admin', 'announcements'] as const,
  setting: (key: SiteSettingKey) => ['admin', 'setting', key] as const,
  rum: (range: RumRange) => ['admin', 'rum', range] as const,
  operations: ['admin', 'operations'] as const,
  servers: ['admin', 'servers'] as const,
  serverBans: ['admin', 'servers', 'bans'] as const,
} as const;

/** Every build (newest first, all pages): the ecosystem screen's picker. */
export const gameBuildsQuery = queryOptions({
  queryKey: adminKeys.gameBuilds,
  queryFn: async ({ signal }) => {
    const first = await api.admin.listGameBuilds({ query: { pageSize: 100 } }, { signal });
    const items = [...first.items];
    for (let page = 2; page <= first.totalPages; page += 1) {
      items.push(...(await api.admin.listGameBuilds({ query: { pageSize: 100, page } }, { signal })).items);
    }
    return items;
  },
});

export const GAME_BUILD_SORTS = ['newest', 'oldest', 'label', 'label_desc', 'added'] as const;
export type GameBuildSort = (typeof GAME_BUILD_SORTS)[number];
export const GAME_BUILD_PAGE_SIZES = [25, 50, 100] as const;

const SORT_PARAMS = {
  newest: { sort: 'released', dir: 'desc' },
  oldest: { sort: 'released', dir: 'asc' },
  label: { sort: 'label', dir: 'asc' },
  label_desc: { sort: 'label', dir: 'desc' },
  added: { sort: 'created', dir: 'desc' },
} as const;

/** What the game builds screen asks for; the URL holds the same fields. */
export interface GameBuildListParams {
  q: string;
  current: boolean | undefined;
  breaking: boolean | undefined;
  source: 'steam' | 'manual' | undefined;
  sort: GameBuildSort;
  page: number;
  size: number;
}

export const gameBuildsPageQuery = (params: GameBuildListParams) =>
  queryOptions({
    queryKey: [...adminKeys.gameBuilds, 'list', params] as const,
    queryFn: ({ signal }) =>
      api.admin.listGameBuilds(
        {
          query: {
            ...SORT_PARAMS[params.sort],
            ...(params.q ? { q: params.q } : {}),
            ...(params.current !== undefined ? { current: params.current } : {}),
            ...(params.breaking !== undefined ? { breaking: params.breaking } : {}),
            ...(params.source ? { source: params.source } : {}),
            page: params.page,
            pageSize: params.size,
          },
        },
        { signal },
      ),
    placeholderData: keepPreviousData,
  });

export const steamSyncStatusQuery = queryOptions({
  queryKey: [...adminKeys.gameBuilds, 'steam'] as const,
  queryFn: ({ signal }) => api.admin.steamSyncStatus({}, { signal }),
  refetchInterval: 60_000,
});

export const loaderReleasesQuery = queryOptions({
  queryKey: adminKeys.loaders,
  queryFn: async ({ signal }) => (await api.admin.listLoaderReleases({}, { signal })).items,
});

export const ecosystemQuery = queryOptions({
  queryKey: adminKeys.ecosystem,
  queryFn: ({ signal }) => api.compat.ecosystem({}, { signal }),
});

export const categoriesQuery = queryOptions({
  queryKey: adminKeys.categories,
  queryFn: async ({ signal }): Promise<Category[]> => (await api.admin.listCategories({}, { signal })).items,
});

export const tagsQuery = queryOptions({
  queryKey: adminKeys.tags,
  queryFn: async ({ signal }): Promise<Tag[]> => (await api.admin.listTags({}, { signal })).items,
});

export const suggestionsQuery = queryOptions({
  queryKey: adminKeys.recategorize,
  queryFn: async ({ signal }) => (await api.admin.recategorize({ body: { dryRun: true } }, { signal })).suggestions,
  staleTime: 5 * 60_000,
});

export const announcementsQuery = queryOptions({
  queryKey: adminKeys.announcements,
  queryFn: async ({ signal }) => (await api.admin.listAnnouncements({}, { signal })).items,
});

export const settingQuery = (key: SiteSettingKey) =>
  queryOptions({
    queryKey: adminKeys.setting(key),
    queryFn: ({ signal }) => api.admin.getSetting({ params: { key } }, { signal }),
  });

export type TrafficRange = '7d' | '30d' | '90d' | '365d';
export type Traffic = Awaited<ReturnType<typeof api.admin.traffic>>;

/** Owner dashboard (site traffic); the rollup is hourly, so 5 minutes of staleness is plenty. */
export const trafficQuery = (range: TrafficRange) =>
  queryOptions({
    queryKey: ['admin', 'traffic', range] as const,
    queryFn: ({ signal }) => api.admin.traffic({ query: { range } }, { signal }),
    staleTime: 5 * 60_000,
  });

export type LauncherRange = '7d' | '30d' | '90d';
export type LauncherStats = Awaited<ReturnType<typeof api.launcher.adminStats>>;
export type LauncherCrash = Awaited<ReturnType<typeof api.launcher.adminCrash>>;

/** Launcher dashboard (read live from the telemetry tables). */
export const launcherStatsQuery = (range: LauncherRange, launcher = '') =>
  queryOptions({
    queryKey: ['admin', 'launcher', range, launcher] as const,
    queryFn: ({ signal }) =>
      api.launcher.adminStats({ query: { range, ...(launcher ? { launcher } : {}) } }, { signal }),
    staleTime: 60_000,
  });

/** One crash report by its `SML-…` code. */
export const launcherCrashQuery = (code: string) =>
  queryOptions({
    queryKey: ['admin', 'launcher', 'crash', code] as const,
    queryFn: ({ signal }) => api.launcher.adminCrash({ params: { code } }, { signal }),
    staleTime: 60_000,
    retry: false,
  });

export const rumQuery = (range: RumRange) =>
  queryOptions({
    queryKey: adminKeys.rum(range),
    queryFn: ({ signal }) => api.admin.rum({ query: { range } }, { signal }),
    staleTime: 5 * 60_000,
  });

/** Operational readout; the screen refreshes it every minute while it is open. */
export const OPERATIONS_REFRESH_MS = 60_000;

export const operationsQuery = queryOptions({
  queryKey: adminKeys.operations,
  queryFn: ({ signal }) => api.admin.operations({}, { signal }),
  staleTime: 30_000,
});

/** Current tags of a mod (the recategorize table merges them with the chosen ones). */
export async function currentTagsOf(modId: number): Promise<string[] | null> {
  try {
    return (await api.catalog.getMod({ params: { id: modId } })).tags.map((tag) => tag.slug);
  } catch {
    // Not public (pending, unlisted…) or gone: the caller leaves its tags untouched.
    return null;
  }
}

export const adminApi = {
  createGameBuild: (body: CreateGameBuildInput) => api.admin.createGameBuild({ body }),
  updateGameBuild: (id: number, body: UpdateGameBuildInput) => api.admin.updateGameBuild({ params: { id }, body }),
  deleteGameBuild: (id: number) => api.admin.deleteGameBuild({ params: { id } }),
  steamSyncNow: () => api.admin.steamSyncNow({}),
  createLoaderRelease: (body: CreateLoaderInput) => api.admin.createLoaderRelease({ body }),
  putEcosystem: (body: EcosystemInput) => api.admin.putEcosystem({ body }),
  createCategory: (body: CategoryInput) => api.admin.createCategory({ body }),
  updateCategory: (id: number, body: CategoryInput) => api.admin.updateCategory({ params: { id }, body }),
  retireCategory: (id: number) => api.admin.retireCategory({ params: { id } }),
  createTag: (body: TagInput) => api.admin.createTag({ body }),
  updateTag: (id: number, body: TagInput) => api.admin.updateTag({ params: { id }, body }),
  deleteTag: (id: number) => api.admin.deleteTag({ params: { id } }),
  applyRecategorize: (changes: RecategorizeChange[]) => api.admin.recategorize({ body: { dryRun: false, changes } }),
  createAnnouncement: (body: AnnouncementInput) => api.admin.createAnnouncement({ body }),
  updateAnnouncement: (id: number, body: AnnouncementInput) => api.admin.updateAnnouncement({ params: { id }, body }),
  deleteAnnouncement: (id: number) => api.admin.deleteAnnouncement({ params: { id } }),
  retryDeadLetters: (queue: string) => api.admin.retryDeadLetters({ body: { queue } }),
  discardDeadLetters: (body: DiscardDeadLettersInput) => api.admin.discardDeadLetters({ body }),
  putSetting: (key: SiteSettingKey, value: unknown) => api.admin.putSetting({ params: { key }, body: { value } }),
};

/** Stores a setting write response and returns it. */
export function storeSetting(queryClient: QueryClient, setting: SiteSetting): SiteSetting {
  queryClient.setQueryData(adminKeys.setting(setting.key), setting);
  return setting;
}

// ── Server directory (T2-09) ──────────────────────────────────────────────────────────────────

export type ServerPage = Out<typeof api.servers.adminList>;
export type AdminServer = ServerPage['items'][number];
export type ServerBan = Out<typeof api.servers.adminBans>['items'][number];
export const SERVER_PAGE_SIZES = [25, 50, 100] as const;
export const SERVER_STATES = ['online', 'offline', 'hidden', 'unlisted'] as const;
export type ServerState = (typeof SERVER_STATES)[number];
export type ServerKindFilter = 'dedicated' | 'lobby';

export interface ServerListParams {
  q: string;
  kind: ServerKindFilter | undefined;
  state: ServerState | undefined;
  page: number;
  size: number;
}

export const serversPageQuery = (params: ServerListParams) =>
  queryOptions({
    queryKey: [...adminKeys.servers, 'list', params] as const,
    queryFn: ({ signal }) =>
      api.servers.adminList(
        {
          query: {
            ...(params.q ? { q: params.q } : {}),
            ...(params.kind ? { kind: params.kind } : {}),
            state: params.state ?? 'all',
            page: params.page,
            pageSize: params.size,
          },
        },
        { signal },
      ),
    placeholderData: keepPreviousData,
  });

export const serverBansQuery = queryOptions({
  queryKey: adminKeys.serverBans,
  queryFn: ({ signal }) => api.servers.adminBans({}, { signal }),
});

export const serversApi = {
  update: (id: string, body: { promoted?: boolean; hidden?: boolean }) =>
    api.servers.adminUpdate({ params: { id }, body }),
  removeImage: (id: string) => api.servers.adminRemoveImage({ params: { id } }),
  ban: (ipHash: string, reason: string) => api.servers.adminBan({ body: { ipHash, reason } }),
  unban: (ipHash: string) => api.servers.adminUnban({ params: { ipHash } }),
};
