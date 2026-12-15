/**
 * Server directory (PLAN T2-09): Sons of the Forest servers that run the Server Listing mod
 * (RedLoader) send a heartbeat every 60 s; SotF Mods Launcher lists them with their mods and, on
 * JOIN, installs the exact versions. Rules and limits live in `@sotf/core/servers`.
 *
 * - `POST /servers/heartbeat`: no user auth; the first call returns the server's id and secret
 *   token, later calls send both back (wrong token → 401, the mod starts again with `id = null`).
 * - `DELETE /servers/{id}` with `Authorization: Bearer <token>`: leave the list at once.
 * - `GET /servers`, `GET /servers/{id}`: online (heartbeat < 150 s), listed servers; edge cache 15 s.
 * - Admin: list, feature/hide, and bans by IP hash.
 *
 * The list answers `{ data, meta }` (the shape the launcher was built against), not the usual
 * `{ items, page, … }` of other v2 lists.
 */
import { z } from 'zod';
import type { CachePolicy } from './cache.ts';
import { cache } from './cache.ts';
import { Count, IsoDateTime, ManifestId, Uuid } from './common.ts';
import { dto, exampleOf, wireIntDefault, wireList } from './dto.ts';
import { API_V2_PREFIX, defineEndpoint } from './endpoint.ts';
import { PageQuery, pageOf } from './pagination.ts';

const base = `${API_V2_PREFIX}/servers`;
const adminBase = `${API_V2_PREFIX}/admin/servers`;

export const SERVER_RULES = {
  nameMax: 64,
  descriptionMax: 300,
  modeMax: 32,
  playersMax: 64,
  modsMax: 200,
  versionMax: 32,
  /** Seconds the mod waits between heartbeats (the API may raise it under load). */
  heartbeatSeconds: 60,
  /** Smallest gap between two heartbeats of one server. */
  minHeartbeatSeconds: 20,
  /** A server without a heartbeat for this long is offline. */
  onlineSeconds: 150,
  /** Active servers per IP. */
  maxServersPerIp: 10,
  /** Largest heartbeat body. */
  bodyBytes: 32 * 1024,
  /** Consecutive Steam checks without finding a dedicated server before it is unlisted. */
  steamMissesToUnlist: 2,
  /** Minutes between two Steam checks of a dedicated server. */
  checkEveryMinutes: 10,
  /** Days offline before a row is deleted. */
  retentionDays: 7,
} as const;

export const SERVER_KINDS = ['dedicated', 'lobby'] as const;
export const ServerKind = z.enum(SERVER_KINDS);
export type ServerKind = z.infer<typeof ServerKind>;

export const SERVER_REASONS = {
  steam: 'not visible on Steam',
  moderation: 'hidden by moderation',
} as const;

/** A u64 written in decimal (SteamID, lobby id). */
const SteamU64 = z.string().regex(/^\d{1,20}$/, 'a 64-bit number written in decimal');
const Port = z.number().int().min(1).max(65_535);
const Players = z.number().int().min(0).max(SERVER_RULES.playersMax);
const DiscordInvite = z
  .string()
  .max(120)
  .regex(
    /^https:\/\/(?:discord\.gg|discord\.com\/invite)\/[A-Za-z0-9-]{2,64}$/,
    'only https://discord.gg/… or https://discord.com/invite/…',
  );
const ShortText = (max: number) => z.string().max(max);

export const ServerModRef = z.object({
  id: ManifestId.describe('Manifest id (same as `mod_id` on the site)'),
  version: z.string().trim().min(1).max(SERVER_RULES.versionMax),
});

/**
 * Heartbeat body. `name`, `description` and `mode` are sanitised by the server (control characters
 * and markup removed, whitespace collapsed) and checked again after that.
 */
