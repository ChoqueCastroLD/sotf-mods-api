/**
 * Server directory (PLAN T2-09). Servers that run the Server Listing mod send a heartbeat every
 * 60 s; SotF Mods Launcher reads the list. Contract: `@sotf/contracts/servers`.
 *
 * - **Identity.** The first heartbeat creates the row and returns a random token
 *   (`sotfm_srv_…`, stored as sha256). Later heartbeats and DELETE must present it; a wrong token is
 *   401 and the mod starts again.
 * - **Addresses.** A dedicated server's address is the request IP (`ctx.ip`, from CF-Connecting-IP
 *   behind Cloudflare), never a field of the body. A lobby never stores an IP. Every row keeps a
 *   stable keyed hash of the sender IP for the per-IP limit and bans.
 * - **Limits.** One heartbeat per 20 s per server (by `lastSeen`), 10 active servers per IP.
 * - **Online / listed.** Online = heartbeat in the last 150 s and not stopped. Listed = online,
 *   not hidden, not banned, and (dedicated) not missed twice in a row by the Steam server list.
 */
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import {
  type ADMIN_SERVER_STATES,
  type AdminServerDTO,
  SERVER_REASONS,
  SERVER_RULES,
  type ServerDTO,
  type ServerHeartbeatBody,
  type ServerListDTO,
  type ServerModDTO,
} from '@sotf/contracts/servers';
import { type GameServer, type GameServerMod, gameServer, gameServerBan } from '@sotf/db';
import { eq, sql } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { type CatalogConfig, getSnapshot } from '../catalog/index.ts';
import type { Ctx } from '../kernel/context.ts';
import { errors } from '../kernel/errors.ts';
import { keyedHash, normalizeIp } from '../kernel/hashing.ts';
import { plainText } from './text.ts';

export const SERVER_TOKEN_PREFIX = 'sotfm_srv_';

/** Keyed hash of a sender IP, stable across days (bans and the per-IP limit need that). */
export function serverIpHash(secret: string, ip: string): string {
  return keyedHash(secret, 'server-ip', normalizeIp(ip));
}

function sha256Hex(value: string): string {
  return createHash('sha256').update(value, 'utf8').digest('hex');
}

function timingSafeEqualHex(left: string, right: string): boolean {
  const a = Buffer.from(left, 'hex');
  const b = Buffer.from(right, 'hex');
  return a.length === b.length && a.length > 0 && timingSafeEqual(a, b);
}

function newToken(): string {
  return `${SERVER_TOKEN_PREFIX}${randomBytes(32).toString('base64url')}`;
}

function onlineSince(now: Date): Date {
  return new Date(now.getTime() - SERVER_RULES.onlineSeconds * 1000);
}

async function isBanned(ctx: Ctx, ipHash: string): Promise<boolean> {
  const rows = await ctx.db
    .select({ ipHash: gameServerBan.ipHash })
    .from(gameServerBan)
    .where(eq(gameServerBan.ipHash, ipHash));
  return rows.length > 0;
}

/** Whether a server shows in the public list and, when not, why. */
export function listedState(
  row: Pick<GameServer, 'hidden' | 'kind' | 'steamMisses'>,
  banned: boolean,
): { listed: boolean; reason: string | null } {
  if (row.hidden || banned) return { listed: false, reason: SERVER_REASONS.moderation };
  if (row.kind === 'dedicated' && row.steamMisses >= SERVER_RULES.steamMissesToUnlist) {
    return { listed: false, reason: SERVER_REASONS.steam };
  }
  return { listed: true, reason: null };
}

function cleanMods(mods: ServerHeartbeatBody['mods']): GameServerMod[] {
  const seen = new Set<string>();
  const out: GameServerMod[] = [];
  for (const mod of mods) {
    if (seen.has(mod.id)) continue;
    seen.add(mod.id);
    out.push({ id: mod.id, version: mod.version.trim() });
  }
  return out;
}

export interface HeartbeatResult {
  id: string;
  token?: string;
  next: number;
  listed: boolean;
  reason: string | null;
}

