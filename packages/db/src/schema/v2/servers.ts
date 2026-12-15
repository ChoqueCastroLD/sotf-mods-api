/**
 * Server directory (PLAN T2-09, migration 2285): servers that run the Server Listing mod. See
 * `@sotf/core/servers`. The token is stored as sha256 only; a lobby never stores an IP.
 */
import { boolean, integer, jsonb, pgTable, primaryKey, text, uuid } from 'drizzle-orm/pg-core';
import { tstz } from '../_columns.ts';
import { user } from '../legacy/user.ts';

export const GAME_SERVER_KINDS = ['dedicated', 'lobby'] as const;
export type GameServerKind = (typeof GAME_SERVER_KINDS)[number];

/** A mod as the server reports it: manifest id and exact version. */
export interface GameServerMod {
  id: string;
  version: string;
  /** Players need it to join (rev 2; absent in rows of rev 1 = true). */
  required?: boolean;
}

export const gameServer = pgTable('game_servers', {
  id: uuid('id').primaryKey(),
  tokenHash: text('tokenHash').notNull(),
  kind: text('kind').$type<GameServerKind>().notNull(),
  name: text('name').notNull(),
  description: text('description').notNull().default(''),
  mode: text('mode').notNull().default(''),
  players: integer('players').notNull().default(0),
  maxPlayers: integer('maxPlayers').notNull().default(0),
  password: boolean('password').notNull().default(false),
  lobbyId: text('lobbyId'),
  steamId: text('steamId'),
  /** Public IP of a dedicated server; always null for a lobby. */
  address: text('address'),
  gamePort: integer('gamePort'),
  queryPort: integer('queryPort'),
  /** Stable keyed HMAC of the sender's IP (per-IP limit, bans). */
  ipHash: text('ipHash').notNull(),
  gameVersion: text('gameVersion'),
  loaderVersion: text('loaderVersion'),
  agent: text('agent'),
  discord: text('discord'),
  mods: jsonb('mods').$type<GameServerMod[]>().notNull().default([]),
  featured: boolean('featured').notNull().default(false),
  hidden: boolean('hidden').notNull().default(false),
  /** Seen by the Steam master server list (dedicated only). */
  verified: boolean('verified').notNull().default(false),
  /** Consecutive Steam checks that did not find it; 2 or more unlists it. */
  steamMisses: integer('steamMisses').notNull().default(0),
  checkedAt: tstz('checkedAt'),
  firstSeen: tstz('firstSeen').notNull().defaultNow(),
  lastSeen: tstz('lastSeen').notNull().defaultNow(),
  /** Set by DELETE: the server left the list before its heartbeat expired. */
  stoppedAt: tstz('stoppedAt'),
  // Contract rev 2 (migration 2287).
  /** Rich text as sent after validation (§6); '' = use the name. */
  title: text('title').notNull().default(''),
  titlePlain: text('titlePlain').notNull().default(''),
  motd: text('motd').notNull().default(''),
  motdPlain: text('motdPlain').notNull().default(''),
  languages: text('languages').array().notNull().default([]),
  tags: text('tags').array().notNull().default([]),
  playerNames: text('playerNames').array().notNull().default([]),
  website: text('website'),
  /** The admin flag (rev 1 used `featured` for it; `featured` is always true in the API now). */
  promoted: boolean('promoted').notNull().default(false),
  /** Field the text filter rejected (`title`, `motd`, `description`, `tags`); null when clean. */
  rejectedField: text('rejectedField'),
  imageKey: text('imageKey'),
  thumbKey: text('thumbKey'),
  /** sha256 of the upload behind `imageKey`. */
  imageHash: text('imageHash'),
  /** Hash of a picture moderation removed: not asked for again until the mod's hash changes. */
  imageRemovedHash: text('imageRemovedHash'),
  iconKey: text('iconKey'),
  iconHash: text('iconHash'),
  /** What the mod said it uploaded last (heartbeat `imageHash` / `iconHash`). */
  uploadedImageHash: text('uploadedImageHash'),
  uploadedIconHash: text('uploadedIconHash'),
});

export type GameServer = typeof gameServer.$inferSelect;
export type NewGameServer = typeof gameServer.$inferInsert;

export const gameServerBan = pgTable('game_server_bans', {
  ipHash: text('ipHash').primaryKey(),
  reason: text('reason').notNull().default(''),
  createdById: integer('createdById').references(() => user.id, { onDelete: 'set null', onUpdate: 'cascade' }),
  createdAt: tstz('createdAt').notNull().defaultNow(),
});

export type GameServerBan = typeof gameServerBan.$inferSelect;

/** Upvotes of signed-in users (migration 2286); the public list only shows the count. */
export const gameServerVote = pgTable(
  'game_server_votes',
  {
    serverId: uuid('serverId')
      .notNull()
      .references(() => gameServer.id, { onDelete: 'cascade' }),
    userId: integer('userId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
    createdAt: tstz('createdAt').notNull().defaultNow(),
  },
  (t) => [primaryKey({ name: 'game_server_votes_pkey', columns: [t.serverId, t.userId] })],
);

export type GameServerVote = typeof gameServerVote.$inferSelect;

/** The mods of a server as rows (migration 2287): the `mod` filter and per-mod counts. */
export const gameServerMod = pgTable(
  'game_server_mods',
  {
    serverId: uuid('serverId')
      .notNull()
      .references(() => gameServer.id, { onDelete: 'cascade' }),
    modId: text('modId').notNull(),
    version: text('version').notNull(),
    required: boolean('required').notNull().default(true),
    position: integer('position').notNull().default(0),
  },
  (t) => [primaryKey({ name: 'game_server_mods_pkey', columns: [t.serverId, t.modId] })],
);
