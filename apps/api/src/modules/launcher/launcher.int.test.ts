// biome-ignore-all lint/suspicious/noExplicitAny: assertions walk JSON bodies
/**
 * SotF Mods Launcher telemetry against a real database: intake (lenient, idempotent, no IP),
 * crash reports by code, the desktop User-Agent counters, the admin dashboard and the 90-day purge.
 */
import { silentLogger, systemCtx } from '@sotf/core';
import { remindUnverified } from '@sotf/core/accounts/index';
import { dependencyFlags, rememberAssemblies } from '@sotf/core/inspection/index';
import { alertAuthors, purgeLauncherTelemetry, refreshModHealth } from '@sotf/core/launcher/index';
import { createFactories, type Factories } from '@sotf/db/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildTestApp, type TestApp } from '../../testing.ts';

let t: TestApp;
let f: Factories;
let adminId: number;

const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();

function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  return t.app.inject({
    method: 'POST',
    url,
    headers: { 'content-type': 'application/json', 'cf-connecting-ip': '198.51.100.9', ...headers },
    payload: JSON.stringify(body),
  });
}

const batch = (install: string, events: unknown[]) => ({
  install,
  launcher: '1.6.3',
  os: 'Windows 10.0.26100',
  lang: 'es',
  events,
});

beforeAll(async () => {
  t = await buildTestApp({
    env: { LAUNCHER_DEV_TOKEN: 'dev-secret-token' },
    rateLimits: {
      launcherTelemetry: { max: 1000, window: '1 minute' },
      launcherCrash: { max: 1000, window: '1 minute' },
    },
  });
  f = createFactories(t.db.db);
  adminId = (await f.user({ role: 'admin' } as any)).id;
}, 240_000);

afterAll(async () => {
  await t?.close();
});

describe('POST /launcher/telemetry', () => {
  it('stores known events once, drops the rest and answers 204', async () => {
    const events = [
      {
        t: 'start',
        at: minutesAgo(30),
        session: 's1',
        firstRun: true,
        profileKind: 'modpack',
        mods: [
          { id: 'BringThePrinter', v: '1.4.9', on: true },
          { id: 'Off', v: '1', on: false },
        ],
        readyMs: 950,
        secret: 'not kept',
      },
      { t: 'menu', at: minutesAgo(29), session: 's1', seconds: 42, choice: 'play', used: { 'page.mods': 3, x: 'no' } },
      { t: 'play', at: minutesAgo(1), session: 's1', minutes: 87 },
      { t: 'error', at: minutesAgo(2), session: 's1', where: 'join', reason: 'timeout' },
      { t: 'nope', at: minutesAgo(2), session: 's1' },
      { t: 'play', at: 'yesterday', session: 's1' },
      'not an object',
    ];
    const res = await post('/api/v2/launcher/telemetry', batch('inst-a', events));
    expect(res.statusCode).toBe(400); // a string inside `events` breaks the envelope
    const ok = await post('/api/v2/launcher/telemetry', batch('inst-a', events.slice(0, 6)));
    expect(ok.statusCode).toBe(204);
    expect((await post('/api/v2/launcher/telemetry', batch('inst-a', events.slice(0, 6)))).statusCode).toBe(204);

    const stored = await t.db.pool.query(
      `SELECT "type", "data" FROM "launcher_events" WHERE "install" = 'inst-a' ORDER BY "at"`,
    );
    expect(stored.rows.map((r) => r.type)).toEqual(['start', 'menu', 'error', 'play']);
    expect(stored.rows[0].data).not.toHaveProperty('secret');
    expect(stored.rows[1].data.used).toEqual({ 'page.mods': 3 });
    const install = await t.db.pool.query(`SELECT * FROM "launcher_installs" WHERE "install" = 'inst-a'`);
    expect(install.rows[0]).toMatchObject({ launcher: '1.6.3', lang: 'es' });
    expect(JSON.stringify(install.rows[0])).not.toContain('198.51.100.9');
  });

  it('rejects a body without install', async () => {
    expect((await post('/api/v2/launcher/telemetry', { events: [] })).statusCode).toBe(400);
  });
});