/** `POST /servers/heartbeat`. */
export async function heartbeat(ctx: Ctx, body: ServerHeartbeatBody): Promise<HeartbeatResult> {
  const now = ctx.clock.now();
  if (!ctx.ip) throw errors.unavailable('The client address is unknown');
  const name = plainText(body.name, SERVER_RULES.nameMax);
  if (!name)
    throw errors.validation('Invalid server', [
      { path: 'name', code: 'too_small', message: 'name is empty after removing markup' },
    ]);
  const ipHash = serverIpHash(ctx.appSecret, ctx.ip);
  const dedicated = body.kind === 'dedicated';
  const fields = {
    kind: body.kind,
    name,
    description: plainText(body.description, SERVER_RULES.descriptionMax),
    mode: plainText(body.mode, SERVER_RULES.modeMax),
    players: body.players,
    maxPlayers: body.maxPlayers,
    password: body.password,
    lobbyId: dedicated ? null : (body.lobbyId ?? null),
    steamId: dedicated ? (body.steamId ?? null) : null,
    address: dedicated ? normalizeIp(ctx.ip) : null,
    gamePort: dedicated ? (body.gamePort ?? null) : null,
    queryPort: dedicated ? (body.queryPort ?? null) : null,
    ipHash,
    gameVersion: body.gameVersion ? plainText(body.gameVersion, 32) || null : null,
    loaderVersion: body.loaderVersion ? plainText(body.loaderVersion, 32) || null : null,
    agent: body.agent ? plainText(body.agent, 64) || null : null,
    discord: body.discord ?? null,
    mods: cleanMods(body.mods),
    lastSeen: now,
    stoppedAt: null,
  };
  const banned = await isBanned(ctx, ipHash);

  if (body.id && body.token) {
    const [row] = await ctx.db.select().from(gameServer).where(eq(gameServer.id, body.id));
    if (!row || !timingSafeEqualHex(row.tokenHash, sha256Hex(body.token))) {
      throw errors.unauthenticated('Unknown server or wrong token: send the next heartbeat with id and token null');
    }
    const elapsed = (now.getTime() - row.lastSeen.getTime()) / 1000;
    if (row.stoppedAt === null && elapsed < SERVER_RULES.minHeartbeatSeconds) {
      throw errors.rateLimited(SERVER_RULES.minHeartbeatSeconds - elapsed);
    }
    // A dedicated server that moved (new address or query port) is checked on Steam again.
    const moved = row.address !== fields.address || row.queryPort !== fields.queryPort || row.kind !== fields.kind;
    const [updated] = await ctx.db
      .update(gameServer)
      .set({ ...fields, ...(moved ? { verified: false, steamMisses: 0, checkedAt: null } : {}) })
      .where(eq(gameServer.id, row.id))
      .returning();
    const state = listedState(updated ?? row, banned);
    return { id: row.id, next: SERVER_RULES.heartbeatSeconds, ...state };
  }

  const active = await ctx.db.execute<{ n: number }>(sql`
    SELECT count(*)::int AS "n" FROM "game_servers"
     WHERE "ipHash" = ${ipHash} AND "stoppedAt" IS NULL AND "lastSeen" > ${onlineSince(now)}`);
  if (Number(active.rows[0]?.n ?? 0) >= SERVER_RULES.maxServersPerIp) {
    throw errors.rateLimited(
      SERVER_RULES.onlineSeconds,
      `At most ${SERVER_RULES.maxServersPerIp} active servers per address`,
    );
  }
  const token = newToken();
  const id = uuidv7();
  const [created] = await ctx.db
    .insert(gameServer)
    .values({ id, tokenHash: sha256Hex(token), firstSeen: now, ...fields })
    .returning();
  const state = listedState(created ?? { hidden: false, kind: body.kind, steamMisses: 0 }, banned);
  return { id, token, next: SERVER_RULES.heartbeatSeconds, ...state };
}

/** Token of an `Authorization: Bearer …` header, when it is a server token. */
export function serverTokenFrom(header: string | string[] | undefined): string | null {
  const value = Array.isArray(header) ? header[0] : header;
  const match = value ? /^Bearer\s+(\S+)\s*$/i.exec(value) : null;
  const token = match?.[1];
  return token?.startsWith(SERVER_TOKEN_PREFIX) ? token : null;
}

