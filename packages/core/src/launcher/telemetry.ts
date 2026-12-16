/**
 * SotF Mods Launcher telemetry intake (2026-12, migration 2288): `POST /launcher/telemetry` and
 * `POST /launcher/crash`. Everything is anonymous: the launcher's random install id, never an IP.
 *
 * The launcher keeps any batch it could not deliver and sends it again, so intake is lenient and
 * idempotent: only known event types and fields are kept (strings cut, numbers clamped), malformed
 * events are dropped, the same event twice (install, session, type, time) is stored once, and a
 * crash code sent again updates the report of the same install.
 */
import { LAUNCHER_EVENT_TYPES, LAUNCHER_TELEMETRY_RULES, type LauncherEventType } from '@sotf/contracts/launcher';
import { launcherEvent } from '@sotf/db';
import { sql } from 'drizzle-orm';
import type { Ctx } from '../kernel/context.ts';

type Json = Record<string, unknown>;

const DAY_MS = 86_400_000;

function str(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  // Control characters out; the rest is shown as text by the admin screen.
  const clean = Array.from(value.trim())
    .filter((ch) => {
      const code = ch.codePointAt(0) ?? 0;
      return code >= 0x20 && code !== 0x7f;
    })
    .join('');
  return clean.length > 0 ? clean.slice(0, max) : null;
}

function int(value: unknown, max: number): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return Math.min(max, Math.max(0, Math.round(value)));
}

function bool(value: unknown): boolean | null {
  return typeof value === 'boolean' ? value : null;
}

/** Drops nulls so the stored JSON only has what the launcher sent. */
function compact(entries: Record<string, unknown>): Json {
  return Object.fromEntries(Object.entries(entries).filter(([, v]) => v !== null && v !== undefined));
}

/** Text with control characters removed but line breaks kept (logs). */
function logText(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  // Postgres JSON cannot hold NUL.
  const clean = value.split(String.fromCharCode(0)).join('').slice(0, max);
  return clean.length > 0 ? clean : null;
}

export interface LauncherModEntry {
  id: string;
  v?: string;
  on: boolean;
}

export function modsOf(value: unknown, max = 500): LauncherModEntry[] {
  if (!Array.isArray(value)) return [];
  const out: LauncherModEntry[] = [];
  for (const item of value.slice(0, max)) {
    if (!item || typeof item !== 'object') continue;
    const id = str((item as Json).id, 64);
    if (!id) continue;
    const v = str((item as Json).v, 32);
    out.push({ id, ...(v ? { v } : {}), on: (item as Json).on !== false });
  }
  return out;
}

function usedOf(value: unknown): Json | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const out: Json = {};
  for (const [key, count] of Object.entries(value).slice(0, 200)) {
    const name = str(key, 64);
    const n = int(count, 100_000);
    if (name && n !== null && n > 0) out[name] = n;
  }
  return Object.keys(out).length > 0 ? out : null;
}

/** The stored fields of one event (by type), or null to drop it. */
export function eventData(type: LauncherEventType, e: Json): Json {
  switch (type) {
    case 'start':
      return compact({
        firstRun: bool(e.firstRun),
        profiles: int(e.profiles, 10_000),
        profileKind: str(e.profileKind, 32),
        modsOn: int(e.modsOn, 10_000),
        modsOff: int(e.modsOff, 10_000),
        mods: Array.isArray(e.mods) ? modsOf(e.mods) : null,
        preload: bool(e.preload),
        customLogo: bool(e.customLogo),
        customBackground: bool(e.customBackground),
        readyMs: int(e.readyMs, 600_000),
      });
    case 'menu':
      return compact({
        seconds: int(e.seconds, 86_400),
        choice: str(e.choice, 32),
        profileKind: str(e.profileKind, 32),
        used: usedOf(e.used),
      });
    case 'play':
      return compact({ minutes: int(e.minutes, 7 * 24 * 60) });
    case 'error':
      return compact({ where: str(e.where, 32) ?? 'unknown', reason: str(e.reason, 200) ?? 'unknown' });
    case 'report':
      return compact({ code: str(e.code, 32)?.toUpperCase() });
  }
}

function isType(value: unknown): value is LauncherEventType {
  return typeof value === 'string' && (LAUNCHER_EVENT_TYPES as readonly string[]).includes(value);
}

export interface TelemetryBatch {
  install: string;
  launcher?: string | undefined;
  os?: string | undefined;
  lang?: string | undefined;
  events: Json[];
}