describe('POST /launcher/crash', () => {
  const report = {
    code: 'sml-7kq2-m4xd',
    install: 'inst-a',
    kind: 'crash',
    launcher: '1.6.3',
    errorCount: 3,
    firstError: 'NullReferenceException',
    suspects: ['BringThePrinter', 'BringThePrinter'],
    mods: [{ id: 'BringThePrinter', v: '1.4.9', on: true }],
    logs: { errors: 'line 1\nline 2', game: 'g', unityCrash: '' },
  };

  it('stores the report by code, updates it from the same install only', async () => {
    const first = await post('/api/v2/launcher/crash', report);
    expect(first.body).toBe('');
    expect(first.statusCode).toBe(204);
    expect((await post('/api/v2/launcher/crash', { ...report, errorCount: 5 })).statusCode).toBe(204);
    expect((await post('/api/v2/launcher/crash', { ...report, install: 'other', errorCount: 9 })).statusCode).toBe(204);
    const row = (await t.db.pool.query(`SELECT * FROM "launcher_crash_reports"`)).rows;
    expect(row).toHaveLength(1);
    expect(row[0]).toMatchObject({
      code: 'SML-7KQ2-M4XD',
      errorCount: 5,
      install: 'inst-a',
      suspects: ['BringThePrinter'],
    });
    expect((await post('/api/v2/launcher/crash', { ...report, code: 'nope' })).statusCode).toBe(400);
  });
});

describe('desktop User-Agents', () => {
  it('counts the installer apart from the launcher', async () => {
    await t.app.inject({
      method: 'GET',
      url: '/api/v2/servers',
      headers: { 'user-agent': 'SotfModsLauncherSetup/1.0.0' },
    });
    await t.app.inject({ method: 'GET', url: '/api/v2/servers', headers: { 'user-agent': 'SotfModsLauncher/1.6.3' } });
    await new Promise((resolve) => setTimeout(resolve, 300));
    const rows = await t.db.pool.query(
      `SELECT "kind", "props" FROM "AnalyticsEvent" WHERE "kind" IN ('launcher_setup', 'manager_active') ORDER BY "kind"`,
    );
    expect(rows.rows).toEqual([
      { kind: 'launcher_setup', props: { version: '1.0.0' } },
      { kind: 'manager_active', props: { version: '1.6.3', app: 'launcher' } },
    ]);
  });
});

describe('admin', () => {
  it('shows the dashboard and a report by code; only admins', async () => {
    const asUser = t.as({ userId: adminId, role: 'user' });
    const asAdmin = t.as({ userId: adminId, role: 'admin' });
    expect((await t.app.inject({ method: 'GET', url: '/api/v2/admin/launcher', headers: asUser })).statusCode).toBe(
      403,
    );
    const res = await t.app.inject({ method: 'GET', url: '/api/v2/admin/launcher?range=7d', headers: asAdmin });
    expect(res.statusCode).toBe(200);
    const body = res.json() as any;
    expect(body.days).toHaveLength(7);
    expect(body.totals).toMatchObject({
      installs: 1,
      newInstalls: 1,
      active1d: 1,
      sessions: 1,
      crashes: 1,
      errors: 1,
      setups: 1,
    });
    expect(body.usage).toMatchObject({ menuSecondsMedian: 42, playMinutesMedian: 87, readyMsMedian: 950 });
    expect(body.mods).toEqual(
      expect.arrayContaining([
        { id: 'BringThePrinter', installs: 1, enabled: 1 },
        { id: 'Off', installs: 1, enabled: 0 },
      ]),
    );
    expect(body.breakdowns.used).toEqual([{ key: 'page.mods', count: 3, installs: 1 }]);
    expect(body.breakdowns.version).toEqual([{ key: '1.6.3', count: 1, installs: 1 }]);
    expect(body.errors[0]).toMatchObject({ where: 'join', reason: 'timeout', count: 1, installs: 1 });
    expect(body.suspects).toEqual([{ mod: 'BringThePrinter', crashes: 1, errorReports: 0, installs: 1 }]);
    expect(body.totals.errorReports).toBe(0);

    // One launcher version: everything but the version list is narrowed.
    const other = (
      await t.app.inject({ method: 'GET', url: '/api/v2/admin/launcher?range=7d&launcher=9.9.9', headers: asAdmin })
    ).json() as any;
    expect(other.launcher).toBe('9.9.9');
    expect(other.totals).toMatchObject({ installs: 0, sessions: 0, crashes: 0, errors: 0 });
    expect(other.breakdowns.version).toEqual([{ key: '1.6.3', count: 1, installs: 1 }]);
    const same = (
      await t.app.inject({ method: 'GET', url: '/api/v2/admin/launcher?range=7d&launcher=1.6.3', headers: asAdmin })
    ).json() as any;
    expect(same.totals).toMatchObject({ installs: 1, sessions: 1, crashes: 1, errors: 1 });

    const crash = await t.app.inject({
      method: 'GET',
      url: '/api/v2/admin/launcher/crashes/sml-7kq2-m4xd',
      headers: asAdmin,
    });
    expect(crash.statusCode).toBe(200);
    expect((crash.json() as any).logs).toEqual({ errors: 'line 1\nline 2', game: 'g', unityCrash: '' });
    const missing = await t.app.inject({
      method: 'GET',
      url: '/api/v2/admin/launcher/crashes/SML-0000-0000',
      headers: asAdmin,
    });
    expect(missing.statusCode).toBe(404);
  });
});

