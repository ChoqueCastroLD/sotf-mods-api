/**
 * Server directory (PLAN T2-09, contract rev 2): Sons of the Forest servers that run the SotF Mods
 * Launcher Server mod (RedLoader) send a heartbeat every 60 s and upload their picture and icon
 * when they change; SotF Mods Launcher lists them (they are its FEATURED servers) and, on JOIN,
 * installs the exact versions. Rules and limits live in `@sotf/core/servers`.
 *
 * - `POST /servers/heartbeat`: no user auth; the first call returns the server's id and secret
 *   token, later calls send both back (wrong token → 401, the mod starts again with `id = null`).
 *   `upload` in the answer asks for the picture or icon when the mod's hash differs from ours.
 * - `PUT /servers/{id}/image|icon` with `Authorization: Bearer <token>`: the raw file.
 * - `DELETE /servers/{id}` with the token: leave the list at once.
 * - `GET /servers`, `GET /servers/{id}`, `GET /servers/languages`: online (heartbeat < 150 s),
 *   listed servers; edge cache 15 s (languages 60 s).
 * - Admin: list, promote/hide, remove a picture, bans by IP hash.
 *
 * `title`, `motd` and `description` use the rich text of `server-markup.ts` (§6). Validation
 * errors of the heartbeat and the picture uploads are `VALIDATION_FAILED` with status 400 (the mod's
 * contract), the field in `errors[].path`.
 *
 * The list answers `{ data, meta }` (the shape the launcher was built against), not the usual
 * `{ items, page, … }` of other v2 lists.
 */
import { z } from 'zod';
import type { CachePolicy } from './cache.ts';
import { cache } from './cache.ts';
import { Count, IsoDateTime, ManifestId, Uuid } from './common.ts';
import { dto, exampleOf, wireFlag, wireIntDefault, wireList } from './dto.ts';
import { API_V2_PREFIX, defineEndpoint } from './endpoint.ts';
import { PageQuery, pageOf } from './pagination.ts';
import { type MarkupError, parseMarkup } from './server-markup.ts';

const base = `${API_V2_PREFIX}/servers`;
const adminBase = `${API_V2_PREFIX}/admin/servers`;

