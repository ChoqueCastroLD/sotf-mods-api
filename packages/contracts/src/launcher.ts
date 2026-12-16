/**
 * SotF Mods Launcher telemetry (2026-12): the launcher sends anonymous usage events and crash
 * reports; the site owner reads them on the admin «Launcher» screen. Rules in `@sotf/core/launcher`.
 *
 * - `POST /launcher/telemetry` (no auth, JSON ≤ 128 KB): a batch of events of one install. Any
 *   answer but 2xx makes the launcher keep the batch and send it again later, so the API is lenient:
 *   events it does not understand are dropped, a batch sent twice adds nothing, and the answer is
 *   204 unless the envelope itself is wrong (400) or the IP sends too much (429).
 * - `POST /launcher/crash` (no auth, JSON ≤ 768 KB): one crash or error report with its logs,
 *   found later by its `SML-XXXX-XXXX` code (the player shares it on Discord). Sending a code again
 *   updates the report of the same install.
 *
 * Nothing stores the IP (only the in-memory rate limit sees it). Data older than 90 days is deleted.
 */
import { z } from 'zod';
import { cache } from './cache.ts';
import { Count, IsoDateTime } from './common.ts';
import { dto } from './dto.ts';
import { API_V2_PREFIX, defineEndpoint } from './endpoint.ts';

const base = `${API_V2_PREFIX}/launcher`;
const adminBase = `${API_V2_PREFIX}/admin/launcher`;

export const LAUNCHER_TELEMETRY_RULES = {
  telemetryBytes: 128 * 1024,
  crashBytes: 768 * 1024,
  eventsMax: 1000,
  retentionDays: 90,
} as const;

export const LAUNCHER_EVENT_TYPES = ['start', 'menu', 'play', 'error', 'report'] as const;
export type LauncherEventType = (typeof LAUNCHER_EVENT_TYPES)[number];

/** `SML-XXXX-XXXX` (letters and digits; stored upper case). */
export const CrashCode = z
  .string()
  .trim()
  .regex(/^SML-[A-Z0-9]{2,12}(-[A-Z0-9]{2,12}){0,3}$/i, 'expected SML-XXXX-XXXX')
  .transform((code) => code.toUpperCase());

const LauncherMod = z.looseObject({ id: z.string(), v: z.string().optional(), on: z.boolean().optional() });

export const LauncherTelemetryBody = dto(
  'LauncherTelemetryBody',
  z.looseObject({
    install: z.string().trim().min(1).max(128),
    launcher: z.string().optional(),
    os: z.string().optional(),
    lang: z.string().optional(),
    events: z
      .array(z.record(z.string(), z.unknown()))
      .max(LAUNCHER_TELEMETRY_RULES.eventsMax)
      .describe(
        'Each event has `t` (start, menu, play, error, report), `at` (ISO time) and `session`; the other fields depend on `t`. Unknown or malformed events are dropped.',
      ),
  }),
  {
    description: 'A batch of launcher usage events of one install.',
    examples: [
      {
        install: '6f1c2a9e4b7d',
        launcher: '1.6.3',
        os: 'Windows 10.0.26100',
        lang: 'es',
        events: [
          {
            t: 'start',
            at: '2026-12-16T18:00:00.000Z',
            session: 'a1b2',
            firstRun: false,
            profiles: 3,
            profileKind: 'modpack',
            modsOn: 12,
            modsOff: 3,
            mods: [{ id: 'BringThePrinter', v: '1.4.9', on: true }],
            preload: true,
            customLogo: false,
            customBackground: false,
            readyMs: 950,
          },
          {
            t: 'menu',
            at: '2026-12-16T18:00:42.000Z',
            session: 'a1b2',
            seconds: 42,
            choice: 'play',
            profileKind: 'modpack',
            used: { 'page.mods': 3, 'mod.install': 1 },
          },
          { t: 'play', at: '2026-12-16T19:27:00.000Z', session: 'a1b2', minutes: 87 },
        ],
      },
    ],
  },
);