describe('launcher developer access', () => {
  const dev = { authorization: 'Bearer dev-secret-token' };

  it('needs the shared secret', async () => {
    for (const url of ['/stats', '/errors', '/crashes', '/crashes/SML-7KQ2-M4XD']) {
      const path = `/api/v2/launcher/dev${url}`;
      expect((await t.app.inject({ method: 'GET', url: path })).statusCode).toBe(401);
      const wrong = await t.app.inject({ method: 'GET', url: path, headers: { authorization: 'Bearer nope' } });
      expect(wrong.statusCode).toBe(401);
      expect((await t.app.inject({ method: 'GET', url: path, headers: dev })).statusCode).toBe(200);
    }
  });

  it('groups errors and crash reports and gives the logs', async () => {
    const errors = (
      await t.app.inject({ method: 'GET', url: '/api/v2/launcher/dev/errors?where=join&q=time', headers: dev })
    ).json() as any;
    expect(errors.groups).toEqual([
      expect.objectContaining({ where: 'join', reason: 'timeout', count: 1, installs: 1, versions: ['1.6.3'] }),
    ]);
    expect(errors.items[0]).toMatchObject({ install: 'inst-a', where: 'join', reason: 'timeout' });
    const none = (
      await t.app.inject({ method: 'GET', url: '/api/v2/launcher/dev/errors?where=mods', headers: dev })
    ).json() as any;
    expect(none.groups).toEqual([]);

    const crashes = (
      await t.app.inject({
        method: 'GET',
        url: '/api/v2/launcher/dev/crashes?suspect=BringThePrinter&q=nullref',
        headers: dev,
      })
    ).json() as any;
    expect(crashes.total).toBe(1);
    expect(crashes.firstErrors[0]).toMatchObject({
      firstError: 'NullReferenceException',
      count: 1,
      codes: ['SML-7KQ2-M4XD'],
    });
    expect(crashes.items[0]).toMatchObject({ code: 'SML-7KQ2-M4XD', install: 'inst-a' });
    expect(
      (
        (
          await t.app.inject({ method: 'GET', url: '/api/v2/launcher/dev/crashes?kind=errors', headers: dev })
        ).json() as any
      ).total,
    ).toBe(0);

    const one = (
      await t.app.inject({ method: 'GET', url: '/api/v2/launcher/dev/crashes/SML-7KQ2-M4XD', headers: dev })
    ).json() as any;
    expect(one.logs.errors).toBe('line 1\nline 2');
  });
});