/** `DELETE /servers/{id}`: the server leaves the list at once (the row stays until the cleanup). */
export async function stopServer(ctx: Ctx, id: string, token: string | null): Promise<void> {
  if (!token) throw errors.unauthenticated('Send Authorization: Bearer <server token>');
  const [row] = await ctx.db.select().from(gameServer).where(eq(gameServer.id, id));
  if (!row || !timingSafeEqualHex(row.tokenHash, sha256Hex(token))) {
    throw errors.unauthenticated('Unknown server or wrong token');
  }
  await ctx.db.update(gameServer).set({ stoppedAt: ctx.clock.now() }).where(eq(gameServer.id, id));
}

// ── Public list ───────────────────────────────────────────────────────────────────────────────

/** Rows of the public list: online, not hidden, not banned, not unlisted by Steam. */
function publicFilter(now: Date) {
  return sql`s."stoppedAt" IS NULL AND s."lastSeen" > ${onlineSince(now)} AND NOT s."hidden"
    AND NOT EXISTS (SELECT 1 FROM "game_server_bans" b WHERE b."ipHash" = s."ipHash")
    AND NOT (s."kind" = 'dedicated' AND s."steamMisses" >= ${SERVER_RULES.steamMissesToUnlist})`;
}

const MOD_SIDE = {
  all_players: 'both',
  host_only: 'server',
  client_side: 'client',
  singleplayer_only: 'client',
} as const;

/** Mod ids → catalog facts and the exact versions that can be downloaded. */
async function modFacts(ctx: Ctx, catalog: CatalogConfig, rows: GameServer[]) {
  const wanted = new Set<string>();
  for (const row of rows) for (const mod of row.mods) wanted.add(mod.id);
  const snapshot = await getSnapshot(ctx, catalog);
  const entries = new Map<string, NonNullable<ReturnType<typeof snapshot.byManifestId.get>>>();
  for (const id of wanted) {
    const entry = snapshot.byManifestId.get(id);
    const visible =
      entry &&
      (entry.status === 'published' || entry.status === 'unlisted' || entry.status === 'archived') &&
      snapshot.authors.get(entry.userId)?.hidden !== true;
    if (visible) entries.set(id, entry);
  }
  const available = new Set<string>();
  const modIds = [...new Set([...entries.values()].map((e) => e.id))];
  if (modIds.length > 0) {
    // Same rules as `/download/{version}` (downloads/resolve.ts): not rejected, not pending
    // without passed checks, a file to serve, and only the latest one when the creator opted in.
    const res = await ctx.db.execute<{ modId: number; version: string }>(sql`
      SELECT v."modId", v."version" FROM "ModVersion" v JOIN "Mod" m ON m."id" = v."modId"
       WHERE v."modId" IN (${sql.join(
         modIds.map((id) => sql`${id}`),
         sql`, `,
       )})
         AND v."status" NOT IN ('rejected', 'file_missing')
         AND (v."status" <> 'pending' OR v."checksStatus" = 'passed')
         AND (v."storageKey" IS NOT NULL OR coalesce(v."downloadUrl", '') <> '')
         AND (NOT m."latestVersionOnly" OR v."id" = (
               SELECT l."id" FROM "ModVersion" l
                WHERE l."modId" = m."id" AND l."status" <> 'rejected'
                  AND (l."status" <> 'pending' OR l."checksStatus" = 'passed')
                ORDER BY l."isLatest" DESC, l."createdAt" DESC, l."id" DESC LIMIT 1))`);
    for (const r of res.rows) available.add(`${r.modId}\n${r.version}`);
  }
  return (mod: GameServerMod): ServerModDTO => {
    const entry = entries.get(mod.id);
    if (!entry) return { id: mod.id, version: mod.version, onSite: false };
    const role = entry.card.multiplayerRole;
    return {
      id: mod.id,
      version: mod.version,
      onSite: true,
      name: entry.name,
      slug: entry.slug,
      user: entry.userHandle,
      latestVersion: entry.latestVersion,
      requiresAllPlayers: role === 'all_players',
      modSide: role && role in MOD_SIDE ? MOD_SIDE[role as keyof typeof MOD_SIDE] : null,
      versionAvailable: available.has(`${entry.id}\n${mod.version}`),
    };
  };
}