export const LauncherCrashBody = dto(
  'LauncherCrashBody',
  z.looseObject({
    code: CrashCode,
    install: z.string().trim().max(128).optional(),
    kind: z.string().optional().describe('`crash` or `errors`'),
    launcher: z.string().optional(),
    os: z.string().optional(),
    profileKind: z.string().optional(),
    errorCount: z.number().optional(),
    firstError: z.string().optional(),
    suspects: z.array(z.string()).max(100).optional(),
    mods: z.array(LauncherMod).max(1000).optional(),
    logs: z
      .looseObject({ errors: z.string().optional(), game: z.string().optional(), unityCrash: z.string().optional() })
      .optional(),
  }),
  {
    description: 'A crash or error report of the launcher with its logs.',
    examples: [
      {
        code: 'SML-7KQ2-M4XD',
        install: '6f1c2a9e4b7d',
        kind: 'crash',
        launcher: '1.6.3',
        os: 'Windows 10.0.26100',
        profileKind: 'modpack',
        errorCount: 3,
        firstError: 'NullReferenceException in BringThePrinter.Plugin.OnUpdate',
        suspects: ['BringThePrinter'],
        mods: [{ id: 'BringThePrinter', v: '1.4.9', on: true }],
        logs: { errors: '[12:00:01] NullReferenceException …', game: '…', unityCrash: '' },
      },
    ],
  },
);

// ── Admin ─────────────────────────────────────────────────────────────────────────────────────

export const LAUNCHER_RANGES = ['7d', '30d', '90d'] as const;

const Row = z.object({ key: z.string(), count: Count, installs: Count });

const CrashSummary = z.object({
  code: z.string(),
  kind: z.string(),
  createdAt: IsoDateTime,
  launcher: z.string().nullable(),
  profileKind: z.string().nullable(),
  errorCount: Count,
  firstError: z.string().nullable(),
  suspects: z.array(z.string()),
});

export const LauncherStatsDTO = dto(
  'LauncherStatsDTO',
  z.object({
    range: z.enum(LAUNCHER_RANGES),
    from: z.string(),
    to: z.string(),
    totals: z.object({
      installs: Count.describe('Installs seen in the last 90 days'),
      newInstalls: Count.describe('First seen in the range'),
      active1d: Count,
      active7d: Count,
      active30d: Count,
      setups: Count.describe('Installer runs in the range (SotfModsLauncherSetup User-Agent)'),
      sessions: Count,
      playHours: z.number(),
      crashes: Count,
      errors: Count,
    }),
    usage: z.object({
      sessionsPerInstall: z.number(),
      menuSecondsMedian: z.number(),
      playMinutesMedian: z.number(),
      playMinutesAvg: z.number(),
      readyMsMedian: z.number(),
    }),
    days: z.array(
      z.object({
        day: z.string(),
        active: Count,
        newInstalls: Count,
        sessions: Count,
        setups: Count,
        playHours: z.number(),
        errors: Count,
        crashes: Count,
      }),
    ),
    breakdowns: z
      .record(z.string(), z.array(Row))
      .describe(
        'version, os, lang, profileKind, choice, frequency (active days per install), used (pages and buttons)',
      ),
    mods: z.array(z.object({ id: z.string(), installs: Count, enabled: Count })),
    errors: z.array(
      z.object({ where: z.string(), reason: z.string(), count: Count, installs: Count, lastAt: IsoDateTime }),
    ),
    suspects: z.array(z.object({ mod: z.string(), crashes: Count, installs: Count })),
    crashes: z.array(CrashSummary).describe('The 50 newest reports'),
    updatedAt: IsoDateTime,
  }),
  {
    description: 'SotF Mods Launcher usage, errors and crashes (admin).',
    examples: [
      {
        range: '30d',
        from: '2026-11-17',
        to: '2026-12-16',
        totals: {
          installs: 420,
          newInstalls: 120,
          active1d: 80,
          active7d: 210,
          active30d: 400,
          setups: 150,
          sessions: 2600,
          playHours: 3100.5,
          crashes: 14,
          errors: 60,
        },
        usage: {
          sessionsPerInstall: 6.5,
          menuSecondsMedian: 38,
          playMinutesMedian: 64,
          playMinutesAvg: 81.2,
          readyMsMedian: 950,
        },
        days: [
          {
            day: '2026-12-16',
            active: 80,
            newInstalls: 5,
            sessions: 110,
            setups: 6,
            playHours: 120.5,
            errors: 2,
            crashes: 1,
          },
        ],
        breakdowns: { version: [{ key: '1.6.3', count: 300, installs: 300 }] },
        mods: [{ id: 'BringThePrinter', installs: 120, enabled: 110 }],
        errors: [{ where: 'join', reason: 'timeout', count: 12, installs: 9, lastAt: '2026-12-16T18:00:00.000Z' }],
        suspects: [{ mod: 'BringThePrinter', crashes: 4, installs: 3 }],
        crashes: [
          {
            code: 'SML-7KQ2-M4XD',
            kind: 'crash',
            createdAt: '2026-12-16T18:00:00.000Z',
            launcher: '1.6.3',
            profileKind: 'modpack',
            errorCount: 3,
            firstError: 'NullReferenceException',
            suspects: ['BringThePrinter'],
          },
        ],
        updatedAt: '2026-12-16T18:05:00.000Z',
      },
    ],
  },
);

