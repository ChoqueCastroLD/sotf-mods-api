// biome-ignore-all lint/suspicious/noExplicitAny: assertions walk JSON bodies
/**
 * Server directory (T2-09) against a real database: the heartbeat (create, token, limits,
 * validation, sanitising), DELETE with the server token, the public list (online/listed rules,
 * filters, sort, mods matched with the catalog, edge cache) and the admin moderation.
 */
import { silentLogger, systemCtx } from '@sotf/core';
import { verifyServers } from '@sotf/core/servers/index';
import { createFactories, type Factories } from '@sotf/db/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildTestApp, type TestApp } from '../../testing.ts';

let t: TestApp;
let f: Factories;
let adminId: number;

const DEDICATED_IP = '203.0.113.7';

function dedicated(overrides: Record<string, unknown> = {}) {
  return {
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
      { id: 'Captives', version: '1.7.2' },
      { id: 'NotOnTheSite', version: '0.1.0' },
    ],
    ...overrides,
  };
}

function lobby(overrides: Record<string, unknown> = {}) {
  return dedicated({
    kind: 'lobby',
    name: 'Friends only',
    lobbyId: '109775241234567890',
    steamId: null,
    gamePort: null,
    queryPort: null,
    mods: [],
    ...overrides,
  });
}

async function beat(body: unknown, ip = DEDICATED_IP) {
  return t.app.inject({
    method: 'POST',
    url: '/api/v2/servers/heartbeat',
    headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip },
    payload: JSON.stringify(body),
  });
}

async function list(query = '') {
  const res = await t.app.inject({ method: 'GET', url: `/api/v2/servers${query}` });
  expect(res.statusCode).toBe(200);
  return { res, body: res.json() as any };
}

/** Moves a server's last heartbeat into the past (the 20 s limit and the 150 s window use it). */
async function age(id: string, seconds: number) {
  await t.db.pool.query(`UPDATE "game_servers" SET "lastSeen" = now() - make_interval(secs => $2) WHERE "id" = $1`, [
    id,
    seconds,
  ]);
}

beforeAll(async () => {
  t = await buildTestApp({
    rateLimits: {
      serverHeartbeat: { max: 100_000, window: '1 minute' },
      anonymousRead: { max: 100_000, window: '1 minute' },
      userWrite: { max: 100_000, window: '1 minute' },
    },
  });
  f = createFactories(t.db.db);
  const author = await f.user({ slug: 'shokocc', name: 'ShokoCC' });
  const captives = await f.mod({
    userId: author.id,
    manifestId: 'Captives',
    name: 'Captives',
    slug: 'captives',
    multiplayerRole: 'all_players',
  } as any);
  await f.modVersion({ modId: captives.id, version: '1.7.1', isLatest: false });
  await f.modVersion({ modId: captives.id, version: '1.7.2', isLatest: true });
  await t.db.pool.query(`UPDATE "Mod" SET "latestVersion" = '1.7.2' WHERE "id" = $1`, [captives.id]);
  adminId = (await f.user({ role: 'admin' } as any)).id;
}, 240_000);

afterAll(async () => {
  await t?.close();
});