/** `POST /launcher/telemetry`: stores the batch; returns how many events were new. */
export async function ingestTelemetry(ctx: Ctx, batch: TelemetryBatch): Promise<{ stored: number; dropped: number }> {
  const install = str(batch.install, 128);
  if (!install) return { stored: 0, dropped: batch.events.length };
  const launcher = str(batch.launcher, 32);
  const now = ctx.clock.now();
  const oldest = now.getTime() - LAUNCHER_TELEMETRY_RULES.retentionDays * DAY_MS;
  const rows: (typeof launcherEvent.$inferInsert)[] = [];
  for (const e of batch.events.slice(0, LAUNCHER_TELEMETRY_RULES.eventsMax)) {
    if (!isType(e.t) || typeof e.at !== 'string') continue;
    const time = Date.parse(e.at);
    if (!Number.isFinite(time) || time < oldest) continue;
    // A PC clock ahead of ours: the event happened now at the latest.
    const at = new Date(Math.min(time, now.getTime()));
    rows.push({ install, session: str(e.session, 64) ?? '', type: e.t, at, launcher, data: eventData(e.t, e) });
  }
  const seen = rows.length > 0 ? new Date(Math.min(...rows.map((r) => r.at.getTime()))) : now;
  await ctx.db.execute(sql`
    INSERT INTO "launcher_installs" ("install", "firstSeen", "lastSeen", "launcher", "os", "lang")
    VALUES (${install}, ${seen}, ${now}, ${launcher}, ${str(batch.os, 100)}, ${str(batch.lang, 16)})
    ON CONFLICT ("install") DO UPDATE SET
      "firstSeen" = LEAST("launcher_installs"."firstSeen", EXCLUDED."firstSeen"),
      "lastSeen" = GREATEST("launcher_installs"."lastSeen", EXCLUDED."lastSeen"),
      "launcher" = coalesce(EXCLUDED."launcher", "launcher_installs"."launcher"),
      "os" = coalesce(EXCLUDED."os", "launcher_installs"."os"),
      "lang" = coalesce(EXCLUDED."lang", "launcher_installs"."lang")`);
  let stored = 0;
  for (let i = 0; i < rows.length; i += 200) {
    const res = await ctx.db
      .insert(launcherEvent)
      .values(rows.slice(i, i + 200))
      .onConflictDoNothing()
      .returning({ id: launcherEvent.id });
    stored += res.length;
  }
  return { stored, dropped: batch.events.length - rows.length };
}

export interface CrashInput {
  code: string;
  install?: string | undefined;
  kind?: string | undefined;
  launcher?: string | undefined;
  os?: string | undefined;
  profileKind?: string | undefined;
  errorCount?: number | undefined;
  firstError?: string | undefined;
  suspects?: string[] | undefined;
  mods?: unknown[] | undefined;
  logs?: { errors?: string | undefined; game?: string | undefined; unityCrash?: string | undefined } | undefined;
}

/** One log keeps at most this many characters (the body limit bounds the sum). */
const LOG_MAX = 400_000;

/**
 * `POST /launcher/crash`: stores or updates the report. A code already used by another install is
 * left as it is (the answer is still 204: the launcher must not retry forever).
 */
export async function ingestCrash(ctx: Ctx, input: CrashInput): Promise<{ stored: boolean }> {
  const code = input.code.toUpperCase();
  const install = str(input.install, 128);
  const kind = input.kind === 'errors' ? 'errors' : 'crash';
  const suspects = [...new Set((input.suspects ?? []).map((s) => str(s, 64)).filter((s): s is string => !!s))].slice(
    0,
    50,
  );
  const logs = compact({
    errors: logText(input.logs?.errors, LOG_MAX),
    game: logText(input.logs?.game, LOG_MAX),
    unityCrash: logText(input.logs?.unityCrash, LOG_MAX),
  });
  const now = ctx.clock.now();
  const res = await ctx.db.execute(sql`
    INSERT INTO "launcher_crash_reports"
      ("code", "install", "kind", "launcher", "os", "profileKind", "errorCount", "firstError", "suspects", "mods", "logs",
       "createdAt", "updatedAt")
    VALUES (${code}, ${install}, ${kind}, ${str(input.launcher, 32)}, ${str(input.os, 100)}, ${str(input.profileKind, 32)},
            ${int(input.errorCount, 1_000_000) ?? 0}, ${str(input.firstError, 2000)},
            ${sql`ARRAY[${sql.join(
              suspects.map((s) => sql`${s}`),
              sql`, `,
            )}]::text[]`},
            ${JSON.stringify(modsOf(input.mods, 1000))}::jsonb, ${JSON.stringify(logs)}::jsonb, ${now}, ${now})
    ON CONFLICT ("code") DO UPDATE SET
      "kind" = EXCLUDED."kind", "launcher" = EXCLUDED."launcher", "os" = EXCLUDED."os",
      "profileKind" = EXCLUDED."profileKind", "errorCount" = EXCLUDED."errorCount",
      "firstError" = EXCLUDED."firstError", "suspects" = EXCLUDED."suspects", "mods" = EXCLUDED."mods",
      "logs" = EXCLUDED."logs", "updatedAt" = EXCLUDED."updatedAt"
    WHERE "launcher_crash_reports"."install" IS NOT DISTINCT FROM EXCLUDED."install"
    RETURNING "code"`);
  return { stored: res.rows.length > 0 };
}

/** `cleanup.launcher` (daily): deletes events, reports and installs older than 90 days. */
export async function purgeLauncherTelemetry(ctx: Ctx): Promise<{ events: number; crashes: number; installs: number }> {
  const cutoff = new Date(ctx.clock.now().getTime() - LAUNCHER_TELEMETRY_RULES.retentionDays * DAY_MS);
  const events = await ctx.db.execute(sql`DELETE FROM "launcher_events" WHERE "at" < ${cutoff}`);
  const crashes = await ctx.db.execute(sql`DELETE FROM "launcher_crash_reports" WHERE "updatedAt" < ${cutoff}`);
  const installs = await ctx.db.execute(sql`DELETE FROM "launcher_installs" WHERE "lastSeen" < ${cutoff}`);
  return { events: events.rowCount ?? 0, crashes: crashes.rowCount ?? 0, installs: installs.rowCount ?? 0 };
}
