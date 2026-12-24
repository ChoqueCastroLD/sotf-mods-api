/**
 * SotF Mods Launcher telemetry (migration 2288): anonymous installs, usage events and crash reports
 * sent by the launcher. No IP, no account; kept 90 days. See `@sotf/core/launcher`.
 */
import { bigint, integer, jsonb, pgTable, text, unique } from 'drizzle-orm/pg-core';
import { tstz } from '../_columns.ts';
import { mod } from '../legacy/mod.ts';

export const launcherInstall = pgTable('launcher_installs', {
  install: text('install').primaryKey(),
  firstSeen: tstz('firstSeen').notNull().defaultNow(),
  lastSeen: tstz('lastSeen').notNull().defaultNow(),
  launcher: text('launcher'),
  os: text('os'),
  lang: text('lang'),
});

export const launcherEvent = pgTable(
  'launcher_events',
  {
    id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
    install: text('install').notNull(),
    session: text('session').notNull().default(''),
    type: text('type').notNull(),
    at: tstz('at').notNull(),
    receivedAt: tstz('receivedAt').notNull().defaultNow(),
    launcher: text('launcher'),
    data: jsonb('data').$type<Record<string, unknown>>().notNull().default({}),
  },
  (t) => [unique('launcher_events_dedupe').on(t.install, t.session, t.type, t.at)],
);

/** How each mod does for launcher players (migration 2290), rebuilt hourly. */
export const modLauncherStats = pgTable('mod_launcher_stats', {
  modId: integer('modId')
    .primaryKey()
    .references(() => mod.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  installs: integer('installs').notNull(),
  affected: integer('affected').notNull(),
  updatedAt: tstz('updatedAt').notNull().defaultNow(),
});

export interface LauncherCrashLogs {
  errors?: string;
  game?: string;
  unityCrash?: string;
}

export const launcherCrashReport = pgTable('launcher_crash_reports', {
  code: text('code').primaryKey(),
  install: text('install'),
  kind: text('kind').notNull(),
  launcher: text('launcher'),
  os: text('os'),
  profileKind: text('profileKind'),
  errorCount: integer('errorCount').notNull().default(0),
  firstError: text('firstError'),
  suspects: text('suspects').array().notNull().default([]),
  mods: jsonb('mods').$type<{ id: string; v?: string; on?: boolean }[]>().notNull().default([]),
  logs: jsonb('logs').$type<LauncherCrashLogs>().notNull().default({}),
  createdAt: tstz('createdAt').notNull().defaultNow(),
  updatedAt: tstz('updatedAt').notNull().defaultNow(),
});