describe('POST /servers/heartbeat', () => {
  it('creates a server, returns its token once and takes the address from the request', async () => {
    const res = await beat(dedicated({ name: "  <b>Luis's</b>   island\u0007 " }));
    expect(res.statusCode).toBe(200);
    const body = res.json() as any;
    expect(body).toMatchObject({ next: 60, listed: true, reason: null });
    expect(body.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(body.token).toMatch(/^sotfm_srv_[A-Za-z0-9_-]{43}$/);
    expect(res.headers['cache-control']).toBe('no-store');

    const { rows } = await t.db.pool.query(`SELECT * FROM "game_servers" WHERE "id" = $1`, [body.id]);
    expect(rows[0].name).toBe("Luis's island");
    expect(rows[0].address).toBe(DEDICATED_IP);
    expect(rows[0].tokenHash).toMatch(/^[0-9a-f]{64}$/);
    expect(rows[0].tokenHash).not.toContain(body.token);
    expect(rows[0].mods).toHaveLength(2);

    // Too soon: one heartbeat per 20 s per server.
    const early = await beat(dedicated({ id: body.id, token: body.token }));
    expect(early.statusCode).toBe(429);
    expect(Number(early.headers['retry-after'])).toBeGreaterThan(0);

    await age(body.id, 30);
    const later = await beat(dedicated({ id: body.id, token: body.token, players: 5 }));
    expect(later.statusCode).toBe(200);
    expect(later.json()).toEqual({ id: body.id, next: 60, listed: true, reason: null });

    await age(body.id, 30);
    const wrong = await beat(dedicated({ id: body.id, token: 'sotfm_srv_wrong' }));
    expect(wrong.statusCode).toBe(401);
    expect((wrong.json() as any).code).toBe('UNAUTHENTICATED');
  });

  it('validates the body', async () => {
    const cases: Array<[Record<string, unknown>, string]> = [
      [dedicated({ steamId: null }), 'steamId'],
      [dedicated({ queryPort: null }), 'queryPort'],
      [lobby({ lobbyId: null }), 'lobbyId'],
      [dedicated({ kind: 'listen' }), 'kind'],
      [dedicated({ players: 65 }), 'players'],
      [dedicated({ discord: 'https://evil.example/invite' }), 'discord'],
      [dedicated({ mods: [{ id: 'X', version: 'v'.repeat(33) }] }), 'mods'],
      [dedicated({ id: '0192f3a4-7c1e-7b9a-9e1d-2c4f6a8b0c1d', token: null }), 'token'],
    ];
    for (const [body, field] of cases) {
      const res = await beat(body, '198.51.100.200');
      // VALIDATION_FAILED is 422 everywhere in v2.
      expect(res.statusCode, field).toBe(422);
      expect((res.json() as any).code).toBe('VALIDATION_FAILED');
    }
    const empty = await beat(dedicated({ name: '<i></i>' }), '198.51.100.200');
    expect(empty.statusCode).toBe(422);
  });

  it('refuses bodies over 32 KB', async () => {
    const res = await beat(dedicated({ description: 'x'.repeat(40 * 1024) }), '198.51.100.201');
    expect(res.statusCode).toBe(413);
  });

  it('allows at most 10 active servers per IP', async () => {
    const ip = '198.51.100.50';
    for (let i = 0; i < 10; i++) expect((await beat(lobby({ name: `Lobby ${i}` }), ip)).statusCode).toBe(200);
    const eleventh = await beat(lobby({ name: 'Lobby 10' }), ip);
    expect(eleventh.statusCode).toBe(429);
    expect(eleventh.headers['retry-after']).toBeDefined();
  });
});

describe('GET /servers', () => {
  it('lists online servers with their mods matched to the catalog, cached 15 s at the edge', async () => {
    const created = (await beat(dedicated({ name: 'Catalog check' }), '192.0.2.10')).json() as any;
    const { res, body } = await list(`?q=${encodeURIComponent('Catalog check')}`);
    expect(res.headers['cloudflare-cdn-cache-control']).toContain('max-age=15');
    expect(body.meta).toEqual({ total: 1, page: 1, pages: 1 });
    const server = body.data[0];
    expect(server).toMatchObject({
      id: created.id,
      kind: 'dedicated',
      address: '192.0.2.10',
      gamePort: 8766,
      queryPort: 27016,
      steamId: '90071992547409920',
      lobbyId: null,
      featured: false,
      verified: false,
    });
    expect(server).not.toHaveProperty('ipHash');
    expect(server).not.toHaveProperty('token');
    expect(server.mods).toEqual([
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
      { id: 'NotOnTheSite', version: '0.1.0', onSite: false },
    ]);

    const single = await t.app.inject({ method: 'GET', url: `/api/v2/servers/${created.id}` });
    expect(single.statusCode).toBe(200);
    expect((single.json() as any).id).toBe(created.id);
  });

  it('marks versions that cannot be downloaded', async () => {
    await beat(dedicated({ name: 'Old version', mods: [{ id: 'Captives', version: '0.9.0' }] }), '192.0.2.11');
    const { body } = await list(`?q=${encodeURIComponent('Old version')}`);
    expect(body.data[0].mods[0]).toMatchObject({ id: 'Captives', onSite: true, versionAvailable: false });
  });

  it('never shows the address of a lobby', async () => {
    const created = (await beat(lobby({ name: 'Private lobby' }), '192.0.2.20')).json() as any;
    const { body } = await list('?kind=lobby&q=Private');
    const server = body.data.find((s: any) => s.id === created.id);
    expect(server).toMatchObject({
      kind: 'lobby',
      lobbyId: '109775241234567890',
      address: null,
      gamePort: null,
      queryPort: null,
      steamId: null,
    });
    const { rows } = await t.db.pool.query(`SELECT "address" FROM "game_servers" WHERE "id" = $1`, [created.id]);
    expect(rows[0].address).toBeNull();
  });

  it('filters by mod and sorts featured, verified, players, last heartbeat', async () => {
    const a = (
      await beat(dedicated({ name: 'Sort A', players: 1, mods: [{ id: 'SortMod', version: '1.0.0' }] }), '192.0.2.30')
    ).json() as any;
    const b = (
      await beat(dedicated({ name: 'Sort B', players: 7, mods: [{ id: 'SortMod', version: '1.0.0' }] }), '192.0.2.31')
    ).json() as any;
    const c = (
      await beat(dedicated({ name: 'Sort C', players: 2, mods: [{ id: 'SortMod', version: '1.0.0' }] }), '192.0.2.32')
    ).json() as any;
    await t.db.pool.query(`UPDATE "game_servers" SET "featured" = true WHERE "id" = $1`, [a.id]);
    await t.db.pool.query(`UPDATE "game_servers" SET "verified" = true WHERE "id" = $1`, [c.id]);
    const { body } = await list('?mod=SortMod');
    expect(body.data.map((s: any) => s.id)).toEqual([a.id, c.id, b.id]);
    const paged = await list('?mod=SortMod&limit=2&page=2');
    expect(paged.body.meta).toEqual({ total: 3, page: 2, pages: 2 });
    expect(paged.body.data.map((s: any) => s.id)).toEqual([b.id]);
  });

  it('drops servers 150 s after their last heartbeat and unlists those Steam cannot see', async () => {
    const quiet = (await beat(dedicated({ name: 'Quiet one' }), '192.0.2.40')).json() as any;
    await age(quiet.id, 200);
    expect((await list('?q=Quiet')).body.data).toEqual([]);
    expect((await t.app.inject({ method: 'GET', url: `/api/v2/servers/${quiet.id}` })).statusCode).toBe(404);

    const ghost = (await beat(dedicated({ name: 'Ghost server' }), '192.0.2.41')).json() as any;
    const ctx = systemCtx(
      { db: t.db.db, jobs: t.app.platform.jobs, log: silentLogger(), appSecret: t.env.APP_SECRET },
      'servers-test',
    );
    const nobody = async () => false;
    await verifyServers(ctx, nobody);
    expect((await list('?q=Ghost')).body.data).toHaveLength(1);
    await t.db.pool.query(`UPDATE "game_servers" SET "checkedAt" = now() - interval '11 minutes' WHERE "id" = $1`, [
      ghost.id,
    ]);
    await verifyServers(ctx, nobody);
    expect((await list('?q=Ghost')).body.data).toEqual([]);
    await age(ghost.id, 30);
    const answer = (
      await beat(dedicated({ id: ghost.id, token: ghost.token, name: 'Ghost server' }), '192.0.2.41')
    ).json() as any;
    expect(answer).toMatchObject({ listed: false, reason: 'not visible on Steam' });
  });
});

describe('DELETE /servers/{id}', () => {
  it('needs the server token and removes the server from the list at once', async () => {
    const created = (await beat(dedicated({ name: 'Leaving soon' }), '192.0.2.50')).json() as any;
    const url = `/api/v2/servers/${created.id}`;
    expect((await t.app.inject({ method: 'DELETE', url })).statusCode).toBe(401);
    const wrong = await t.app.inject({ method: 'DELETE', url, headers: { authorization: 'Bearer sotfm_srv_nope' } });
    expect(wrong.statusCode).toBe(401);
    const ok = await t.app.inject({ method: 'DELETE', url, headers: { authorization: `Bearer ${created.token}` } });
    expect(ok.statusCode).toBe(204);
    expect((await list('?q=Leaving')).body.data).toEqual([]);
  });
});

describe('admin', () => {
  it('features, hides and bans by IP hash; only admins', async () => {
    const created = (await beat(dedicated({ name: 'Moderated one' }), '192.0.2.60')).json() as any;
    const asUser = t.as({ userId: adminId, role: 'user' });
    const asAdmin = { ...t.as({ userId: adminId, role: 'admin' }), ...t.sameOrigin() };
    expect((await t.app.inject({ method: 'GET', url: '/api/v2/admin/servers', headers: asUser })).statusCode).toBe(403);

    const page = await t.app.inject({ method: 'GET', url: '/api/v2/admin/servers?q=Moderated', headers: asAdmin });
    expect(page.statusCode).toBe(200);
    const row = (page.json() as any).items[0];
    expect(row).toMatchObject({ id: created.id, online: true, listed: true, banned: false });
    expect(row.ipHash).toMatch(/^[0-9a-f]{64}$/);

    const hide = await t.app.inject({
      method: 'PATCH',
      url: `/api/v2/admin/servers/${created.id}`,
      headers: asAdmin,
      payload: { hidden: true },
    });
    expect(hide.statusCode).toBe(200);
    expect(hide.json()).toMatchObject({ hidden: true, listed: false, reason: 'hidden by moderation' });
    expect((await list('?q=Moderated')).body.data).toEqual([]);

    await t.app.inject({
      method: 'PATCH',
      url: `/api/v2/admin/servers/${created.id}`,
      headers: asAdmin,
      payload: { hidden: false },
    });
    const ban = await t.app.inject({
      method: 'POST',
      url: '/api/v2/admin/servers/bans',
      headers: asAdmin,
      payload: { ipHash: row.ipHash, reason: 'Spam' },
    });
    expect(ban.statusCode).toBe(204);
    expect((await list('?q=Moderated')).body.data).toEqual([]);
    const fresh = (await beat(dedicated({ name: 'Moderated again' }), '192.0.2.60')).json() as any;
    expect(fresh).toMatchObject({ listed: false, reason: 'hidden by moderation' });

    const bans = await t.app.inject({ method: 'GET', url: '/api/v2/admin/servers/bans', headers: asAdmin });
    expect((bans.json() as any).items[0]).toMatchObject({ ipHash: row.ipHash, reason: 'Spam', servers: 2 });
    const unban = await t.app.inject({
      method: 'DELETE',
      url: `/api/v2/admin/servers/bans/${row.ipHash}`,
      headers: asAdmin,
      payload: {},
    });
    expect(unban.statusCode).toBe(204);
    expect((await list('?q=Moderated')).body.data.length).toBeGreaterThan(0);
  });
});

describe('votes', () => {
  it('lets signed-in users upvote listed servers once and sort by votes', async () => {
    const liked = (await beat(dedicated({ name: 'Vote target' }), '192.0.2.70')).json() as any;
    const other = (await beat(dedicated({ name: 'Vote other', players: 8 }), '192.0.2.71')).json() as any;
    const voter = await f.user();
    const unverified = await f.user();
    const as = { ...t.as({ userId: voter.id }), ...t.sameOrigin() };
    const url = `/api/v2/servers/${liked.id}/vote`;

    expect((await t.app.inject({ method: 'PUT', url, headers: t.sameOrigin(), payload: {} })).statusCode).toBe(401);
    const blocked = await t.app.inject({
      method: 'PUT',
      url,
      headers: { ...t.as({ userId: unverified.id, emailVerified: false }), ...t.sameOrigin() },
      payload: {},
    });
    expect(blocked.statusCode).toBe(403);

    const first = await t.app.inject({ method: 'PUT', url, headers: as, payload: {} });
    expect(first.statusCode).toBe(200);
    expect(first.json()).toEqual({ voted: true, votes: 1 });
    const again = await t.app.inject({ method: 'PUT', url, headers: as, payload: {} });
    expect(again.json()).toEqual({ voted: true, votes: 1 });

    const lookup = await t.app.inject({
      method: 'GET',
      url: `/api/v2/me/server-votes/lookup?server=${liked.id}&server=${other.id}`,
      headers: as,
    });
    expect(lookup.json()).toEqual({ servers: [liked.id] });

    const byVotes = await list('?q=Vote&sort=votes');
    expect(byVotes.body.data.map((s: any) => [s.id, s.votes])).toEqual([
      [liked.id, 1],
      [other.id, 0],
    ]);
    const byPlayers = await list('?q=Vote&sort=players');
    expect(byPlayers.body.data[0].id).toBe(other.id);

    const removed = await t.app.inject({ method: 'DELETE', url, headers: as, payload: {} });
    expect(removed.json()).toEqual({ voted: false, votes: 0 });

    await age(liked.id, 200);
    expect((await t.app.inject({ method: 'PUT', url, headers: as, payload: {} })).statusCode).toBe(404);
  });
});