export const LauncherCrashDTO = dto(
  'LauncherCrashDTO',
  CrashSummary.extend({
    install: z.string().nullable(),
    os: z.string().nullable(),
    updatedAt: IsoDateTime,
    mods: z.array(z.object({ id: z.string(), v: z.string().nullable(), on: z.boolean() })),
    logs: z.object({ errors: z.string(), game: z.string(), unityCrash: z.string() }),
    otherReports: Count.describe('Other reports of the same install in the last 90 days'),
  }),
  {
    description: 'One launcher crash or error report with its logs (admin).',
    examples: [
      {
        code: 'SML-7KQ2-M4XD',
        kind: 'crash',
        createdAt: '2026-12-16T18:00:00.000Z',
        updatedAt: '2026-12-16T18:00:00.000Z',
        launcher: '1.6.3',
        profileKind: 'modpack',
        errorCount: 3,
        firstError: 'NullReferenceException',
        suspects: ['BringThePrinter'],
        install: '6f1c2a9e4b7d',
        os: 'Windows 10.0.26100',
        mods: [{ id: 'BringThePrinter', v: '1.4.9', on: true }],
        logs: { errors: '…', game: '…', unityCrash: '' },
        otherReports: 0,
      },
    ],
  },
);

export const launcherEndpoints = {
  telemetry: defineEndpoint({
    id: 'launcher.telemetry',
    owner: 'WP-LNCH',
    method: 'POST',
    path: `${base}/telemetry`,
    summary: 'Usage events of SotF Mods Launcher',
    description:
      'Anonymous batch of events of one install (no auth, JSON up to 128 KB, at most 1000 events). 204 when stored; unknown or malformed events are dropped and a batch sent again adds nothing. The IP is not stored.',
    auth: 'public',
    body: LauncherTelemetryBody,
    responseKind: 'empty',
    errors: ['VALIDATION_FAILED', 'RATE_LIMITED'],
    cache: cache.noStore,
    rateLimit: 'launcherTelemetry',
    validationStatus: 400,
  }),
  crash: defineEndpoint({
    id: 'launcher.crash',
    owner: 'WP-LNCH',
    method: 'POST',
    path: `${base}/crash`,
    summary: 'Crash or error report of SotF Mods Launcher',
    description:
      'One report with its logs (no auth, JSON up to 768 KB), found by its `SML-XXXX-XXXX` code. Sending the same code again from the same install updates it. 204 when stored. The IP is not stored.',
    auth: 'public',
    body: LauncherCrashBody,
    responseKind: 'empty',
    errors: ['VALIDATION_FAILED', 'RATE_LIMITED'],
    cache: cache.noStore,
    rateLimit: 'launcherCrash',
    validationStatus: 400,
  }),
  adminStats: defineEndpoint({
    id: 'launcher.adminStats',
    owner: 'WP-LNCH',
    method: 'GET',
    path: adminBase,
    summary: 'Launcher dashboard (admin)',
    auth: 'admin',
    query: z.object({ range: z.enum(LAUNCHER_RANGES).default('30d') }),
    response: LauncherStatsDTO,
    errors: ['FORBIDDEN'],
    cache: cache.private,
  }),
  adminCrash: defineEndpoint({
    id: 'launcher.adminCrash',
    owner: 'WP-LNCH',
    method: 'GET',
    path: `${adminBase}/crashes/:code`,
    summary: 'One crash report with its logs (admin)',
    auth: 'admin',
    params: z.object({ code: CrashCode }),
    response: LauncherCrashDTO,
    errors: ['FORBIDDEN', 'NOT_FOUND'],
    cache: cache.private,
  }),
} as const;
