/**
 * Admin «Launcher» dashboard (`GET /admin/launcher`, `GET /admin/launcher/crashes/{code}`): read
 * straight from the telemetry tables (90 days at most, so no rollup). Days are UTC.
 */

import { OUTDATED_TAG_SLUG } from '@sotf/contracts/common';
import type {
  LAUNCHER_RANGES,
  LauncherCrashDTO,
  LauncherDevCrashesDTO,
  LauncherDevErrorsDTO,
  LauncherStatsDTO,
} from '@sotf/contracts/launcher';
import { modPath } from '@sotf/contracts/seo';
import { sql } from 'drizzle-orm';
import type { z } from 'zod';
import { utcDay } from '../kernel/clock.ts';
import type { Ctx } from '../kernel/context.ts';
import { errors } from '../kernel/errors.ts';

type Stats = z.infer<typeof LauncherStatsDTO>;
type Crash = z.infer<typeof LauncherCrashDTO>;
type Range = (typeof LAUNCHER_RANGES)[number];
type Row = { key: string; count: number; installs: number };

const DAY_MS = 86_400_000;
const RANGE_DAYS: Record<Range, number> = { '7d': 7, '30d': 30, '90d': 90 };

const n = (value: unknown): number => Number(value ?? 0) || 0;
const round = (value: unknown, digits = 1): number => Math.round(n(value) * 10 ** digits) / 10 ** digits;
const iso = (value: unknown): string => new Date(value as string | Date).toISOString();

async function rows<T extends Record<string, unknown>>(ctx: Ctx, query: ReturnType<typeof sql>): Promise<T[]> {
  return (await ctx.db.execute<T>(query)).rows as T[];
}

function asRows(list: { key: unknown; count: unknown; installs: unknown }[]): Row[] {
  return list.map((r) => ({ key: String(r.key ?? '?'), count: n(r.count), installs: n(r.installs) }));
}

/**
 * `launcher` narrows everything to one launcher version (events and reports carry the version
 * that sent them; installs their latest one). The version list itself and the installer runs
 * are never narrowed.
 */