export const ServerHeartbeatBody = dto(
  'ServerHeartbeatBody',
  z
    .object({
      id: Uuid.nullable().describe('null on the first heartbeat, then the id the API returned'),
      token: z.string().max(200).nullable().describe('null on the first heartbeat, then the token the API returned'),
      kind: ServerKind,
      name: ShortText(400).describe('1–64 characters of plain text'),
      description: ShortText(1200).default('').describe('0–300 characters of plain text'),
      mode: ShortText(120).default('').describe('Normal, Hard, HardSurvival, Peaceful, Creative, Custom…'),
      players: Players,
      maxPlayers: Players,
      password: z.boolean().default(false),
      lobbyId: SteamU64.nullable().optional().describe('Required when kind = lobby'),
      steamId: SteamU64.nullable().optional().describe('Required when kind = dedicated'),
      gamePort: Port.nullable().optional().describe('Required when kind = dedicated'),
      queryPort: Port.nullable().optional().describe('Required when kind = dedicated'),
      gameVersion: ShortText(32).nullable().optional(),
      loaderVersion: ShortText(32).nullable().optional(),
      agent: ShortText(64).nullable().optional().describe('e.g. ServerListing/1.0.0'),
      discord: DiscordInvite.nullable().optional(),
      mods: z.array(ServerModRef).max(SERVER_RULES.modsMax).default([]),
    })
    .superRefine((body, ctx) => {
      if (body.kind === 'lobby' && !body.lobbyId) {
        ctx.addIssue({ code: 'custom', path: ['lobbyId'], message: 'required when kind is lobby' });
      }
      if (body.kind === 'dedicated') {
        for (const field of ['steamId', 'gamePort', 'queryPort'] as const) {
          if (body[field] === null || body[field] === undefined) {
            ctx.addIssue({ code: 'custom', path: [field], message: 'required when kind is dedicated' });
          }
        }
      }
      if ((body.id === null) !== (body.token === null)) {
        ctx.addIssue({ code: 'custom', path: ['token'], message: 'send both id and token, or neither' });
      }
    }),
  {
    description: 'What the Server Listing mod sends every 60 s.',
    examples: [
      {
        id: null,
        token: null,
        kind: 'dedicated',
        name: "Luis's island",
        description: 'PvE, friendly, EU',
        mode: 'Normal',
        players: 3,
        maxPlayers: 8,
        password: false,
        lobbyId: null,
        steamId: '90071992547409920',
        gamePort: 8766,
        queryPort: 27016,
        gameVersion: '52175',
        loaderVersion: '0.8.6',
        agent: 'ServerListing/1.0.0',
        discord: 'https://discord.gg/abc',
        mods: [
          { id: 'Captives', version: '1.7.2' },
          { id: 'SonsSdk', version: '1.3.0' },
        ],
      },
    ],
  },
);
export type ServerHeartbeatBody = z.output<typeof ServerHeartbeatBody>;

export const ServerHeartbeatDTO = dto(
  'ServerHeartbeatDTO',
  z.object({
    id: Uuid,
    token: z.string().optional().describe('Only when the server was created (or its token rotated): keep it secret'),
    next: z.number().int().positive().describe('Seconds until the next heartbeat'),
    listed: z.boolean(),
    reason: z
      .string()
      .nullable()
      .describe('Why it is not listed (e.g. "not visible on Steam", "hidden by moderation")'),
  }),
  {
    description: 'Answer to a heartbeat.',
    examples: [
      {
        id: '0192f3a4-7c1e-7b9a-9e1d-2c4f6a8b0c1d',
        token: 'sotfm_srv_3q2-7wEvLx0n0b8u6yUaKk1mJc9t4Hh2pZr5sVd8fGQ',
        next: 60,
        listed: true,
        reason: null,
      },
    ],
  },
);

export const MOD_SIDES = ['client', 'server', 'both'] as const;