describe('mod health', () => {
  const ctx = () =>
    systemCtx(
      { db: t.db.db, jobs: t.app.platform.jobs, log: silentLogger(), appSecret: t.env.APP_SECRET },
      'health-test',
    );

  it('counts players of the latest version, shows the good sign and tells the author about the bad one', async () => {
    const author = await f.user({} as any);
    const make = async (manifestId: string) => {
      const row = await f.mod({
        userId: author.id,
        manifestId,
        name: manifestId,
        slug: manifestId.toLowerCase(),
      } as any);
      await f.modVersion({ modId: row.id, version: '2.0.0', isLatest: true });
      await t.db.pool.query(`UPDATE "Mod" SET "latestVersion" = '2.0.0' WHERE "id" = $1`, [row.id]);
      // The launcher reports the DLL name, which is not always the manifest id.
      await t.db.pool.query(`INSERT INTO "mod_assemblies" VALUES ($1, $2)`, [`${manifestId}dll`.toLowerCase(), row.id]);
      return row.id;
    };
    const good = await make('GoodMod');
    const bad = await make('BadMod');
    for (let i = 0; i < 24; i++) {
      const mods = [
        { id: 'GoodModDll', v: '2.0.0', on: true },
        { id: 'BadModDll', v: i < 20 ? '2.0.0' : '1.0.0', on: true },
      ];
      await post(
        '/api/v2/launcher/telemetry',
        batch(`pc-${i}`, [{ t: 'start', at: minutesAgo(5), session: 'h', mods }]),
        {
          'cf-connecting-ip': `198.51.100.${100 + i}`,
        },
      );
      // Old versions of the mod do not count, whatever they report.
      if (i < 6 || i > 20) {
        await post(
          '/api/v2/launcher/crash',
          {
            code: `SML-HLTH-${1000 + i}`,
            install: `pc-${i}`,
            kind: 'errors',
            firstError: 'Something else first',
            suspects: ['BadModDll'],
            mods,
            logs: {
              errors:
                'Errors logged by the game\n\n### 21:53:17\nOther: not yours\n   at OtherMod.Thing()\n\n### 21:53:18\nSystem.NullReferenceException: boom\n   at BadModDll.Main.OnGameStart()',
            },
          },
          { 'cf-connecting-ip': `198.51.100.${100 + i}` },
        );
      }
    }
    expect((await refreshModHealth(ctx())).mods).toBeGreaterThanOrEqual(2);
    t.app.platform.caches.invalidate('*');
    const detail = async (id: number) =>
      (await t.app.inject({ method: 'GET', url: `/api/v2/mods/${id}` })).json() as any;
    expect((await detail(good)).launcherHealth).toEqual({ players: 24, fine: 24 });
    expect((await detail(bad)).launcherHealth).toBeNull();

    const asAuthor = t.as({ userId: author.id, role: 'user' });
    const url = `/api/v2/studio/mods/${bad}/errors`;
    const errors = (await t.app.inject({ method: 'GET', url, headers: asAuthor })).json() as any;
    expect(errors).toMatchObject({ players: 20, affected: 6 });
    expect(errors.errors[0]).toMatchObject({
      message: 'System.NullReferenceException: boom',
      reports: 6,
      players: 6,
    });
    expect(errors.errors[0].stack).not.toContain('OtherMod');
    const stranger = t.as({ userId: (await f.user({} as any)).id, role: 'user' });
    expect((await t.app.inject({ method: 'GET', url, headers: stranger })).statusCode).toBe(403);

    // Once a week per mod, however often the job runs.
    await alertAuthors(ctx());
    await alertAuthors(ctx());
    const signals = await t.db.pool.query(
      `SELECT "type", "targetId" FROM "Notification" WHERE "userId" = $1 AND "type" = 'mod.player_errors'`,
      [author.id],
    );
    expect(signals.rows).toEqual([{ type: 'mod.player_errors', targetId: bad }]);
    await t.db.pool.query(`DELETE FROM "launcher_events" WHERE "install" LIKE 'pc-%'`);
    await t.db.pool.query(`DELETE FROM "launcher_crash_reports" WHERE "install" LIKE 'pc-%'`);
    await t.db.pool.query(`DELETE FROM "launcher_installs" WHERE "install" LIKE 'pc-%'`);
  }, 120_000);
});