export async function launcherStats(ctx: Ctx, range: Range, launcher?: string): Promise<Stats> {
  const v = launcher ? sql` AND "launcher" = ${launcher}` : sql``;
  const ve = launcher ? sql` AND e."launcher" = ${launcher}` : sql``;
  const now = ctx.clock.now();
  const days = RANGE_DAYS[range];
  const to = utcDay(now);
  const from = utcDay(new Date(now.getTime() - (days - 1) * DAY_MS));
  const since = new Date(`${from}T00:00:00.000Z`);
  const ago = (d: number) => new Date(now.getTime() - d * DAY_MS);

  const [series, totalsRow, usageRow] = await Promise.all([
    rows<Record<string, unknown>>(
      ctx,
      sql`
      WITH d AS (SELECT generate_series(${from}::date, ${to}::date, interval '1 day')::date AS day),
      ev AS (
        SELECT ("at" AT TIME ZONE 'UTC')::date AS day,
               count(DISTINCT "install") AS active,
               count(DISTINCT "install" || '|' || "session") FILTER (WHERE "type" = 'start') AS sessions,
               coalesce(sum(("data"->>'minutes')::numeric) FILTER (WHERE "type" = 'play'), 0) / 60 AS play_hours,
               count(*) FILTER (WHERE "type" = 'error') AS errors
          FROM "launcher_events" WHERE "at" >= ${since}${v} GROUP BY 1),
      ni AS (SELECT ("firstSeen" AT TIME ZONE 'UTC')::date AS day, count(*) AS c
               FROM "launcher_installs" WHERE "firstSeen" >= ${since}${v} GROUP BY 1),
      cr AS (SELECT ("createdAt" AT TIME ZONE 'UTC')::date AS day,
                    count(*) FILTER (WHERE "kind" = 'crash') AS c, count(*) FILTER (WHERE "kind" <> 'crash') AS r
               FROM "launcher_crash_reports" WHERE "createdAt" >= ${since}${v} GROUP BY 1),
      su AS (SELECT ("ts" AT TIME ZONE 'UTC')::date AS day, count(DISTINCT "visitorHash") AS c
               FROM "AnalyticsEvent" WHERE "kind" = 'launcher_setup' AND "ts" >= ${since} GROUP BY 1)
      SELECT to_char(d.day, 'YYYY-MM-DD') AS day, coalesce(ev.active, 0) AS active,
             coalesce(ev.sessions, 0) AS sessions, coalesce(ev.play_hours, 0) AS play_hours,
             coalesce(ev.errors, 0) AS errors, coalesce(ni.c, 0) AS new_installs,
             coalesce(cr.c, 0) AS crashes, coalesce(cr.r, 0) AS error_reports, coalesce(su.c, 0) AS setups
        FROM d LEFT JOIN ev USING (day) LEFT JOIN ni USING (day) LEFT JOIN cr USING (day) LEFT JOIN su USING (day)
       ORDER BY d.day`,
    ),
    rows<Record<string, unknown>>(
      ctx,
      sql`
      SELECT (SELECT count(*) FROM "launcher_installs" WHERE true${v}) AS installs,
             (SELECT count(*) FROM "launcher_installs" WHERE "firstSeen" >= ${since}${v}) AS new_installs,
             (SELECT count(DISTINCT "install") FROM "launcher_events" WHERE "at" >= ${ago(1)}${v}) AS active1d,
             (SELECT count(DISTINCT "install") FROM "launcher_events" WHERE "at" >= ${ago(7)}${v}) AS active7d,
             (SELECT count(DISTINCT "install") FROM "launcher_events" WHERE "at" >= ${ago(30)}${v}) AS active30d,
             (SELECT count(*) FROM "launcher_crash_reports" WHERE "kind" = 'crash' AND "createdAt" >= ${since}${v}) AS crashes,
             (SELECT count(*) FROM "launcher_crash_reports" WHERE "kind" <> 'crash' AND "createdAt" >= ${since}${v}) AS error_reports`,
    ),
    rows<Record<string, unknown>>(
      ctx,
      sql`
      SELECT count(DISTINCT "install") AS installs,
             count(DISTINCT "install" || '|' || "session") FILTER (WHERE "type" = 'start') AS sessions,
             percentile_cont(0.5) WITHIN GROUP (ORDER BY ("data"->>'seconds')::numeric)
               FILTER (WHERE "type" = 'menu' AND "data" ? 'seconds') AS menu_median,
             percentile_cont(0.5) WITHIN GROUP (ORDER BY ("data"->>'minutes')::numeric)
               FILTER (WHERE "type" = 'play' AND "data" ? 'minutes') AS play_median,
             avg(("data"->>'minutes')::numeric) FILTER (WHERE "type" = 'play' AND "data" ? 'minutes') AS play_avg,
             percentile_cont(0.5) WITHIN GROUP (ORDER BY ("data"->>'readyMs')::numeric)
               FILTER (WHERE "type" = 'start' AND "data" ? 'readyMs') AS ready_median
        FROM "launcher_events" WHERE "at" >= ${since}${v}`,
    ),
  ]);

  const installDim = (column: 'launcher' | 'os' | 'lang') =>
    rows<{ key: unknown; count: unknown; installs: unknown }>(
      ctx,
      sql`SELECT coalesce(${sql.identifier(column)}, '?') AS key, count(*) AS count, count(*) AS installs
            FROM "launcher_installs" WHERE "lastSeen" >= ${since}${column === 'launcher' ? sql`` : v}
           GROUP BY 1 ORDER BY 2 DESC LIMIT 30`,
    );
  const eventDim = (type: string, field: string) =>
    rows<{ key: unknown; count: unknown; installs: unknown }>(
      ctx,
      sql`SELECT coalesce("data"->>${field}, '?') AS key, count(*) AS count, count(DISTINCT "install") AS installs
            FROM "launcher_events" WHERE "type" = ${type} AND "at" >= ${since}${v}
           GROUP BY 1 ORDER BY 2 DESC LIMIT 30`,
    );

  const [version, os, lang, profileKind, choice, frequency, used, mods, errorRows, suspects, crashes, failing] =
    await Promise.all([
      installDim('launcher'),
      installDim('os'),
      installDim('lang'),
      eventDim('start', 'profileKind'),
      eventDim('menu', 'choice'),
      rows<{ key: unknown; count: unknown; installs: unknown }>(
        ctx,
        sql`
      WITH per AS (SELECT "install", count(DISTINCT ("at" AT TIME ZONE 'UTC')::date) AS d
                     FROM "launcher_events" WHERE "at" >= ${since}${v} GROUP BY 1)
      SELECT CASE WHEN d = 1 THEN '1' WHEN d <= 3 THEN '2-3' WHEN d <= 7 THEN '4-7'
                  WHEN d <= 14 THEN '8-14' ELSE '15+' END AS key,
             count(*) AS count, count(*) AS installs, min(d) AS o
        FROM per GROUP BY 1 ORDER BY o`,
      ),
      rows<{ key: unknown; count: unknown; installs: unknown }>(
        ctx,
        sql`
      SELECT u.key AS key, sum(u.value::numeric) AS count, count(DISTINCT e."install") AS installs
        FROM "launcher_events" e, jsonb_each_text(e."data"->'used') u
       WHERE e."type" = 'menu' AND e."at" >= ${since}${ve} AND jsonb_typeof(e."data"->'used') = 'object'
       GROUP BY 1 ORDER BY 2 DESC LIMIT 60`,
      ),
      rows<{ id: unknown; installs: unknown; enabled: unknown }>(
        ctx,
        sql`
      WITH latest AS (
        SELECT DISTINCT ON ("install") "install", "data"->'mods' AS mods
          FROM "launcher_events"
         WHERE "type" = 'start' AND "at" >= ${since}${v} AND jsonb_typeof("data"->'mods') = 'array'
         ORDER BY "install", "at" DESC)
      SELECT m->>'id' AS id, count(DISTINCT l."install") AS installs,
             count(DISTINCT l."install") FILTER (WHERE (m->>'on')::boolean IS NOT FALSE) AS enabled
        FROM latest l, jsonb_array_elements(l.mods) m
       WHERE m->>'id' IS NOT NULL
       GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT 50`,
      ),
      rows<Record<string, unknown>>(
        ctx,
        sql`
      SELECT coalesce("data"->>'where', 'unknown') AS "where", coalesce("data"->>'reason', 'unknown') AS reason,
             count(*) AS count, count(DISTINCT "install") AS installs, max("at") AS last_at
        FROM "launcher_events" WHERE "type" = 'error' AND "at" >= ${since}${v}
       GROUP BY 1, 2 ORDER BY 3 DESC LIMIT 100`,
      ),
      rows<Record<string, unknown>>(
        ctx,
        sql`
      SELECT s AS mod, count(*) FILTER (WHERE "kind" = 'crash') AS crashes,
             count(*) FILTER (WHERE "kind" <> 'crash') AS error_reports, count(DISTINCT "install") AS installs
        FROM "launcher_crash_reports", unnest("suspects") s
       WHERE "createdAt" >= ${since}${v} GROUP BY 1 ORDER BY count(*) DESC LIMIT 50`,
      ),
      rows<Record<string, unknown>>(
        ctx,
        sql`
      SELECT "code", "kind", "createdAt", "launcher", "profileKind", "errorCount", "firstError", "suspects"
        FROM "launcher_crash_reports" WHERE true${v} ORDER BY "createdAt" DESC LIMIT 50`,
      ),
      rows<Record<string, unknown>>(
        ctx,
        sql`
      SELECT s."modId", m."name", m."slug", m."type", u."slug" AS handle, s."installs", s."affected",
             EXISTS (SELECT 1 FROM "_ModToTag" x JOIN "Tag" t ON t."id" = x."B"
                      WHERE x."A" = m."id" AND t."slug" = ${OUTDATED_TAG_SLUG}) AS outdated
        FROM "mod_launcher_stats" s JOIN "Mod" m ON m."id" = s."modId" JOIN "User" u ON u."id" = m."userId"
       WHERE m."status" = 'published' AND s."affected" >= 3 AND s."affected" * 10 >= s."installs"
       ORDER BY s."affected"::float8 / s."installs" DESC, s."affected" DESC LIMIT 30`,
      ),
    ]);

  const t = totalsRow[0] ?? {};
  const u = usageRow[0] ?? {};
  const dayRows = series.map((r) => ({
    day: String(r.day),
    active: n(r.active),
    newInstalls: n(r.new_installs),
    sessions: n(r.sessions),
    setups: n(r.setups),
    playHours: round(r.play_hours),
    errors: n(r.errors),
    crashes: n(r.crashes),
    errorReports: n(r.error_reports),
  }));
  const sum = (key: 'sessions' | 'setups' | 'errors' | 'playHours') => dayRows.reduce((acc, d) => acc + d[key], 0);
  const activeInRange = n(u.installs);

  return {
    range,
    launcher: launcher ?? null,
    from,
    to,
    totals: {
      installs: n(t.installs),
      newInstalls: n(t.new_installs),
      active1d: n(t.active1d),
      active7d: n(t.active7d),
      active30d: n(t.active30d),
      setups: sum('setups'),
      sessions: sum('sessions'),
      playHours: round(sum('playHours')),
      crashes: n(t.crashes),
      errorReports: n(t.error_reports),
      errors: sum('errors'),
    },
    usage: {
      sessionsPerInstall: activeInRange > 0 ? round(n(u.sessions) / activeInRange) : 0,
      menuSecondsMedian: round(u.menu_median, 0),
      playMinutesMedian: round(u.play_median, 0),
      playMinutesAvg: round(u.play_avg),
      readyMsMedian: round(u.ready_median, 0),
    },
    days: dayRows,
    breakdowns: {
      version: asRows(version),
      os: asRows(os),
      lang: asRows(lang),
      profileKind: asRows(profileKind),
      choice: asRows(choice),
      frequency: asRows(frequency),
      used: asRows(used),
    },
    mods: mods.map((r) => ({ id: String(r.id), installs: n(r.installs), enabled: n(r.enabled) })),
    errors: errorRows.map((r) => ({
      where: String(r.where),
      reason: String(r.reason),
      count: n(r.count),
      installs: n(r.installs),
      lastAt: iso(r.last_at),
    })),
    suspects: suspects.map((r) => ({
      mod: String(r.mod),
      crashes: n(r.crashes),
      errorReports: n(r.error_reports),
      installs: n(r.installs),
    })),
    failing: failing.map((r) => ({
      modId: n(r.modId),
      name: String(r.name),
      path: modPath(r.type === 'Build' ? 'build' : 'mod', String(r.handle), String(r.slug)),
      installs: n(r.installs),
      affected: n(r.affected),
      outdated: r.outdated === true,
    })),
    crashes: crashes.map((r) => crashSummary(r)),
    updatedAt: now.toISOString(),
  };
}