export const SERVER_RULES = {
  nameMax: 64,
  /** Visible characters of the title (≤ 512 raw). */
  titleMax: 64,
  titleRawMax: 512,
  /** MOTD: 2 lines of ≤ 120 visible characters, ≤ 1024 raw. */
  motdLines: 2,
  motdLineMax: 120,
  motdRawMax: 1024,
  /** Description: ≤ 2000 visible characters, ≤ 8192 raw. */
  descriptionMax: 2000,
  descriptionRawMax: 8192,
  languagesMax: 3,
  tagsMax: 8,
  playerNamesMax: 64,
  playerNameMax: 32,
  websiteMax: 200,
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
  bodyBytes: 64 * 1024,
  /** Largest picture and icon uploads. */
  imageBytes: 4 * 1024 * 1024,
  iconBytes: 1024 * 1024,
  /** Picture and icon uploads per server and hour. */
  uploadsPerHour: 10,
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

/** Fields the text filter checks; a match unlists the server with `"<field> rejected"`. */
export const SERVER_TEXT_FIELDS = ['title', 'motd', 'description', 'tags'] as const;
export type ServerTextField = (typeof SERVER_TEXT_FIELDS)[number];

export const SERVER_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const;
export const SERVER_PICTURES = ['image', 'icon'] as const;
export type ServerPicture = (typeof SERVER_PICTURES)[number];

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
const Website = z
  .string()
  .max(SERVER_RULES.websiteMax)
  .regex(/^https:\/\/[^\s<>"]+$/, 'https:// only');
const ShortText = (max: number) => z.string().max(max);
const Sha256 = z.string().regex(/^[0-9a-f]{64}$/i, 'sha256 in hex');
export const LanguageCode = z.string().regex(/^[a-z]{2}$/, 'an ISO 639-1 code in lower case');
export const ServerTag = z.string().regex(/^[a-z0-9-]{1,16}$/, '1 to 16 characters: a-z, 0-9 and -');

export const ServerModRef = z.object({
  id: ManifestId.describe('Manifest id (same as `mod_id` on the site)'),
  version: z.string().trim().min(1).max(SERVER_RULES.versionMax),
  required: z.boolean().default(true).describe('Players need it to join (false: optional)'),
});

function markupMessage(error: MarkupError): string {
  switch (error.code) {
    case 'unknown_tag':
      return `unknown tag <${error.tag}>`;
    case 'bad_value':
      return `invalid value in <${error.tag}>`;
    case 'unbalanced':
      return `<${error.tag}> is not closed or closed in the wrong place`;
    case 'too_many_tags':
      return 'more than 64 tags';
    case 'line_break':
      return 'line breaks are not allowed here';
  }
}

/** Checks a rich text field (§6) and its visible length; issues go to `path`. */
function checkMarkup(
  ctx: z.RefinementCtx,
  path: string,
  value: string,
  rules: { allowLineBreaks: boolean; maxLines?: number; maxLine?: number; maxVisible?: number },
): void {
  const parsed = parseMarkup(value, { allowLineBreaks: rules.allowLineBreaks });
  if (!parsed.ok) {
    ctx.addIssue({ code: 'custom', path: [path], message: markupMessage(parsed.error) });
    return;
  }
  const { lines, plain } = parsed.value;
  if (rules.maxLines !== undefined && lines.length > rules.maxLines) {
    ctx.addIssue({ code: 'custom', path: [path], message: `at most ${rules.maxLines} lines` });
  }
  if (rules.maxLine !== undefined && lines.some((line) => Array.from(line).length > (rules.maxLine ?? 0))) {
    ctx.addIssue({ code: 'custom', path: [path], message: `at most ${rules.maxLine} visible characters per line` });
  }
  if (rules.maxVisible !== undefined && Array.from(plain).length > rules.maxVisible) {
    ctx.addIssue({ code: 'custom', path: [path], message: `at most ${rules.maxVisible} visible characters` });
  }
}

/**
 * Heartbeat body. `name`, `mode` and `playerNames` are sanitised by the server (control characters
 * and markup removed, whitespace collapsed); `title`, `motd` and `description` keep their markup
 * after validation (§6).
 */
export const ServerHeartbeatBody = dto(
  'ServerHeartbeatBody',
  z
    .object({
      id: Uuid.nullable().describe('null on the first heartbeat, then the id the API returned'),
      token: z.string().max(200).nullable().describe('null on the first heartbeat, then the token the API returned'),
      kind: ServerKind,
      name: ShortText(400).describe('1–64 characters of plain text (the name on Steam)'),
      title: ShortText(SERVER_RULES.titleRawMax)
        .default('')
        .describe('Rich text (§6), ≤ 64 visible characters, no line breaks; empty → name'),
      motd: ShortText(SERVER_RULES.motdRawMax)
        .default('')
        .describe('Rich text (§6), ≤ 2 lines of ≤ 120 visible characters'),
      description: ShortText(SERVER_RULES.descriptionRawMax)
        .default('')
        .describe('Rich text (§6) with line breaks, ≤ 2000 visible characters'),
      languages: z.array(LanguageCode).max(SERVER_RULES.languagesMax).default([]),
      tags: z.array(ServerTag).max(SERVER_RULES.tagsMax).default([]),
      mode: ShortText(120).default('').describe('Normal, Hard, HardSurvival, Peaceful, Creative, Custom…'),
      players: Players,
      maxPlayers: Players,
      playerNames: z
        .array(ShortText(SERVER_RULES.playerNameMax))
        .max(SERVER_RULES.playerNamesMax)
        .default([])
        .describe('Players on it now (the owner can turn it off); search and the server page only'),
      password: z.boolean().default(false),
      lobbyId: SteamU64.nullable().optional().describe('Required when kind = lobby'),
      steamId: SteamU64.nullable().optional().describe('Required when kind = dedicated'),
      gamePort: Port.nullable().optional().describe('Required when kind = dedicated'),
      queryPort: Port.nullable().optional().describe('Required when kind = dedicated'),
      gameVersion: ShortText(32).nullable().optional(),
      loaderVersion: ShortText(32).nullable().optional(),
      agent: ShortText(64).nullable().optional().describe('e.g. LauncherServer/1.0.0'),
      discord: DiscordInvite.nullable().optional(),
      website: Website.nullable().optional(),
      imageHash: Sha256.nullable().optional().describe('sha256 of the picture the mod uploaded last'),
      iconHash: Sha256.nullable().optional().describe('sha256 of the icon the mod uploaded last'),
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
      checkMarkup(ctx, 'title', body.title, { allowLineBreaks: false, maxVisible: SERVER_RULES.titleMax });
      checkMarkup(ctx, 'motd', body.motd, {
        allowLineBreaks: true,
        maxLines: SERVER_RULES.motdLines,
        maxLine: SERVER_RULES.motdLineMax,
      });
      checkMarkup(ctx, 'description', body.description, {
        allowLineBreaks: true,
        maxVisible: SERVER_RULES.descriptionMax,
      });
    }),
  {
    description: 'What the SotF Mods Launcher Server mod sends every 60 s.',
    examples: [
      {
        id: null,
        token: null,
        kind: 'dedicated',
        name: "Luis's island",
        title: "<gradient=#ff3b3b,#ffb03b><b>LUIS'S ISLAND</b></gradient> <wave>PvE</wave>",
        motd: '<rainbow>Weekly events</rainbow> · <color=#7fd4ff>Captives + Drones</color>\nNew players welcome',
        description: 'Long text shown on the server page in the launcher. Rules, events, links.',
        languages: ['es', 'en'],
        tags: ['pve', 'events', 'modded'],
        mode: 'Normal',
        players: 3,
        maxPlayers: 8,
        playerNames: ['Luis', 'Ana', 'Kel'],
        password: false,
        lobbyId: null,
        steamId: '90071992547409920',
        gamePort: 8766,
        queryPort: 27016,
        gameVersion: '52175',
        loaderVersion: '0.8.6',
        agent: 'LauncherServer/1.0.0',
        discord: 'https://discord.gg/abc',
        website: 'https://example.com',
        imageHash: null,
        iconHash: null,
        mods: [
          { id: 'Captives', version: '1.7.2', required: true },
          { id: 'Minimap', version: '1.4.2', required: false },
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
      .describe('Why it is not listed: "not visible on Steam", "hidden by moderation", "title rejected"…'),
    upload: z
      .array(z.enum(SERVER_PICTURES))
      .describe('Pictures the API does not have in the version the mod sent (PUT /servers/{id}/image|icon)'),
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
        upload: ['image'],
      },
    ],
  },
);

export const ServerImageDTO = dto('ServerImageDTO', z.object({ image: z.string(), thumb: z.string(), hash: Sha256 }), {
  description: 'The stored picture (1280×720 and 480×270 webp) and the sha256 of the upload.',
  examples: [
    {
      image: 'https://r2.sotf-mods.com/servers/0192f3a4-7c1e-7b9a-9e1d-2c4f6a8b0c1d/image-5f0c6a1e2b3d.webp',
      thumb: 'https://r2.sotf-mods.com/servers/0192f3a4-7c1e-7b9a-9e1d-2c4f6a8b0c1d/thumb-5f0c6a1e2b3d.webp',
      hash: '5f0c6a1e2b3d4c5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6',
    },
  ],
});

export const ServerIconDTO = dto('ServerIconDTO', z.object({ icon: z.string(), hash: Sha256 }), {
  description: 'The stored icon (128×128 webp) and the sha256 of the upload.',
  examples: [
    {
      icon: 'https://r2.sotf-mods.com/servers/0192f3a4-7c1e-7b9a-9e1d-2c4f6a8b0c1d/icon-5f0c6a1e2b3d.webp',
      hash: '5f0c6a1e2b3d4c5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6',
    },
  ],
});

export const MOD_SIDES = ['client', 'server', 'both'] as const;

export const ServerModDTO = dto(
  'ServerModDTO',
  z.object({
    id: ManifestId,
    version: z.string(),
    required: z.boolean().describe('Players need it to join (false: optional)'),
    onSite: z.boolean().describe('false: the mod is not on SOTF Mods; only `id`, `version` and `required` are set'),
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
        required: true,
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
    title: z.string().describe('Rich text (§6); the name when the server sent none'),
    titlePlain: z.string().describe('Visible text of the title'),
    motd: z.string().describe('Rich text (§6), up to 2 lines'),
    motdPlain: z.string(),
    description: z.string().describe('Rich text (§6) with line breaks'),
    languages: z.array(z.string()),
    tags: z.array(z.string()),
    mode: z.string(),
    players: Count,
    maxPlayers: Count,
    playerNames: z.array(z.string()),
    password: z.boolean(),
    lobbyId: z.string().nullable().describe('Lobbies only'),
    address: z.string().nullable().describe('Dedicated servers only'),
    gamePort: z.number().int().nullable().describe('Dedicated servers only'),
    queryPort: z.number().int().nullable().describe('Dedicated servers only'),
    steamId: z.string().nullable().describe('Dedicated servers only'),
    image: z.string().nullable().describe('1280×720 webp'),
    thumb: z.string().nullable().describe('480×270 webp'),
    icon: z.string().nullable().describe('128×128 webp'),
    featured: z.boolean().describe('Always true: every server of this API runs the mod (to merge with the Steam list)'),
    promoted: z.boolean().describe('Promoted by the site admins; promoted servers go first'),
    verified: z.boolean().describe('Seen by the Steam server list (dedicated servers)'),
    votes: Count.describe('Upvotes from signed-in users on sotf-mods.com/servers'),
    gameVersion: z.string().nullable(),
    loaderVersion: z.string().nullable(),
    discord: z.string().nullable(),
    website: z.string().nullable(),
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
        title: "<gradient=#ff3b3b,#ffb03b><b>LUIS'S ISLAND</b></gradient> <wave>PvE</wave>",
        titlePlain: "LUIS'S ISLAND PvE",
        motd: '<rainbow>Weekly events</rainbow>\nNew players welcome',
        motdPlain: 'Weekly events\nNew players welcome',
        description: 'Rules, events, links.',
        languages: ['es', 'en'],
        tags: ['pve', 'events', 'modded'],
        mode: 'Normal',
        players: 3,
        maxPlayers: 8,
        playerNames: ['Luis', 'Ana', 'Kel'],
        password: false,
        lobbyId: null,
        address: '203.0.113.7',
        gamePort: 8766,
        queryPort: 27016,
        steamId: '90071992547409920',
        image: null,
        thumb: null,
        icon: null,
        featured: true,
        promoted: false,
        verified: true,
        votes: 12,
        gameVersion: '52175',
        loaderVersion: '0.8.6',
        discord: 'https://discord.gg/abc',
        website: null,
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
  kind: ServerKind.optional(),
  q: z.string().trim().max(64).optional().describe('Text in the name, the visible title or MOTD, or the tags'),
  player: z.string().trim().min(1).max(32).optional().describe('A player on it now (prefix, case insensitive)'),
  lang: z
    .string()
    .regex(/^[a-z]{2}(?:,[a-z]{2}){0,9}$/)
    .optional()
    .describe('One of its languages (comma list = any of them)'),
  mode: z.string().trim().max(32).optional().describe('Exact mode'),
  mod: ManifestId.optional().describe('Servers that run this mod (manifest id)'),
  tag: ServerTag.optional(),
  notFull: wireFlag('Only servers with a free slot'),
  noPassword: wireFlag('Only servers without a password'),
  sort: z
    .enum(SERVER_SORTS)
    .default('default')
    .describe('default: promoted, verified, players, last heartbeat · votes · players · new (first seen)'),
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
    description: 'Online servers: promoted first, then verified, then by players and last heartbeat.',
    examples: [{ data: [exampleOf(ServerDTO)], meta: { total: 1, page: 1, pages: 1 } }],
  },
);
export type ServerListDTO = z.infer<typeof ServerListDTO>;

export const ServerLanguagesDTO = dto('ServerLanguagesDTO', z.array(z.object({ code: z.string(), servers: Count })), {
  description: 'Languages of the online servers and how many servers use each, most used first.',
  examples: [
    [
      { code: 'en', servers: 21 },
      { code: 'es', servers: 12 },
    ],
  ],
});

/** Live list: browser 0 s, edge 15 s (heartbeats arrive every minute). */
const serversCache: CachePolicy = {
  kind: 'public',
  browserMaxAge: 0,
  edgeMaxAge: 15,
  staleWhileRevalidate: 15,
  tags: [],
};
const languagesCache: CachePolicy = { ...serversCache, edgeMaxAge: 60, staleWhileRevalidate: 60 };

// ── Admin ──────────────────────────────────────────────────────────────────────────────────────

export const ADMIN_SERVER_STATES = ['online', 'offline', 'hidden', 'unlisted', 'all'] as const;

export const AdminServerDTO = dto(
  'AdminServerDTO',
  z.object({
    id: Uuid,
    kind: ServerKind,
    name: z.string(),
    title: z.string(),
    titlePlain: z.string(),
    motd: z.string(),
    motdPlain: z.string(),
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
    website: z.string().nullable(),
    image: z.string().nullable(),
    thumb: z.string().nullable(),
    icon: z.string().nullable(),
    modsCount: Count,
    promoted: z.boolean(),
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
        title: '<b>LUIS</b>',
        titlePlain: 'LUIS',
        motd: '',
        motdPlain: '',
        description: '',
        mode: 'Normal',
        players: 3,
        maxPlayers: 8,
        address: '203.0.113.7',
        gamePort: 8766,
        queryPort: 27016,
        steamId: '90071992547409920',
        lobbyId: null,
        agent: 'LauncherServer/1.0.0',
        gameVersion: '52175',
        discord: null,
        website: null,
        image: null,
        thumb: null,
        icon: null,
        modsCount: 12,
        promoted: false,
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
    .object({ promoted: z.boolean().optional(), hidden: z.boolean().optional() })
    .refine((body) => body.promoted !== undefined || body.hidden !== undefined, 'send promoted or hidden'),
  { description: 'Promote or hide a server.', examples: [{ hidden: true }] },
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

const pictureEndpoint = (kind: ServerPicture) =>
  defineEndpoint({
    id: kind === 'image' ? 'servers.putImage' : 'servers.putIcon',
    owner: 'WP-T209',
    method: 'PUT',
    path: `${base}/:id/${kind}`,
    summary: kind === 'image' ? 'Upload the server picture' : 'Upload the server icon',
    description:
      kind === 'image'
        ? 'Needs `Authorization: Bearer <token>`. Body: the raw PNG, JPEG or WebP (≤ 4 MB), re-encoded to a 1280×720 webp (cover crop) and a 480×270 thumbnail. 10 uploads per server and hour.'
        : 'Needs `Authorization: Bearer <token>`. Body: the raw PNG, JPEG or WebP (≤ 1 MB), re-encoded to a 128×128 webp. 10 uploads per server and hour.',
    auth: 'public',
    params: z.object({ id: Uuid }),
    response: kind === 'image' ? ServerImageDTO : ServerIconDTO,
    errors: ['UNAUTHENTICATED', 'VALIDATION_FAILED', 'UNSUPPORTED_MEDIA_TYPE', 'RATE_LIMITED'],
    validationStatus: 400,
    cache: cache.noStore,
  });

export const serversEndpoints = {
  heartbeat: defineEndpoint({
    id: 'servers.heartbeat',
    owner: 'WP-T209',
    method: 'POST',
    path: `${base}/heartbeat`,
    summary: 'Server heartbeat (SotF Mods Launcher Server)',
    description:
      'Every 60 s while the game is hosted. The first call (`id` and `token` null) creates the server and returns its token; later calls send both back. At most one heartbeat every 20 s per server and 10 active servers per IP; body up to 64 KB. `listed: false` comes with a `reason`; `upload` asks for the picture or icon.',
    auth: 'public',
    body: ServerHeartbeatBody,
    response: ServerHeartbeatDTO,
    errors: ['VALIDATION_FAILED', 'UNAUTHENTICATED', 'RATE_LIMITED'],
    cache: cache.noStore,
    rateLimit: 'serverHeartbeat',
    validationStatus: 400,
  }),
  putImage: pictureEndpoint('image'),
  putIcon: pictureEndpoint('icon'),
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
      'Online (heartbeat < 150 s), listed servers; filters combine with AND. Sort: promoted, verified, players, last heartbeat. `address`, ports and `steamId` only for dedicated servers, `lobbyId` only for lobbies.',
    auth: 'public',
    query: ServerListQuery,
    response: ServerListDTO,
    errors: ['VALIDATION_FAILED'],
    cache: serversCache,
  }),
  languages: defineEndpoint({
    id: 'servers.languages',
    owner: 'WP-T209',
    method: 'GET',
    path: `${base}/languages`,
    summary: 'Languages of the online servers',
    auth: 'public',
    response: ServerLanguagesDTO,
    cache: languagesCache,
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
    summary: 'Promote or hide a server (admin)',
    auth: 'admin',
    params: z.object({ id: Uuid }),
    body: AdminServerPatchBody,
    response: AdminServerDTO,
    errors: ['FORBIDDEN', 'NOT_FOUND', 'VALIDATION_FAILED'],
    cache: cache.private,
  }),
  adminRemoveImage: defineEndpoint({
    id: 'servers.adminRemoveImage',
    owner: 'WP-T209',
    method: 'DELETE',
    path: `${adminBase}/:id/image`,
    summary: 'Remove the picture of a server (admin)',
    description: 'It is not asked for again until the mod sends a different picture.',
    auth: 'admin',
    params: z.object({ id: Uuid }),
    response: AdminServerDTO,
    errors: ['FORBIDDEN', 'NOT_FOUND'],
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