function toPublic(row: GameServer & { votes?: number }, mod: (m: GameServerMod) => ServerModDTO): ServerDTO {
  const dedicated = row.kind === 'dedicated';
  return {
    id: row.id,
    kind: row.kind,
    name: row.name,
    description: row.description,
    mode: row.mode,
    players: row.players,
    maxPlayers: row.maxPlayers,
    password: row.password,
    lobbyId: dedicated ? null : row.lobbyId,
    address: dedicated ? row.address : null,
    gamePort: dedicated ? row.gamePort : null,
    queryPort: dedicated ? row.queryPort : null,
    steamId: dedicated ? row.steamId : null,
    featured: row.featured,
    verified: dedicated && row.verified,
    votes: row.votes ?? 0,
    gameVersion: row.gameVersion,
    loaderVersion: row.loaderVersion,
    discord: row.discord,
    firstSeen: row.firstSeen.toISOString(),
    lastSeen: row.lastSeen.toISOString(),
    mods: row.mods.map(mod),
  };
}

function rowOf(r: Record<string, unknown>): GameServer & { votes: number } {
  const date = (v: unknown) => (v === null || v === undefined ? null : new Date(String(v)));
  return {
    ...(r as unknown as GameServer),
    mods: (Array.isArray(r.mods) ? r.mods : []) as GameServerMod[],
    firstSeen: date(r.firstSeen) as Date,
    lastSeen: date(r.lastSeen) as Date,
    checkedAt: date(r.checkedAt),
    stoppedAt: date(r.stoppedAt),
    votes: Number(r.votes ?? 0),
  };
}

const VOTES = sql`(SELECT count(*)::int FROM "game_server_votes" v WHERE v."serverId" = s."id")`;

const ORDER = {
  default: sql`s."featured" DESC, (s."kind" = 'dedicated' AND s."verified") DESC, s."players" DESC, s."lastSeen" DESC, s."id"`,
  votes: sql`"votes" DESC, s."players" DESC, s."lastSeen" DESC, s."id"`,
  players: sql`s."players" DESC, "votes" DESC, s."lastSeen" DESC, s."id"`,
  new: sql`s."firstSeen" DESC, s."id"`,
} as const;

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (c) => `\\${c}`);
}

/** `GET /servers`. */
export async function listServers(
  ctx: Ctx,
  catalog: CatalogConfig,
  query: {
    kind?: 'dedicated' | 'lobby' | undefined;
    mod?: string | undefined;
    q?: string | undefined;
    sort?: keyof typeof ORDER | undefined;
    page: number;
    limit: number;
  },
): Promise<ServerListDTO> {
  const now = ctx.clock.now();
  const conditions = [publicFilter(now)];
  if (query.kind) conditions.push(sql`s."kind" = ${query.kind}`);
  if (query.mod) conditions.push(sql`s."mods" @> ${JSON.stringify([{ id: query.mod }])}::jsonb`);
  if (query.q) conditions.push(sql`s."name" ILIKE ${`%${escapeLike(query.q)}%`}`);
  const where = sql.join(conditions, sql` AND `);
  const count = await ctx.db.execute<{ n: number }>(
    sql`SELECT count(*)::int AS "n" FROM "game_servers" s WHERE ${where}`,
  );
  const total = Number(count.rows[0]?.n ?? 0);
  const res = await ctx.db.execute<Record<string, unknown>>(sql`
    SELECT s.*, ${VOTES} AS "votes" FROM "game_servers" s WHERE ${where}
     ORDER BY ${ORDER[query.sort ?? 'default']}
     LIMIT ${query.limit} OFFSET ${(query.page - 1) * query.limit}`);
  const rows = res.rows.map(rowOf);
  const mod = await modFacts(ctx, catalog, rows);
  return {
    data: rows.map((row) => toPublic(row, mod)),
    meta: { total, page: query.page, pages: Math.ceil(total / query.limit) },
  };
}