function crashSummary(r: Record<string, unknown>) {
  return {
    code: String(r.code),
    kind: String(r.kind),
    createdAt: iso(r.createdAt),
    launcher: (r.launcher as string | null) ?? null,
    profileKind: (r.profileKind as string | null) ?? null,
    errorCount: n(r.errorCount),
    firstError: (r.firstError as string | null) ?? null,
    suspects: Array.isArray(r.suspects) ? (r.suspects as string[]) : [],
  };
}

export async function launcherCrash(ctx: Ctx, code: string): Promise<Crash> {
  const [row] = await rows<Record<string, unknown>>(
    ctx,
    sql`
    SELECT c.*, (SELECT count(*) FROM "launcher_crash_reports" o
                  WHERE o."install" = c."install" AND o."code" <> c."code") AS other_reports
      FROM "launcher_crash_reports" c WHERE c."code" = ${code.toUpperCase()}`,
  );
  if (!row) throw errors.notFound('Crash report');
  const logs = (row.logs ?? {}) as Record<string, unknown>;
  const mods = Array.isArray(row.mods) ? (row.mods as Record<string, unknown>[]) : [];
  return {
    ...crashSummary(row),
    install: (row.install as string | null) ?? null,
    os: (row.os as string | null) ?? null,
    updatedAt: iso(row.updatedAt),
    mods: mods.map((m) => ({ id: String(m.id), v: typeof m.v === 'string' ? m.v : null, on: m.on !== false })),
    logs: {
      errors: typeof logs.errors === 'string' ? logs.errors : '',
      game: typeof logs.game === 'string' ? logs.game : '',
      unityCrash: typeof logs.unityCrash === 'string' ? logs.unityCrash : '',
    },
    otherReports: n(row.other_reports),
  };
}

