/**
 * B24 against PostgreSQL 16: erases one version and every stored copy of it, relists the mod and
 * closes the author's request; other files are never touched.
 */
import { randomUUID } from 'node:crypto';
import { Jobs, ManualClock, silentLogger, systemCtx } from '@sotf/core';
import { REPORT_HIDE_REASON } from '@sotf/core/reports/index';
import type { ObjectStorage } from '@sotf/core/storage/index';
import { createFactories, type Factories, startTestDb, type TestDb } from '@sotf/db/testing';
import { sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { runB24 } from './b24.ts';

let db: TestDb;
let f: Factories;

beforeAll(async () => {
  db = await startTestDb();
  f = createFactories(db.db);
});
afterAll(async () => db?.stop());

const ctx = () => {
  const clock = new ManualClock('2026-12-30T12:00:00.000Z');
  const boss = { send: async () => 'job', sendDebounced: async () => null };
  return systemCtx(
    { db: db.db, jobs: new Jobs(boss as never, { clock }), clock, log: silentLogger(), appSecret: 'x'.repeat(40) },
    'b24-test',
  );
};
const one = async <T>(query: ReturnType<typeof sql>) => (await db.db.execute(query)).rows[0] as T;

describe('B24', () => {
  it('erases the version and its leftovers, nothing else', async () => {
    await f.user({ slug: 'shokocc', role: 'admin' } as never);
    const author = await f.user();
    const mod = await f.mod({ userId: author.id, status: 'unlisted', statusReason: REPORT_HIDE_REASON } as never);
    const version = async (v: string, isLatest: boolean) =>
      (
        await f.modVersion({
          modId: mod.id,
          version: v,
          status: 'active',
          isLatest,
          storageKey: `mods/${v}.zip`,
          downloadUrl: `https://r2.test/mods/${v}.zip`,
        } as never)
      ).id;
    const bad = await version('1.0.0', false);
    const good = await version('1.0.1', true);
    const upload = async (v: string, ref: Record<string, unknown>) => {
      const id = randomUUID();
      const resultRef = {
        inspection: { manifest: { id: 'Sap', version: v } },
        quarantine: { key: `quarantine/${v}-${id}` },
        ...ref,
      };
      await db.db.execute(sql`INSERT INTO "Upload" ("id", "userId", "purpose", "bucket", "key", "filename", "contentType", "declaredBytes", "maxBytes", "status", "resultRef", "expiresAt")
        VALUES (${id}, ${author.id}, 'mod_file', 'b', ${`incoming/${id}`}, 'a.zip', 'application/zip', 1, 2, 'ready', ${JSON.stringify(resultRef)}::jsonb, now())`);
      return `b/${resultRef.quarantine.key}`;
    };
    await upload('1.0.0', { reserved: { versionId: bad }, final: { bucket: 'b', key: 'mods/1.0.0.zip' } });
    const leftover = await upload('1.0.0', {});
    const keptDraft = await upload('2.0.0', {});

    const objects = new Set(['b/mods/1.0.0.zip', 'b/mods/1.0.1.zip', leftover, keptDraft]);
    const storage = {
      config: { publicBucket: 'b' },
      head: async (bucket: string, key: string) => (objects.has(`${bucket}/${key}`) ? { size: 1 } : null),
      delete: async (bucket: string, key: string) => void objects.delete(`${bucket}/${key}`),
    } as unknown as ObjectStorage;
    const deps = { config: { mediaBaseUrl: 'https://r2.test', publicBucket: 'b' }, storage };

    await expect(runB24(ctx(), deps, { versionId: bad, dryRun: false })).rejects.toThrow('no open request');
    await db.db.execute(sql`INSERT INTO "Report" ("reporterId", "targetType", "targetId", "reason", "details", "status")
      VALUES (${author.id}, 'mod', ${mod.id}, 'other', 'please delete 1.0.0', 'open')`);

    const dry = await runB24(ctx(), deps, { versionId: bad, dryRun: true });
    expect(dry.objects).toHaveLength(2);
    expect(objects.size).toBe(4);

    await runB24(ctx(), deps, { versionId: bad, dryRun: false });
    expect([...objects].sort()).toEqual(['b/mods/1.0.1.zip', keptDraft].sort());
    expect(await one(sql`SELECT "status", "storageKey", "downloadUrl" FROM "ModVersion" WHERE "id" = ${bad}`)).toEqual({
      status: 'rejected',
      storageKey: null,
      downloadUrl: '',
    });
    expect(await one(sql`SELECT "status", "isLatest" FROM "ModVersion" WHERE "id" = ${good}`)).toEqual({
      status: 'active',
      isLatest: true,
    });
    expect(await one(sql`SELECT "status", "statusReason" FROM "Mod" WHERE "id" = ${mod.id}`)).toEqual({
      status: 'published',
      statusReason: null,
    });
    expect(await one(sql`SELECT "status" FROM "Report" WHERE "targetId" = ${mod.id}`)).toEqual({ status: 'resolved' });

    await expect(runB24(ctx(), deps, { versionId: good, dryRun: false })).rejects.toThrow('only active version');
  }, 120_000);
});
