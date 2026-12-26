/**
 * B23 · Approves everything that waits in the moderation lanes (owner request, 2026-12-26).
 *
 * Runs the same decisions a moderator takes in the queue, signed by the site owner: held files are
 * published, authors and followers are notified and each one is in the audit log. Oldest first, so
 * several versions of a mod come out in order.
 *
 * - Lanes: new mods, held versions, builds, held comments and versions waiting for their
 *   post-review. Reports are left alone: they need a judgement, not an approval.
 * - High-risk items (antivirus detections, executables, failed checks) are never approved here; the
 *   result lists them.
 * - Dry run (the default of `backfill.run`): lists what would be approved.
 */
import type { ModerationLane } from '@sotf/contracts/moderation';
import type { Ctx } from '@sotf/core';
import { SITE_OWNER_HANDLES } from '@sotf/core/analytics/index';
import { decideMod, decideVersion, getQueue, type ModerationDeps, setCommentHidden } from '@sotf/core/moderation/index';
import { sql } from 'drizzle-orm';
import { startRun } from './run-record.ts';

const LANES: readonly ModerationLane[] = ['new_mods', 'versions', 'builds', 'comments', 'post_review'];
const LIMIT = 1000;

export interface B23Result {
  approved: string[];
  skipped: string[];
  failed: string[];
  ms: number;
}

export async function runB23(
  base: Ctx,
  deps: ModerationDeps,
  options: { dryRun: boolean; signal: AbortSignal },
): Promise<B23Result> {
  const started = Date.now();
  const owner = await base.db.execute<{ id: number }>(
    sql`SELECT "id" FROM "User" WHERE lower("slug") = ${SITE_OWNER_HANDLES[0]} AND "role" = 'admin'`,
  );
  const userId = owner.rows[0]?.id;
  if (!userId) throw new Error('B23 needs the account of the site owner');
  const ctx: Ctx = {
    ...base,
    actor: { userId, role: 'admin', emailVerified: true, sessionCreatedAt: base.clock.now() },
  };
  const run = await startRun(ctx, 'B23', options.dryRun);
  const result: B23Result = { approved: [], skipped: [], failed: [], ms: 0 };
  for (const lane of LANES) {
    const { items } = await getQueue(ctx, deps, { lane, limit: LIMIT });
    for (const item of [...items].sort((a, b) => a.targetId - b.targetId)) {
      if (options.signal.aborted) break;
      const label = `${lane} ${item.targetId} ${item.title}`;
      if (item.risk === 'high') {
        result.skipped.push(label);
        continue;
      }
      try {
        if (!options.dryRun) {
          if (item.targetType === 'comment') await setCommentHidden(ctx, deps, item.targetId, false, null);
          else if (item.targetType === 'version') await decideVersion(ctx, deps, item.targetId, { action: 'approve' });
          else await decideMod(ctx, deps, item.targetId, { action: 'approve' });
        }
        result.approved.push(label);
      } catch (error) {
        result.failed.push(`${label}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }
  result.ms = Date.now() - started;
  await run.finish(result.approved.length, { ...result });
  return result;
}