/** `GET /servers/{id}`: an online, listed server or 404. */
export async function getServer(ctx: Ctx, catalog: CatalogConfig, id: string): Promise<ServerDTO> {
  const res = await ctx.db.execute<Record<string, unknown>>(
    sql`SELECT s.*, ${VOTES} AS "votes" FROM "game_servers" s WHERE s."id" = ${id} AND ${publicFilter(ctx.clock.now())}`,
  );
  const raw = res.rows[0];
  if (!raw) throw errors.notFound('Server');
  const row = rowOf(raw);
  return toPublic(row, await modFacts(ctx, catalog, [row]));
}

// ── Admin ─────────────────────────────────────────────────────────────────────────────────────

function toAdmin(row: GameServer, banned: boolean, now: Date): AdminServerDTO {
  const online = row.stoppedAt === null && row.lastSeen > onlineSince(now);
  const state = listedState(row, banned);
  return {
    id: row.id,
    kind: row.kind,
    name: row.name,
    description: row.description,
    mode: row.mode,
    players: row.players,
    maxPlayers: row.maxPlayers,
    address: row.address,
    gamePort: row.gamePort,
    queryPort: row.queryPort,
    steamId: row.steamId,
    lobbyId: row.lobbyId,
    agent: row.agent,
    gameVersion: row.gameVersion,
    discord: row.discord,
    modsCount: row.mods.length,
    featured: row.featured,
    hidden: row.hidden,
    verified: row.verified,
    banned,
    online,
    listed: online && state.listed,
    reason: online ? state.reason : null,
    ipHash: row.ipHash,
    checkedAt: row.checkedAt?.toISOString() ?? null,
    firstSeen: row.firstSeen.toISOString(),
    lastSeen: row.lastSeen.toISOString(),
  };
}

export async function adminListServers(
  ctx: Ctx,
  query: {
    q?: string | undefined;
    kind?: 'dedicated' | 'lobby' | undefined;
    state: (typeof ADMIN_SERVER_STATES)[number];
    page: number;
    pageSize: number;
  },
) {
  const now = ctx.clock.now();
  const since = onlineSince(now);
  const conditions = [sql`true`];
  if (query.kind) conditions.push(sql`s."kind" = ${query.kind}`);
  if (query.q) {
    const like = `%${escapeLike(query.q)}%`;
    conditions.push(sql`(s."name" ILIKE ${like} OR s."address" = ${query.q} OR s."ipHash" = ${query.q})`);
  }
  const banned = sql`EXISTS (SELECT 1 FROM "game_server_bans" b WHERE b."ipHash" = s."ipHash")`;
  if (query.state === 'online') conditions.push(sql`s."stoppedAt" IS NULL AND s."lastSeen" > ${since}`);
  if (query.state === 'offline') conditions.push(sql`(s."stoppedAt" IS NOT NULL OR s."lastSeen" <= ${since})`);
  if (query.state === 'hidden') conditions.push(sql`(s."hidden" OR ${banned})`);
  if (query.state === 'unlisted') {
    conditions.push(sql`s."kind" = 'dedicated' AND s."steamMisses" >= ${SERVER_RULES.steamMissesToUnlist}`);
  }
  const where = sql.join(conditions, sql` AND `);
  const count = await ctx.db.execute<{ n: number }>(
    sql`SELECT count(*)::int AS "n" FROM "game_servers" s WHERE ${where}`,
  );
  const total = Number(count.rows[0]?.n ?? 0);
  const res = await ctx.db.execute<Record<string, unknown>>(sql`
    SELECT s.*, ${banned} AS "isBanned" FROM "game_servers" s WHERE ${where}
     ORDER BY s."lastSeen" DESC, s."id" LIMIT ${query.pageSize} OFFSET ${(query.page - 1) * query.pageSize}`);
  return {
    items: res.rows.map((r) => toAdmin(rowOf(r), r.isBanned === true, now)),
    page: query.page,
    pageSize: query.pageSize,
    total,
    totalPages: Math.ceil(total / query.pageSize),
  };
}