export const ServerModDTO = dto(
  'ServerModDTO',
  z.object({
    id: ManifestId,
    version: z.string(),
    onSite: z.boolean().describe('false: the mod is not on SOTF Mods; only `id` and `version` are set'),
    name: z.string().optional(),
    slug: z.string().optional(),
    user: z.string().optional().describe('Handle of the author'),
    latestVersion: z.string().nullable().optional(),
    requiresAllPlayers: z.boolean().optional().describe('Every player needs it to join'),
    modSide: z.enum(MOD_SIDES).nullable().optional().describe('Where it runs; null when the author did not say'),
    versionAvailable: z
      .boolean()
      .optional()
      .describe('This exact version can be downloaded from the mod page `/download/{version}`'),
  }),
  {
    description: 'A mod a server runs, matched with the catalog by manifest id.',
    examples: [
      {
        id: 'Captives',
        version: '1.7.2',
        onSite: true,
        name: 'Captives',
        slug: 'captives',
        user: 'shokocc',
        latestVersion: '1.7.2',
        requiresAllPlayers: true,
        modSide: 'both',
        versionAvailable: true,
      },
    ],
  },
);
export type ServerModDTO = z.infer<typeof ServerModDTO>;

export const ServerDTO = dto(
  'ServerDTO',
  z.object({
    id: Uuid,
    kind: ServerKind,
    name: z.string(),
    description: z.string(),
    mode: z.string(),
    players: Count,
    maxPlayers: Count,
    password: z.boolean(),
    lobbyId: z.string().nullable().describe('Lobbies only'),
    address: z.string().nullable().describe('Dedicated servers only'),
    gamePort: z.number().int().nullable().describe('Dedicated servers only'),
    queryPort: z.number().int().nullable().describe('Dedicated servers only'),
    steamId: z.string().nullable().describe('Dedicated servers only'),
    featured: z.boolean(),
    verified: z.boolean().describe('Seen by the Steam server list (dedicated servers)'),
    votes: Count.describe('Upvotes from signed-in users on sotf-mods.com/servers'),
    gameVersion: z.string().nullable(),
    loaderVersion: z.string().nullable(),
    discord: z.string().nullable(),
    firstSeen: IsoDateTime,
    lastSeen: IsoDateTime,
    mods: z.array(ServerModDTO),
  }),
  {
    description: 'An online server of the directory.',
    examples: [
      {
        id: '0192f3a4-7c1e-7b9a-9e1d-2c4f6a8b0c1d',
        kind: 'dedicated',
        name: "Luis's island",
        description: 'PvE, friendly, EU',
        mode: 'Normal',
        players: 3,
        maxPlayers: 8,
        password: false,
        lobbyId: null,
        address: '203.0.113.7',
        gamePort: 8766,
        queryPort: 27016,
        steamId: '90071992547409920',
        featured: true,
        verified: true,
        votes: 12,
        gameVersion: '52175',
        loaderVersion: '0.8.6',
        discord: 'https://discord.gg/abc',
        firstSeen: '2026-12-15T10:00:00.000Z',
        lastSeen: '2026-12-15T12:34:56.000Z',
        mods: [exampleOf(ServerModDTO)],
      },
    ],
  },
);
export type ServerDTO = z.infer<typeof ServerDTO>;

export const SERVER_SORTS = ['default', 'votes', 'players', 'new'] as const;

export const ServerListQuery = z.object({
  sort: z
    .enum(SERVER_SORTS)
    .default('default')
    .describe('default: featured, verified, players, last heartbeat · votes · players · new (first seen)'),
  kind: ServerKind.optional(),
  mod: ManifestId.optional().describe('Servers that run this mod (manifest id)'),
  q: z.string().trim().max(64).optional().describe('Words of the name'),
  page: wireIntDefault(1, { min: 1, max: 10_000, description: '1-based page number' }),
  limit: wireIntDefault(50, { min: 1, max: 200, description: 'Servers per page' }),
});