// ── Launcher developer access ─────────────────────────────────────────────────────────────────

type DevCrashes = z.infer<typeof LauncherDevCrashesDTO>;
type DevErrors = z.infer<typeof LauncherDevErrorsDTO>;

function sinceOf(ctx: Ctx, range: Range): Date {
  return new Date(ctx.clock.now().getTime() - RANGE_DAYS[range] * DAY_MS);
}

const like = (text: string) => `%${text.replace(/[\\%_]/g, (ch) => `\\${ch}`)}%`;

export interface DevErrorsQuery {
  range: Range;
  where?: string | undefined;
  q?: string | undefined;
  launcher?: string | undefined;
  limit: number;
}

/** `GET /launcher/dev/errors`: error events grouped by place and reason, and the newest ones. */
export async function launcherDevErrors(ctx: Ctx, query: DevErrorsQuery): Promise<DevErrors> {
  const conditions = [sql`"type" = 'error'`, sql`"at" >= ${sinceOf(ctx, query.range)}`];
  if (query.where) conditions.push(sql`"data"->>'where' = ${query.where}`);
  if (query.q) conditions.push(sql`"data"->>'reason' ILIKE ${like(query.q)}`);
  if (query.launcher) conditions.push(sql`"launcher" = ${query.launcher}`);
  const filter = sql.join(conditions, sql` AND `);
  const [groups, items] = await Promise.all([
    rows<Record<string, unknown>>(
      ctx,
      sql`
      SELECT coalesce("data"->>'where', 'unknown') AS "where", coalesce("data"->>'reason', 'unknown') AS reason,
             count(*) AS count, count(DISTINCT "install") AS installs, min("at") AS first_at, max("at") AS last_at,
             array_remove(array_agg(DISTINCT "launcher"), NULL) AS versions
        FROM "launcher_events" WHERE ${filter}
       GROUP BY 1, 2 ORDER BY 3 DESC, 6 DESC LIMIT 200`,
    ),
    rows<Record<string, unknown>>(
      ctx,
      sql`
      SELECT "at", "install", "session", "launcher", coalesce("data"->>'where', 'unknown') AS "where",
             coalesce("data"->>'reason', 'unknown') AS reason
        FROM "launcher_events" WHERE ${filter} ORDER BY "at" DESC LIMIT ${query.limit}`,
    ),
  ]);
  return {
    range: query.range,
    groups: groups.map((r) => ({
      where: String(r.where),
      reason: String(r.reason),
      count: n(r.count),
      installs: n(r.installs),
      firstAt: iso(r.first_at),
      lastAt: iso(r.last_at),
      versions: Array.isArray(r.versions) ? (r.versions as string[]) : [],
    })),
    items: items.map((r) => ({
      at: iso(r.at),
      install: String(r.install),
      session: String(r.session ?? ''),
      launcher: (r.launcher as string | null) ?? null,
      where: String(r.where),
      reason: String(r.reason),
    })),
  };
}