export async function adminUpdateServer(
  ctx: Ctx,
  id: string,
  patch: { featured?: boolean | undefined; hidden?: boolean | undefined },
): Promise<AdminServerDTO> {
  const set: Partial<Pick<GameServer, 'featured' | 'hidden'>> = {};
  if (patch.featured !== undefined) set.featured = patch.featured;
  if (patch.hidden !== undefined) set.hidden = patch.hidden;
  const [row] = await ctx.db.update(gameServer).set(set).where(eq(gameServer.id, id)).returning();
  if (!row) throw errors.notFound('Server');
  ctx.log.info({ serverId: id, ...set, by: ctx.actor?.userId }, 'server moderated');
  return toAdmin(row, await isBanned(ctx, row.ipHash), ctx.clock.now());
}

export async function adminListBans(ctx: Ctx) {
  const res = await ctx.db.execute<{ ipHash: string; reason: string; createdAt: string; servers: number }>(sql`
    SELECT b."ipHash", b."reason", b."createdAt",
           (SELECT count(*)::int FROM "game_servers" s WHERE s."ipHash" = b."ipHash") AS "servers"
      FROM "game_server_bans" b ORDER BY b."createdAt" DESC LIMIT 500`);
  return {
    items: res.rows.map((r) => ({
      ipHash: r.ipHash,
      reason: r.reason,
      createdAt: new Date(r.createdAt).toISOString(),
      servers: Number(r.servers),
    })),
  };
}

export async function adminBan(ctx: Ctx, ipHash: string, reason: string): Promise<void> {
  await ctx.db
    .insert(gameServerBan)
    .values({ ipHash, reason, createdById: ctx.actor?.userId ?? null, createdAt: ctx.clock.now() })
    .onConflictDoUpdate({ target: gameServerBan.ipHash, set: { reason } });
  ctx.log.info({ ipHash: ipHash.slice(0, 12), by: ctx.actor?.userId }, 'server ip banned');
}

export async function adminUnban(ctx: Ctx, ipHash: string): Promise<void> {
  const removed = await ctx.db.delete(gameServerBan).where(eq(gameServerBan.ipHash, ipHash)).returning();
  if (removed.length === 0) throw errors.notFound('Ban');
}

// ── Worker ────────────────────────────────────────────────────────────────────────────────────

/** Asks the Steam master server list whether `ip:queryPort` is a Sons of the Forest server. */
export type SteamServerLookup = (address: string, queryPort: number) => Promise<boolean>;

export const SOTF_STEAM_APP_ID = 1326470;

/** `IGameServersService/GetServerList` (needs a Steam Web API key). */
export function steamServerLookup(apiKey: string, fetchImpl: typeof fetch = fetch): SteamServerLookup {
  return async (address, queryPort) => {
    const url = new URL('https://api.steampowered.com/IGameServersService/GetServerList/v1/');
    url.searchParams.set('key', apiKey);
    url.searchParams.set('filter', `\\appid\\${SOTF_STEAM_APP_ID}\\addr\\${address}:${queryPort}`);
    url.searchParams.set('limit', '5');
    const response = await fetchImpl(url, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`Steam GetServerList answered ${response.status}`);
    const json = (await response.json()) as { response?: { servers?: unknown[] } };
    return (json.response?.servers?.length ?? 0) > 0;
  };
}

/**
 * `servers.verify` (every minute): checks the online dedicated servers that were never checked or
 * not in the last 10 minutes. Found → verified; missed twice in a row → unlisted
 * («not visible on Steam») until Steam sees it again. Steam failures leave the row untouched.
 */