export const ServerListDTO = dto(
  'ServerListDTO',
  z.object({
    data: z.array(ServerDTO),
    meta: z.object({ total: Count, page: z.number().int().min(1), pages: Count }),
  }),
  {
    description: 'Online servers: featured first, then verified, then by players and last heartbeat.',
    examples: [{ data: [exampleOf(ServerDTO)], meta: { total: 1, page: 1, pages: 1 } }],
  },
);
export type ServerListDTO = z.infer<typeof ServerListDTO>;

/** Live list: browser 0 s, edge 15 s (heartbeats arrive every minute). */
const serversCache: CachePolicy = {
  kind: 'public',
  browserMaxAge: 0,
  edgeMaxAge: 15,
  staleWhileRevalidate: 15,
  tags: [],
};

// ── Admin ──────────────────────────────────────────────────────────────────────────────────────

export const ADMIN_SERVER_STATES = ['online', 'offline', 'hidden', 'unlisted', 'all'] as const;

export const AdminServerDTO = dto(
  'AdminServerDTO',
  z.object({
    id: Uuid,
    kind: ServerKind,
    name: z.string(),
    description: z.string(),
    mode: z.string(),
    players: Count,
    maxPlayers: Count,
    address: z.string().nullable(),
    gamePort: z.number().int().nullable(),
    queryPort: z.number().int().nullable(),
    steamId: z.string().nullable(),
    lobbyId: z.string().nullable(),
    agent: z.string().nullable(),
    gameVersion: z.string().nullable(),
    discord: z.string().nullable(),
    modsCount: Count,
    featured: z.boolean(),
    hidden: z.boolean(),
    verified: z.boolean(),
    banned: z.boolean(),
    online: z.boolean(),
    listed: z.boolean(),
    reason: z.string().nullable(),
    ipHash: z.string().describe('Keyed hash of the sender IP (for bans); never the IP itself'),
    checkedAt: IsoDateTime.nullable(),
    firstSeen: IsoDateTime,
    lastSeen: IsoDateTime,
  }),
  {
    description: 'A server as moderators see it.',
    examples: [
      {
        id: '0192f3a4-7c1e-7b9a-9e1d-2c4f6a8b0c1d',
        kind: 'dedicated',
        name: "Luis's island",
        description: 'PvE, friendly, EU',
        mode: 'Normal',
        players: 3,
        maxPlayers: 8,
        address: '203.0.113.7',
        gamePort: 8766,
        queryPort: 27016,
        steamId: '90071992547409920',
        lobbyId: null,
        agent: 'ServerListing/1.0.0',
        gameVersion: '52175',
        discord: null,
        modsCount: 12,
        featured: false,
        hidden: false,
        verified: true,
        banned: false,
        online: true,
        listed: true,
        reason: null,
        ipHash: '5f0c6a1e2b3d4c5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6',
        checkedAt: '2026-12-15T12:30:00.000Z',
        firstSeen: '2026-12-15T10:00:00.000Z',
        lastSeen: '2026-12-15T12:34:56.000Z',
      },
    ],
  },
);
export type AdminServerDTO = z.infer<typeof AdminServerDTO>;

export const AdminServerPageDTO = pageOf(
  'AdminServerPageDTO',
  AdminServerDTO,
  'Servers of the directory, newest heartbeat first.',
);

export const AdminServerListQuery = PageQuery.extend({
  q: z.string().trim().max(64).optional(),
  kind: ServerKind.optional(),
  state: z.enum(ADMIN_SERVER_STATES).default('all'),
});

export const AdminServerPatchBody = dto(
  'AdminServerPatchBody',
  z
    .object({ featured: z.boolean().optional(), hidden: z.boolean().optional() })
    .refine((body) => body.featured !== undefined || body.hidden !== undefined, 'send featured or hidden'),
  { description: 'Feature or hide a server.', examples: [{ hidden: true }] },
);

const IpHash = z.string().regex(/^[0-9a-f]{64}$/, 'an ip hash (64 hex characters)');

