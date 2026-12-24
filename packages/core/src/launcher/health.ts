/**
 * How mods do for the players of SotF Mods Launcher (2026-12), from its anonymous telemetry.
 *
 * `launcher.health` (hourly) counts, per mod, the PCs that started the game with the **latest**
 * version on in the last 14 days and, of those, the ones whose crash or error report names the mod
 * (the launcher finds the DLL in the stack trace). An update starts from zero, so a fixed mod is
 * not judged by its old version. The launcher knows mods by DLL name; `mod_assemblies` says which
 * mod that is on the site.
 *
 * - Players see one good sign on the mod page («Runs fine for 298 of 301 launcher players») when it
 *   is true. A bad ratio is never shown to them: a stack trace points at a mod, it does not prove
 *   the fault is its own.
 * - The author gets the errors with their stack traces, and one notification a week at most.
 * - Staff see the ratio on the Launcher dashboard, to decide about the «Outdated» tag.
 */
import { OUTDATED_TAG_SLUG } from '@sotf/contracts/common';
import type { ModErrorsDTO } from '@sotf/contracts/launcher';
import { sql } from 'drizzle-orm';
import type { z } from 'zod';
import type { Ctx } from '../kernel/context.ts';
import { createNotifications } from '../notifications/service.ts';
import { loadOwnedMod } from '../publishing/queries.ts';
import { HEALTH_RULES } from './healthy.ts';

type ModErrors = z.infer<typeof ModErrorsDTO>;

const DAY_MS = 86_400_000;
const since = (ctx: Ctx) => new Date(ctx.clock.now().getTime() - HEALTH_RULES.windowDays * DAY_MS);

/** Reports that name a mod (`suspects`) and were sent with its latest version on. */
function reportsOf(from: Date) {
  return sql`
    SELECT c."code", c."install", c."kind", c."launcher", c."firstError", c."createdAt", a."modId", a."assembly"
      FROM "launcher_crash_reports" c
      CROSS JOIN LATERAL unnest(c."suspects") s
      JOIN "mod_assemblies" a ON a."assembly" = lower(s)
      JOIN "Mod" m ON m."id" = a."modId"
     WHERE c."createdAt" >= ${from}
       AND EXISTS (SELECT 1 FROM jsonb_array_elements(c."mods") x
                    WHERE lower(x->>'id') = a."assembly" AND (x->>'v') = m."latestVersion")`;
}

/** Rebuilds `mod_launcher_stats`. */
export async function refreshModHealth(ctx: Ctx): Promise<{ mods: number }> {
  const from = since(ctx);
  const now = ctx.clock.now();
  return ctx.db.transaction(async (tx) => {
    await tx.execute(sql`DELETE FROM "mod_launcher_stats"`);
    const res = await tx.execute(sql`
      INSERT INTO "mod_launcher_stats" ("modId", "installs", "affected", "updatedAt")
      WITH used AS (
        SELECT DISTINCT a."modId", e."install"
          FROM "launcher_events" e
          CROSS JOIN LATERAL jsonb_array_elements(e."data"->'mods') x
          JOIN "mod_assemblies" a ON a."assembly" = lower(x->>'id')
          JOIN "Mod" m ON m."id" = a."modId" AND m."latestVersion" = (x->>'v')
         WHERE e."type" = 'start' AND e."at" >= ${from} AND jsonb_typeof(e."data"->'mods') = 'array'
           AND (x->>'on') IS DISTINCT FROM 'false'
      ), hit AS (
        SELECT DISTINCT r."modId", r."install" FROM (${reportsOf(from)}) r
      )
      SELECT u."modId", count(*)::int, count(h."install")::int, ${now}
        FROM used u LEFT JOIN hit h ON h."modId" = u."modId" AND h."install" = u."install"
       GROUP BY u."modId"`);
    return { mods: res.rowCount ?? 0 };
  });
}

/**
 * The part of an error log that names one of the mod's DLLs. Logs are blocks that start with
 * `### 21:53:17`; only the block about this mod leaves the report, never the rest of the player's log.
 */
