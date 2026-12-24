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
import { Count, IdParam, IsoDateTime } from './common.ts';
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

const ModHealthRow = z.object({
  modId: Count,
  name: z.string(),
  path: z.string(),
  installs: Count.describe('PCs with its latest version on (14 days)'),
  affected: Count.describe('Of those, the ones whose report names it'),
  outdated: z.boolean(),
});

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
    launcher: z.string().nullable().describe('Launcher version the numbers are narrowed to; null = all'),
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
      crashes: Count.describe('Reports of kind `crash`'),
      errorReports: Count.describe('Reports of kind `errors`'),
      errors: Count.describe('Error events'),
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
        errorReports: Count,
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
    suspects: z.array(z.object({ mod: z.string(), crashes: Count, errorReports: Count, installs: Count })),
    failing: z.array(ModHealthRow).describe('Mods of the site that fail for the largest share of their players'),
    crashes: z.array(CrashSummary).describe('The 50 newest reports'),
    updatedAt: IsoDateTime,
  }),
  {
    description: 'SotF Mods Launcher usage, errors and crashes (admin).',
    examples: [
      {
        range: '30d',
        launcher: null,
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
          errorReports: 40,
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
            errorReports: 3,
          },
        ],
        breakdowns: { version: [{ key: '1.6.3', count: 300, installs: 300 }] },
        mods: [{ id: 'BringThePrinter', installs: 120, enabled: 110 }],
        errors: [{ where: 'join', reason: 'timeout', count: 12, installs: 9, lastAt: '2026-12-16T18:00:00.000Z' }],
        suspects: [{ mod: 'BringThePrinter', crashes: 4, errorReports: 2, installs: 3 }],
        failing: [
          {
            modId: 339,
            name: 'Bring the Printer',
            path: '/mods/shokocc/bring-the-printer',
            installs: 20,
            affected: 9,
            outdated: false,
          },
        ],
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

/** What fails for launcher players, for the mod's author. */
export const ModErrorsDTO = dto(
  'ModErrorsDTO',
  z.object({
    days: Count.describe('Days covered'),
    players: Count.describe('PCs that started the game with the latest version on'),
    affected: Count.describe('Of those, the ones whose report names this mod'),
    errors: z.array(
      z.object({
        message: z.string(),
        stack: z.string().nullable().describe('The part of the log that names this mod'),
        reports: Count,
        players: Count,
        crashes: Count.describe('Reports where the game closed'),
        lastAt: IsoDateTime,
      }),
    ),
  }),
  {
    description: 'Errors of a mod seen by SotF Mods Launcher players (its author only). Anonymous.',
    examples: [
      {
        days: 14,
        players: 120,
        affected: 6,
        errors: [
          {
            message: 'System.NullReferenceException: Object reference not set to an instance of an object.',
            stack: 'System.NullReferenceException: …\n   at MyMod.MyMod.OnGameStart()',
            reports: 9,
            players: 6,
            crashes: 1,
            lastAt: '2026-12-24T03:00:00.000Z',
          },
        ],
      },
    ],
  },
);

// ── Launcher developer access (read-only, shared secret) ──────────────────────────────────────

const devBase = `${base}/dev`;

export const LauncherDevCrashesDTO = dto(
  'LauncherDevCrashesDTO',
  z.object({
    range: z.enum(LAUNCHER_RANGES),
    total: Count.describe('Reports matching the filters in the range'),
    firstErrors: z
      .array(
        z.object({
          firstError: z.string(),
          count: Count,
          installs: Count,
          lastAt: IsoDateTime,
          codes: z.array(z.string()).describe('Up to 5 report codes with this first error, newest first'),
        }),
      )
      .describe('Reports grouped by their first error, most repeated first (top 50)'),
    suspects: z.array(z.object({ mod: z.string(), crashes: Count, installs: Count })),
    items: z.array(CrashSummary.extend({ install: z.string().nullable(), os: z.string().nullable() })),
  }),
  {
    description: 'Launcher crash and error reports for the launcher developer: grouped by first error and listed.',
    examples: [
      {
        range: '30d',
        total: 14,
        firstErrors: [
          {
            firstError: 'NullReferenceException in BringThePrinter.Plugin.OnUpdate',
            count: 6,
            installs: 4,
            lastAt: '2026-12-16T18:00:00.000Z',
            codes: ['SML-7KQ2-M4XD'],
          },
        ],
        suspects: [{ mod: 'BringThePrinter', crashes: 4, installs: 3 }],
        items: [
          {
            code: 'SML-7KQ2-M4XD',
            kind: 'crash',
            createdAt: '2026-12-16T18:00:00.000Z',
            launcher: '1.6.3',
            profileKind: 'modpack',
            errorCount: 3,
            firstError: 'NullReferenceException',
            suspects: ['BringThePrinter'],
            install: '6f1c2a9e4b7d',
            os: 'Windows 10.0.26100',
          },
        ],
      },
    ],
  },
);

export const LauncherDevErrorsDTO = dto(
  'LauncherDevErrorsDTO',
  z.object({
    range: z.enum(LAUNCHER_RANGES),
    groups: z
      .array(
        z.object({
          where: z.string(),
          reason: z.string(),
          count: Count,
          installs: Count,
          firstAt: IsoDateTime,
          lastAt: IsoDateTime,
          versions: z.array(z.string()).describe('Launcher versions that sent it'),
        }),
      )
      .describe('Error events grouped by place and reason, most repeated first (top 200)'),
    items: z
      .array(
        z.object({
          at: IsoDateTime,
          install: z.string(),
          session: z.string(),
          launcher: z.string().nullable(),
          where: z.string(),
          reason: z.string(),
        }),
      )
      .describe('The newest error events matching the filters'),
  }),
  {
    description: 'Launcher error events for the launcher developer: grouped and the newest ones.',
    examples: [
      {
        range: '30d',
        groups: [
          {
            where: 'join',
            reason: 'timeout',
            count: 12,
            installs: 9,
            firstAt: '2026-12-10T18:00:00.000Z',
            lastAt: '2026-12-16T18:00:00.000Z',
            versions: ['1.6.3'],
          },
        ],
        items: [
          {
            at: '2026-12-16T18:00:00.000Z',
            install: '6f1c2a9e4b7d',
            session: 'a1b2',
            launcher: '1.6.3',
            where: 'join',
            reason: 'timeout',
          },
        ],
      },
    ],
  },
);

const LauncherStatsQuery = z.object({
  range: z.enum(LAUNCHER_RANGES).default('30d'),
  launcher: z.string().trim().min(1).max(32).optional().describe('Only this launcher version'),
});

const devRead = {
  owner: 'WP-LNCH',
  method: 'GET',
  auth: 'public',
  errors: ['UNAUTHENTICATED', 'NOT_FOUND', 'RATE_LIMITED'],
  cache: cache.noStore,
} as const;
const DEV_NOTE = 'Needs `Authorization: Bearer <launcher developer token>` (given by the site owner).';

export const launcherEndpoints = {
  modErrors: defineEndpoint({
    id: 'launcher.modErrors',
    owner: 'WP-LNCH',
    method: 'GET',
    path: `${API_V2_PREFIX}/studio/mods/:id/errors`,
    summary: 'Errors of my mod reported by launcher players',
    auth: 'verified',
    params: z.object({ id: IdParam }),
    response: ModErrorsDTO,
    errors: ['FORBIDDEN', 'NOT_FOUND'],
    cache: cache.private,
  }),
  devStats: defineEndpoint({
    ...devRead,
    id: 'launcher.devStats',
    path: `${devBase}/stats`,
    summary: 'Launcher usage, errors and crashes (launcher developer)',
    description: `The same numbers as the admin dashboard. ${DEV_NOTE}`,
    query: LauncherStatsQuery,
    response: LauncherStatsDTO,
  }),
  devErrors: defineEndpoint({
    ...devRead,
    id: 'launcher.devErrors',
    path: `${devBase}/errors`,
    summary: 'Launcher error events, grouped and newest (launcher developer)',
    description: `Filter with \`where\`, \`q\` (text inside the reason) and \`launcher\` (exact version). ${DEV_NOTE}`,
    query: z.object({
      range: z.enum(LAUNCHER_RANGES).default('30d'),
      where: z.string().trim().max(32).optional(),
      q: z.string().trim().max(100).optional(),
      launcher: z.string().trim().max(32).optional(),
      limit: z.coerce.number().int().min(1).max(500).default(100),
    }),
    response: LauncherDevErrorsDTO,
  }),
  devCrashes: defineEndpoint({
    ...devRead,
    id: 'launcher.devCrashes',
    path: `${devBase}/crashes`,
    summary: 'Launcher crash reports, grouped and listed (launcher developer)',
    description: `Filter with \`kind\` (crash, errors), \`suspect\` (mod id), \`q\` (text inside the first error) and \`launcher\` (exact version). Logs come with one report: \`GET /launcher/dev/crashes/{code}\`. ${DEV_NOTE}`,
    query: z.object({
      range: z.enum(LAUNCHER_RANGES).default('30d'),
      kind: z.enum(['crash', 'errors']).optional(),
      suspect: z.string().trim().max(64).optional(),
      q: z.string().trim().max(100).optional(),
      launcher: z.string().trim().max(32).optional(),
      limit: z.coerce.number().int().min(1).max(500).default(100),
    }),
    response: LauncherDevCrashesDTO,
  }),
  devCrash: defineEndpoint({
    ...devRead,
    id: 'launcher.devCrash',
    path: `${devBase}/crashes/:code`,
    summary: 'One crash report with its logs (launcher developer)',
    description: DEV_NOTE,
    params: z.object({ code: CrashCode }),
    response: LauncherCrashDTO,
  }),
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
    query: LauncherStatsQuery,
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