export const ServerBanDTO = dto(
  'ServerBanDTO',
  z.object({ ipHash: IpHash, reason: z.string(), createdAt: IsoDateTime, servers: Count }),
  {
    description: 'An IP hash whose servers are hidden from the directory.',
    examples: [
      {
        ipHash: '5f0c6a1e2b3d4c5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6',
        reason: 'Spam',
        createdAt: '2026-12-15T12:00:00.000Z',
        servers: 3,
      },
    ],
  },
);

export const ServerBanListDTO = dto('ServerBanListDTO', z.object({ items: z.array(ServerBanDTO) }), {
  description: 'Banned IP hashes, newest first.',
  examples: [{ items: [exampleOf(ServerBanDTO)] }],
});

export const ServerBanBody = dto(
  'ServerBanBody',
  z.object({ ipHash: IpHash, reason: z.string().trim().max(200).default('') }),
  {
    description: 'Ban the address behind an IP hash.',
    examples: [{ ipHash: '5f0c6a1e2b3d4c5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6', reason: 'Spam' }],
  },
);

export const serversEndpoints = {
  heartbeat: defineEndpoint({
    id: 'servers.heartbeat',
    owner: 'WP-T209',
    method: 'POST',
    path: `${base}/heartbeat`,
    summary: 'Server heartbeat (Server Listing mod)',
    description:
      'Every 60 s while the game is hosted. The first call (`id` and `token` null) creates the server and returns its token; later calls send both back. At most one heartbeat every 20 s per server and 10 active servers per IP; body up to 32 KB. `listed: false` comes with a `reason`.',
    auth: 'public',
    body: ServerHeartbeatBody,
    response: ServerHeartbeatDTO,
    errors: ['VALIDATION_FAILED', 'UNAUTHENTICATED', 'RATE_LIMITED'],
    cache: cache.noStore,
    rateLimit: 'serverHeartbeat',
  }),
  stop: defineEndpoint({
    id: 'servers.stop',
    owner: 'WP-T209',
    method: 'DELETE',
    path: `${base}/:id`,
    summary: 'Remove a server from the list',
    description: 'Needs `Authorization: Bearer <token>`. Servers also drop out 150 s after their last heartbeat.',
    auth: 'public',
    params: z.object({ id: Uuid }),
    responseKind: 'empty',
    errors: ['UNAUTHENTICATED', 'NOT_FOUND'],
    cache: cache.noStore,
    rateLimit: 'serverHeartbeat',
  }),
  list: defineEndpoint({
    id: 'servers.list',
    owner: 'WP-T209',
    method: 'GET',
    path: base,
    summary: 'Online servers and their mods',
    description:
      'Online (heartbeat < 150 s), listed servers. Sort: featured, verified, players, last heartbeat. `address`, ports and `steamId` only for dedicated servers, `lobbyId` only for lobbies.',
    auth: 'public',
    query: ServerListQuery,
    response: ServerListDTO,
    errors: ['VALIDATION_FAILED'],
    cache: serversCache,
  }),
  get: defineEndpoint({
    id: 'servers.get',
    owner: 'WP-T209',
    method: 'GET',
    path: `${base}/:id`,
    summary: 'One online server',
    auth: 'public',
    params: z.object({ id: Uuid }),
    response: ServerDTO,
    errors: ['NOT_FOUND'],
    cache: serversCache,
  }),
  adminList: defineEndpoint({
    id: 'servers.adminList',
    owner: 'WP-T209',
    method: 'GET',
    path: adminBase,
    summary: 'Directory servers (admin)',
    auth: 'admin',
    query: AdminServerListQuery,
    response: AdminServerPageDTO,
    errors: ['FORBIDDEN'],
    cache: cache.private,
  }),
  adminUpdate: defineEndpoint({
    id: 'servers.adminUpdate',
    owner: 'WP-T209',
    method: 'PATCH',
    path: `${adminBase}/:id`,
    summary: 'Feature or hide a server (admin)',
    auth: 'admin',
    params: z.object({ id: Uuid }),
    body: AdminServerPatchBody,
    response: AdminServerDTO,
    errors: ['FORBIDDEN', 'NOT_FOUND', 'VALIDATION_FAILED'],
    cache: cache.private,
  }),
  adminBans: defineEndpoint({
    id: 'servers.adminBans',
    owner: 'WP-T209',
    method: 'GET',
    path: `${adminBase}/bans`,
    summary: 'Banned IP hashes (admin)',
    auth: 'admin',
    response: ServerBanListDTO,
    errors: ['FORBIDDEN'],
    cache: cache.private,
  }),
  adminBan: defineEndpoint({
    id: 'servers.adminBan',
    owner: 'WP-T209',
    method: 'POST',
    path: `${adminBase}/bans`,
    summary: 'Ban an IP hash (admin)',
    description: 'Every server sent from that IP is hidden from the directory.',
    auth: 'admin',
    body: ServerBanBody,
    responseKind: 'empty',
    errors: ['FORBIDDEN', 'VALIDATION_FAILED'],
    cache: cache.noStore,
  }),
  adminUnban: defineEndpoint({
    id: 'servers.adminUnban',
    owner: 'WP-T209',
    method: 'DELETE',
    path: `${adminBase}/bans/:ipHash`,
    summary: 'Lift a ban (admin)',
    auth: 'admin',
    params: z.object({ ipHash: IpHash }),
    responseKind: 'empty',
    errors: ['FORBIDDEN', 'NOT_FOUND'],
    cache: cache.noStore,
  }),
} as const;