export function stackOf(log: string, assembly: string, max = 2000): string | null {
  const needle = `${assembly.toLowerCase()}.`;
  const block = log
    .split(/^### /m)
    .slice(1)
    .map((text) => text.replace(/^\d{1,2}:\d{2}(?::\d{2})?\s*/, '').trim())
    .find((text) => text.toLowerCase().includes(needle));
  if (!block) return null;
  return block.length > max ? `${block.slice(0, max)}…` : block;
}

/** `GET /studio/mods/:id/errors`: what fails for launcher players, for the owner (and staff). */
export async function modErrors(ctx: Ctx, modId: number): Promise<ModErrors> {
  const current = await loadOwnedMod(ctx, modId);
  const from = since(ctx);
  const [stats, groups] = await Promise.all([
    ctx.db.execute<{ installs: number; affected: number }>(
      sql`SELECT "installs", "affected" FROM "mod_launcher_stats" WHERE "modId" = ${current.id}`,
    ),
    ctx.db.execute<{
      error: string;
      assembly: string;
      count: number;
      players: number;
      crashes: number;
      last: string | Date;
      code: string;
    }>(sql`
      SELECT coalesce(r."firstError", '') AS "error", min(r."assembly") AS "assembly", count(*)::int AS "count",
             count(DISTINCT r."install")::int AS "players",
             (count(*) FILTER (WHERE r."kind" = 'crash'))::int AS "crashes", max(r."createdAt") AS "last",
             (array_agg(r."code" ORDER BY r."createdAt" DESC))[1] AS "code"
        FROM (${reportsOf(from)}) r
       WHERE r."modId" = ${current.id}
       GROUP BY 1 ORDER BY 4 DESC, 3 DESC LIMIT 10`),
  ]);
  const codes = groups.rows.map((g) => g.code);
  const logs = new Map<string, string>();
  if (codes.length > 0) {
    const res = await ctx.db.execute<{ code: string; log: string | null }>(sql`
      SELECT "code", "logs"->>'errors' AS "log" FROM "launcher_crash_reports"
       WHERE "code" IN (${sql.join(
         codes.map((code) => sql`${code}`),
         sql`, `,
       )})`);
    for (const row of res.rows) if (row.log) logs.set(row.code, row.log);
  }
  return {
    days: HEALTH_RULES.windowDays,
    players: Number(stats.rows[0]?.installs ?? 0),
    affected: Number(stats.rows[0]?.affected ?? 0),
    errors: groups.rows.map((g) => {
      const stack = stackOf(logs.get(g.code) ?? '', g.assembly);
      return {
        // The first error of a report can belong to another mod: this mod's own line says it better.
        message: (stack ?? g.error).split('\n')[0]?.slice(0, 300) ?? '',
        stack,
        reports: Number(g.count),
        players: Number(g.players),
        crashes: Number(g.crashes),
        lastAt: new Date(g.last).toISOString(),
      };
    }),
  };
}

/** Monday of the week (UTC), the key that keeps the alert to one a week. */
function weekOf(now: Date): string {
  const day = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
  return day.toISOString().slice(0, 10);
}

/** Tells authors about published mods that fail for several players (one notification per mod and week). */
export async function alertAuthors(ctx: Ctx): Promise<{ alerted: number }> {
  const res = await ctx.db.execute<{
    modId: number;
    userId: number;
    name: string;
    affected: number;
    installs: number;
  }>(sql`
    SELECT s."modId", m."userId", m."name", s."affected", s."installs"
      FROM "mod_launcher_stats" s JOIN "Mod" m ON m."id" = s."modId"
     WHERE m."status" = 'published' AND m."userId" IS NOT NULL
       AND s."affected" >= ${HEALTH_RULES.alertInstalls}
       AND s."affected" >= s."installs" * ${HEALTH_RULES.alertShare}::float8
       AND NOT EXISTS (SELECT 1 FROM "_ModToTag" x JOIN "Tag" t ON t."id" = x."B"
                        WHERE x."A" = m."id" AND t."slug" = ${OUTDATED_TAG_SLUG})`);
  if (res.rows.length === 0) return { alerted: 0 };
  const week = weekOf(ctx.clock.now());
  await createNotifications(
    { db: ctx.db, jobs: ctx.jobs, clock: ctx.clock, log: ctx.log },
    res.rows.map((r) => ({
      userId: r.userId,
      type: 'mod.player_errors' as const,
      actorId: null,
      target: { type: 'mod' as const, id: r.modId, title: r.name, path: `/dashboard/mods/${r.modId}?tab=errors` },
      groupKey: null,
      data: { modId: r.modId, modName: r.name, players: Number(r.affected) },
      dedupeKey: `mod.player_errors:${r.modId}:${week}`,
    })),
    `player-errors:${week}`,
  );
  return { alerted: res.rows.length };
}