export interface DevCrashesQuery {
  range: Range;
  kind?: 'crash' | 'errors' | undefined;
  suspect?: string | undefined;
  q?: string | undefined;
  launcher?: string | undefined;
  limit: number;
}

/** `GET /launcher/dev/crashes`: reports grouped by first error and by suspect mod, and the newest ones. */
export async function launcherDevCrashes(ctx: Ctx, query: DevCrashesQuery): Promise<DevCrashes> {
  const conditions = [sql`"createdAt" >= ${sinceOf(ctx, query.range)}`];
  if (query.kind) conditions.push(sql`"kind" = ${query.kind}`);
  if (query.suspect) conditions.push(sql`${query.suspect} = ANY("suspects")`);
  if (query.q) conditions.push(sql`"firstError" ILIKE ${like(query.q)}`);
  if (query.launcher) conditions.push(sql`"launcher" = ${query.launcher}`);
  const filter = sql.join(conditions, sql` AND `);
  const [total, firstErrors, suspects, items] = await Promise.all([
    rows<{ c: unknown }>(ctx, sql`SELECT count(*) AS c FROM "launcher_crash_reports" WHERE ${filter}`),
    rows<Record<string, unknown>>(
      ctx,
      sql`
      SELECT coalesce("firstError", '') AS first_error, count(*) AS count, count(DISTINCT "install") AS installs,
             max("createdAt") AS last_at, (array_agg("code" ORDER BY "createdAt" DESC))[1:5] AS codes
        FROM "launcher_crash_reports" WHERE ${filter}
       GROUP BY 1 ORDER BY 2 DESC, 4 DESC LIMIT 50`,
    ),
    rows<Record<string, unknown>>(
      ctx,
      sql`
      SELECT s AS mod, count(*) AS crashes, count(DISTINCT "install") AS installs
        FROM "launcher_crash_reports", unnest("suspects") s
       WHERE ${filter} GROUP BY 1 ORDER BY 2 DESC LIMIT 50`,
    ),
    rows<Record<string, unknown>>(
      ctx,
      sql`
      SELECT "code", "kind", "createdAt", "launcher", "profileKind", "errorCount", "firstError", "suspects", "install", "os"
        FROM "launcher_crash_reports" WHERE ${filter} ORDER BY "createdAt" DESC LIMIT ${query.limit}`,
    ),
  ]);
  return {
    range: query.range,
    total: n(total[0]?.c),
    firstErrors: firstErrors.map((r) => ({
      firstError: String(r.first_error),
      count: n(r.count),
      installs: n(r.installs),
      lastAt: iso(r.last_at),
      codes: Array.isArray(r.codes) ? (r.codes as string[]) : [],
    })),
    suspects: suspects.map((r) => ({ mod: String(r.mod), crashes: n(r.crashes), installs: n(r.installs) })),
    items: items.map((r) => ({
      ...crashSummary(r),
      install: (r.install as string | null) ?? null,
      os: (r.os as string | null) ?? null,
    })),
  };
}
