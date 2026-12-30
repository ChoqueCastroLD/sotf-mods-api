/**
 * B24 · Erases one version at its author's request (`backfill B24 --version <id>`).
 *
 * Moderators can hide a version, but its file stays in storage; authors who uploaded private files by
 * mistake need them gone. Signed by the site owner, so every step is in the audit log:
 *
 * 1. The version is removed (hidden, latest recomputed, the author told why).
 * 2. Its file is deleted from storage, with the copies of the same version left in `quarantine/` or
 *    `incoming/` by the author's earlier upload attempts. This cannot be undone.
 * 3. The mod is listed again when it was hidden by reports and another version is active.
 * 4. The author's own open reports about the mod are resolved.
 *
 * Refuses to run without an open report by the author, or when the version is the only active one.
 * Dry run (the default of `backfill.run`): lists the objects it would delete.
 */
import type { Ctx } from '@sotf/core';
import { SITE_OWNER_HANDLES } from '@sotf/core/analytics/index';
import { decideMod, decideVersion, type ModerationDeps } from '@sotf/core/moderation/index';
import { REPORT_HIDE_REASON, resolveReport } from '@sotf/core/reports/index';
import type { ObjectStorage } from '@sotf/core/storage/index';
import { sql } from 'drizzle-orm';
import { startRun } from './run-record.ts';

const NOTE = 'Deleted at your request. The file is gone from our storage.';

export interface B24Result {
  version: string;
  /** `bucket/key (bytes)` of every object found, deleted unless this is a dry run. */
  objects: string[];
  relisted: boolean;
  reports: number[];
}

interface Target {
  version: string;
  status: string;
  storageKey: string | null;
  modId: number;
  modStatus: string;
  modReason: string | null;
  authorId: number;
  others: number;
}

interface UploadRow {
  bucket: string;
  key: string;
  finalBucket: string | null;
  finalKey: string | null;
  quarantineKey: string | null;
}

export async function runB24(
  base: Ctx,
  deps: ModerationDeps & { storage: ObjectStorage },
  options: { versionId: number; dryRun: boolean },
): Promise<B24Result> {
  const { versionId, dryRun } = options;
  const { storage } = deps;
  const { db } = base;
  const owner = await db.execute<{ id: number }>(
    sql`SELECT "id" FROM "User" WHERE lower("slug") = ${SITE_OWNER_HANDLES[0]} AND "role" = 'admin'`,
  );
  const userId = owner.rows[0]?.id;
  if (!userId) throw new Error('B24 needs the account of the site owner');
  const ctx: Ctx = {
    ...base,
    actor: { userId, role: 'admin', emailVerified: true, sessionCreatedAt: base.clock.now() },
  };

  const found = await db.execute<Target & Record<string, unknown>>(sql`
    SELECT v."version", v."status", v."storageKey", m."id" AS "modId", m."status" AS "modStatus",
           m."statusReason" AS "modReason", m."userId" AS "authorId",
           (SELECT count(*)::int FROM "ModVersion" o
             WHERE o."modId" = m."id" AND o."id" <> v."id" AND o."status" = 'active') AS "others"
      FROM "ModVersion" v JOIN "Mod" m ON m."id" = v."modId" WHERE v."id" = ${versionId}`);
  const target = found.rows[0];
  if (!target) throw new Error(`B24: version ${versionId} does not exist`);
  if (target.others === 0) throw new Error('B24: this is the only active version, remove the mod instead');
  const asked = await db.execute<{ id: number }>(sql`
    SELECT "id"::int AS "id" FROM "Report"
     WHERE "targetType" = 'mod' AND "targetId" = ${target.modId} AND "reporterId" = ${target.authorId}
       AND "status" = 'open' ORDER BY "id"`);
  const reports = asked.rows.map((r) => r.id);
  if (reports.length === 0) throw new Error('B24: the author has no open request about this mod');

  // The upload of the version itself, plus attempts never attached to a version whose manifest has the
  // same id and version number.
  const uploads = await db.execute<UploadRow & Record<string, unknown>>(sql`
    WITH own AS (
      SELECT * FROM "Upload" WHERE "userId" = ${target.authorId} AND "purpose" = 'mod_file'
    ), main AS (
      SELECT * FROM own WHERE "resultRef"->'reserved'->>'versionId' = ${String(versionId)}
    )
    SELECT u."bucket", u."key", u."resultRef"->'final'->>'bucket' AS "finalBucket",
           u."resultRef"->'final'->>'key' AS "finalKey", u."resultRef"->'quarantine'->>'key' AS "quarantineKey"
      FROM own u
     WHERE u."id" IN (SELECT "id" FROM main)
        OR (u."resultRef"->'reserved' IS NULL AND u."resultRef"->'final' IS NULL AND EXISTS (
             SELECT 1 FROM main
              WHERE main."resultRef"->'inspection'->'manifest'->>'id' = u."resultRef"->'inspection'->'manifest'->>'id'
                AND main."resultRef"->'inspection'->'manifest'->>'version' = u."resultRef"->'inspection'->'manifest'->>'version'))`);
  const candidates = new Map<string, { bucket: string; key: string }>();
  const add = (bucket: string, key: string | null) => {
    if (key) candidates.set(`${bucket}/${key}`, { bucket, key });
  };
  add(storage.config.publicBucket, target.storageKey);
  for (const u of uploads.rows) {
    add(u.bucket, u.key);
    add(u.bucket, u.quarantineKey);
    add(u.finalBucket ?? storage.config.publicBucket, u.finalKey);
  }
  // Another version may share the object: never delete what is still in use.
  const objects: { bucket: string; key: string; label: string }[] = [];
  for (const [path, { bucket, key }] of candidates) {
    const used = await db.execute(
      sql`SELECT 1 FROM "ModVersion" WHERE "storageKey" = ${key} AND "id" <> ${versionId} LIMIT 1`,
    );
    if (used.rows.length > 0) throw new Error(`B24: ${path} belongs to another version`);
    const head = await storage.head(bucket, key);
    if (head) objects.push({ bucket, key, label: `${path} (${head.size})` });
  }

  const relist = target.modStatus === 'unlisted' && target.modReason === REPORT_HIDE_REASON;
  const result: B24Result = {
    version: target.version,
    objects: objects.map((o) => o.label),
    relisted: relist,
    reports,
  };
  if (dryRun) return result;

  const run = await startRun(ctx, 'B24', false);
  try {
    if (target.status === 'active') await decideVersion(ctx, deps, versionId, { action: 'remove', note: NOTE });
    for (const { bucket, key, label } of objects) {
      await storage.delete(bucket, key);
      if (await storage.head(bucket, key)) throw new Error(`B24: ${label} is still in storage`);
    }
    await db.execute(sql`UPDATE "ModVersion" SET "storageKey" = NULL, "downloadUrl" = '' WHERE "id" = ${versionId}`);
    if (relist) await decideMod(ctx, deps, target.modId, { action: 'approve' });
    // Resolving one closes every open report of the target.
    await resolveReport(ctx, deps.config, reports[0] as number, {
      action: 'resolve',
      note: `Version ${target.version} was deleted.`,
      hideTarget: false,
    });
    await run.finish(objects.length, { versionId, ...result });
  } catch (error) {
    await run.fail(error, { versionId });
    throw error;
  }
  return result;
}