export async function verifyServers(
  ctx: Ctx,
  lookup: SteamServerLookup | null,
  batch = 50,
): Promise<{ checked: number; verified: number; missed: number; failed: number }> {
  const out = { checked: 0, verified: 0, missed: 0, failed: 0 };
  if (!lookup) return out;
  const now = ctx.clock.now();
  const due = new Date(now.getTime() - SERVER_RULES.checkEveryMinutes * 60_000);
  const res = await ctx.db.execute<{ id: string; address: string; queryPort: number }>(sql`
    SELECT "id", "address", "queryPort" FROM "game_servers"
     WHERE "kind" = 'dedicated' AND "stoppedAt" IS NULL AND "lastSeen" > ${onlineSince(now)}
       AND "address" IS NOT NULL AND "queryPort" IS NOT NULL
       AND ("checkedAt" IS NULL OR "checkedAt" < ${due})
     ORDER BY "checkedAt" ASC NULLS FIRST LIMIT ${batch}`);
  for (const row of res.rows) {
    let visible: boolean;
    try {
      visible = await lookup(row.address, Number(row.queryPort));
    } catch (error) {
      out.failed += 1;
      ctx.log.warn({ err: error, serverId: row.id }, 'steam server check failed');
      continue;
    }
    out.checked += 1;
    if (visible) out.verified += 1;
    else out.missed += 1;
    await ctx.db
      .update(gameServer)
      .set(
        visible
          ? { verified: true, steamMisses: 0, checkedAt: now }
          : { verified: false, steamMisses: sql`${gameServer.steamMisses} + 1`, checkedAt: now },
      )
      .where(eq(gameServer.id, row.id));
  }
  return out;
}

/** `cleanup.servers` (daily): deletes servers without a heartbeat for 7 days. */
export async function purgeServers(ctx: Ctx): Promise<{ deleted: number }> {
  const cutoff = new Date(ctx.clock.now().getTime() - SERVER_RULES.retentionDays * 86_400_000);
  const res = await ctx.db.execute(sql`DELETE FROM "game_servers" WHERE "lastSeen" < ${cutoff}`);
  return { deleted: res.rowCount ?? 0 };
}

// ── Votes ─────────────────────────────────────────────────────────────────────────────────────

async function voteState(ctx: Ctx, id: string, userId: number): Promise<{ voted: boolean; votes: number }> {
  const res = await ctx.db.execute<{ votes: number; voted: boolean | null }>(sql`
    SELECT count(*)::int AS "votes", bool_or(v."userId" = ${userId}) AS "voted"
      FROM "game_server_votes" v WHERE v."serverId" = ${id}`);
  const row = res.rows[0];
  return { voted: row?.voted === true, votes: Number(row?.votes ?? 0) };
}

/** `PUT /servers/{id}/vote`: the server must be online and listed; voting twice changes nothing. */
export async function voteServer(ctx: Ctx, id: string): Promise<{ voted: boolean; votes: number }> {
  const actor = ctx.actor;
  if (!actor) throw errors.unauthenticated();
  const exists = await ctx.db.execute(
    sql`SELECT 1 FROM "game_servers" s WHERE s."id" = ${id} AND ${publicFilter(ctx.clock.now())}`,
  );
  if (exists.rows.length === 0) throw errors.notFound('Server');
  await ctx.db.execute(sql`
    INSERT INTO "game_server_votes" ("serverId", "userId", "createdAt")
    VALUES (${id}, ${actor.userId}, ${ctx.clock.now()}) ON CONFLICT DO NOTHING`);
  return voteState(ctx, id, actor.userId);
}

/** `DELETE /servers/{id}/vote`. */
export async function unvoteServer(ctx: Ctx, id: string): Promise<{ voted: boolean; votes: number }> {
  const actor = ctx.actor;
  if (!actor) throw errors.unauthenticated();
  const exists = await ctx.db.execute(sql`SELECT 1 FROM "game_servers" WHERE "id" = ${id}`);
  if (exists.rows.length === 0) throw errors.notFound('Server');
  await ctx.db.execute(sql`DELETE FROM "game_server_votes" WHERE "serverId" = ${id} AND "userId" = ${actor.userId}`);
  return voteState(ctx, id, actor.userId);
}

/** `GET /me/server-votes/lookup`: which of these servers the user upvoted. */
export async function lookupServerVotes(ctx: Ctx, ids: readonly string[]): Promise<{ servers: string[] }> {
  const actor = ctx.actor;
  if (!actor) throw errors.unauthenticated();
  if (ids.length === 0) return { servers: [] };
  const res = await ctx.db.execute<{ serverId: string }>(sql`
    SELECT "serverId" FROM "game_server_votes"
     WHERE "userId" = ${actor.userId} AND "serverId" IN (${sql.join(
       ids.map((id) => sql`${id}::uuid`),
       sql`, `,
     )})`);
  return { servers: res.rows.map((r) => r.serverId) };
}