describe('undeclared dependencies', () => {
  it('names the mod of the site a DLL uses, unless it is declared, inside the zip or ambiguous', async () => {
    const author = await f.user({} as any);
    const library = await f.mod({ userId: author.id, manifestId: 'AxLib', name: 'AxLib', slug: 'axlib' } as any);
    await rememberAssemblies(t.db.db, library.id, ['AxLib.Core', 'axlib.core']);
    const ctx = systemCtx(
      { db: t.db.db, jobs: t.app.platform.jobs, log: silentLogger(), appSecret: t.env.APP_SECRET },
      'deps',
    );
    const assemblies = [
      {
        path: 'Mods/MyMod.dll',
        assembly: {
          name: 'MyMod',
          version: '1.0.0.0',
          references: ['RedLoader', 'AxLib.Core'],
          typeUses: [],
          memberUses: [],
          types: [],
        },
      },
    ];
    const base = { assemblies, paths: ['Mods/MyMod.dll'], manifestId: 'MyMod', declared: [] as string[] };
    expect(await dependencyFlags(ctx, base)).toEqual([
      { code: 'dependency_undeclared', severity: 'notice', path: 'Mods/MyMod.dll', detail: 'AxLib' },
    ]);
    expect(await dependencyFlags(ctx, { ...base, declared: ['axlib'] })).toEqual([]);
    expect(await dependencyFlags(ctx, { ...base, paths: ['Mods/MyMod.dll', 'Mods/MyMod/AxLib.Core.dll'] })).toEqual([]);
    const fork = await f.mod({
      userId: author.id,
      manifestId: 'AxLibFork',
      name: 'AxLibFork',
      slug: 'axlibfork',
    } as any);
    await rememberAssemblies(t.db.db, fork.id, ['AxLib.Core']);
    expect(await dependencyFlags(ctx, base)).toEqual([]);
  });
});

describe('verification reminder', () => {
  it('sends one more link to an account that is a day old, once', async () => {
    const ctx = systemCtx(
      { db: t.db.db, jobs: t.app.platform.jobs, log: silentLogger(), appSecret: t.env.APP_SECRET },
      'verify',
    );
    const ids: number[] = [];
    for (const hours of [2, 24, 24, 400]) {
      const { id } = await f.user({} as any);
      ids.push(id);
      await t.db.pool.query(
        `UPDATE "User" SET "createdAt" = now() - make_interval(hours => $2), "emailVerifiedAt" = NULL WHERE "id" = $1`,
        [id, hours],
      );
    }
    await t.db.pool.query(`UPDATE "User" SET "emailVerifiedAt" = now() WHERE "id" = $1`, [ids[2]]);
    await remindUnverified(ctx, 'https://sotf-mods.com');
    expect((await remindUnverified(ctx, 'https://sotf-mods.com')).sent).toBe(0);
    const sent = await t.db.pool.query(
      `SELECT "userId" FROM "EmailOutbox" WHERE "template" = 'auth.verify_email' AND "userId" = ANY($1)`,
      [ids],
    );
    expect(sent.rows).toEqual([{ userId: ids[1] }]);
  });
});

describe('cleanup.launcher', () => {
  it('deletes data older than 90 days', async () => {
    await t.db.pool.query(`UPDATE "launcher_events" SET "at" = now() - interval '91 days'`);
    await t.db.pool.query(`UPDATE "launcher_crash_reports" SET "updatedAt" = now() - interval '91 days'`);
    await t.db.pool.query(`UPDATE "launcher_installs" SET "lastSeen" = now() - interval '91 days'`);
    const result = await purgeLauncherTelemetry(
      systemCtx(
        { db: t.db.db, jobs: t.app.platform.jobs, log: silentLogger(), appSecret: t.env.APP_SECRET },
        'launcher-test',
      ),
    );
    expect(result).toEqual({ events: 4, crashes: 1, installs: 1 });
  });
});
