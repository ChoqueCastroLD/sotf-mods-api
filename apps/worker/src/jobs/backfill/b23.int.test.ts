/**
 * B23 against PostgreSQL 16: the dry run changes nothing, the apply run approves the held versions as
 * the site owner (audited) and leaves the ones with antivirus detections waiting.
 */
import { Jobs, ManualClock, silentLogger, systemCtx } from '@sotf/core';
import { createFactories, type Factories, startTestDb, type TestDb } from '@sotf/db/testing';
import { sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { runB23 } from './b23.ts';

let db: TestDb;
let f: Factories;

beforeAll(async () => {
  db = await startTestDb();
  f = createFactories(db.db);
});
afterAll(async () => db?.stop());

const ctx = () => {
  const clock = new ManualClock('2026-12-26T12:00:00.000Z');
  const boss = { send: async () => 'job', sendDebounced: async () => null };
  return systemCtx(
    { db: db.db, jobs: new Jobs(boss as never, { clock }), clock, log: silentLogger(), appSecret: 'x'.repeat(40) },
    'b23-test',
  );
};
const deps = { config: { mediaBaseUrl: 'https://r2.test', publicBucket: 'b' }, storage: null };
const statusOf = async (id: number) =>
  (await db.db.execute<{ status: string }>(sql`SELECT "status" FROM "ModVersion" WHERE "id" = ${id}`)).rows[0]?.status;

describe('B23', () => {
  it('approves what waits, never what the antivirus flagged', async () => {
    const owner = await f.user({ slug: 'shokocc', role: 'admin' } as never);
    const author = await f.user();
    const mod = await f.mod({ userId: author.id, status: 'published' } as never);
    const held = async (version: string) =>
      (await f.modVersion({ modId: mod.id, version, status: 'pending', isLatest: false, storageKey: null } as never))
        .id;
    const clean = await held('8.0.0');
    const infected = await held('9.0.0');
    await db.db.execute(sql`INSERT INTO "SecurityScan" ("modVersionId", "sha256", "verdict", "positives", "total")
      VALUES (${clean}, 'a', 'clean', 0, 60), (${infected}, 'b', 'malicious', 12, 60)`);

    const options = (dryRun: boolean) => ({ dryRun, signal: new AbortController().signal });
    const dry = await runB23(ctx(), deps, options(true));
    expect(dry.approved.join()).toContain(String(clean));
    expect(await statusOf(clean)).toBe('pending');

    const applied = await runB23(ctx(), deps, options(false));
    expect(applied.failed).toEqual([]);
    expect(applied.skipped.join()).toContain(String(infected));
    expect(await statusOf(clean)).toBe('active');
    expect(await statusOf(infected)).toBe('pending');
    const audit = await db.db.execute<{ actorId: number }>(
      sql`SELECT "actorId" FROM "AuditLog" WHERE "targetType" = 'version' AND "targetId" = ${clean}`,
    );
    expect(audit.rows[0]?.actorId).toBe(owner.id);
  }, 120_000);
});