// ── Votes (signed-in users, sotf-mods.com/servers) ───────────────────────────────────────────

export const ServerVoteDTO = dto('ServerVoteDTO', z.object({ voted: z.boolean(), votes: Count }), {
  description: 'Your vote on a server and its total.',
  examples: [{ voted: true, votes: 13 }],
});

export const ServerVoteLookupDTO = dto(
  'ServerVoteLookupDTO',
  z.object({ servers: z.array(Uuid).describe('The asked servers you upvoted') }),
  {
    description: 'Which of the given servers the signed-in user upvoted.',
    examples: [{ servers: ['0192f3a4-7c1e-7b9a-9e1d-2c4f6a8b0c1d'] }],
  },
);

export const ServerVoteLookupQuery = z.object({
  server: wireList(Uuid, { max: 200, description: 'Server ids (repeat the parameter)' }),
});

export const serverVoteEndpoints = {
  vote: defineEndpoint({
    id: 'servers.vote',
    owner: 'WP-T209',
    method: 'PUT',
    path: `${base}/:id/vote`,
    summary: 'Upvote a server',
    description: 'One vote per user and server; voting again changes nothing. The server must be online and listed.',
    auth: 'verified',
    params: z.object({ id: Uuid }),
    response: ServerVoteDTO,
    errors: ['UNAUTHENTICATED', 'EMAIL_NOT_VERIFIED', 'NOT_FOUND'],
    cache: cache.noStore,
    rateLimit: 'userWrite',
  }),
  unvote: defineEndpoint({
    id: 'servers.unvote',
    owner: 'WP-T209',
    method: 'DELETE',
    path: `${base}/:id/vote`,
    summary: 'Remove your upvote',
    auth: 'session',
    params: z.object({ id: Uuid }),
    response: ServerVoteDTO,
    errors: ['UNAUTHENTICATED', 'NOT_FOUND'],
    cache: cache.noStore,
    rateLimit: 'userWrite',
  }),
  voteLookup: defineEndpoint({
    id: 'servers.voteLookup',
    owner: 'WP-T209',
    method: 'GET',
    path: `${API_V2_PREFIX}/me/server-votes/lookup`,
    summary: 'Which servers you upvoted',
    auth: 'session',
    query: ServerVoteLookupQuery,
    response: ServerVoteLookupDTO,
    errors: ['UNAUTHENTICATED'],
    cache: cache.private,
  }),
} as const;
