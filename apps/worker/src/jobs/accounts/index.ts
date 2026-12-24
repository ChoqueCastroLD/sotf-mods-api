/**
 * Account job group (WP-30, T0-14, T0-22, PLAN §9.3):
 *
 * - `account.export`: builds the data export ZIP, stores it in the private bucket and emails the
 *   presigned link (24 h). Idempotent; the last attempt marks the export failed.
 * - `account.delete`: daily sweep (or one user) of deletions past their 14-day grace period →
 *   anonymization (see @sotf/core accounts/deletion.ts).
 * - `accounts.trust-level`: nightly trust level recomputation.
 * - `accounts.verify-reminder`: hourly, one more verification email about a day after signing up.
 * - `cleanup.sessions`: retention of sessions, one-time tokens, the security log, final outbox rows,
 *   expired exports, OAuth link tickets and dead personal access tokens.
 */
import { queueConfig } from '@sotf/core';
import {
  cleanupAccountData,
  type ExportStorage,
  executeDueDeletions,
  recomputeTrustLevels,
  remindUnverified,
  runExport,
  S3ExportStorage,
} from '@sotf/core/accounts/index';
import { purgeOAuthLinkTickets, purgePersonalAccessTokens } from '@sotf/core/auth/index';
import { defineJob, defineJobGroup, type JobGroup } from '../../define-job.ts';
import type { WorkerEnv } from '../../env.ts';
import type { WorkerServices } from '../../services.ts';

export interface AccountJobOptions {
  /** Private bucket of the exports; null disables exports (they fail and are marked failed). */
  storage: ExportStorage | null;
  /** `PUBLIC_SITE_URL`. */
  siteUrl: string;
}

function optionsFromEnv(env: WorkerEnv): AccountJobOptions {
  let storage: ExportStorage | null = null;
  try {
    storage = new S3ExportStorage(env);
  } catch {
    storage = null;
  }
  return { storage, siteUrl: env.PUBLIC_SITE_URL };
}

export function createAccountJobs(options?: AccountJobOptions | (() => AccountJobOptions)): JobGroup {
  let resolved: AccountJobOptions | null = null;
  const get = (services: WorkerServices): AccountJobOptions => {
    resolved ??= typeof options === 'function' ? options() : (options ?? optionsFromEnv(services.env));
    return resolved;
  };
  const exportRetryLimit = queueConfig('account.export').retryLimit ?? 0;
  return defineJobGroup({
    name: 'accounts',
    jobs: [
      defineJob({
        queue: 'account.export',
        handler: async (data, { ctx, job, services }) => {
          const { storage, siteUrl } = get(services);
          if (!storage) throw new Error('data exports need R2 credentials (R2_ENDPOINT/R2_ACCOUNT_ID + keys)');
          return runExport(
            { db: ctx.db, jobs: ctx.jobs, clock: ctx.clock, log: ctx.log, storage, siteUrl },
            data.exportId,
            { lastAttempt: job.retryCount >= exportRetryLimit },
          );
        },
      }),
      defineJob({
        queue: 'account.delete',
        handler: async (data, { ctx, services }) => {
          const executed = await executeDueDeletions(
            { db: ctx.db, jobs: ctx.jobs, clock: ctx.clock, log: ctx.log, storage: get(services).storage },
            data.userId,
          );
          return { executed: executed.length };
        },
      }),
      defineJob({
        queue: 'accounts.trust-level',
        handler: async (_data, { ctx }) => {
          const changed = await recomputeTrustLevels(ctx.db);
          ctx.log.info({ changed }, 'trust levels recomputed');
          return { changed };
        },
      }),
      defineJob({
        queue: 'accounts.verify-reminder',
        options: { localConcurrency: 1 },
        handler: async (_data, { ctx, services }) => {
          const result = await remindUnverified(ctx, get(services).siteUrl);
          if (result.sent > 0) ctx.log.info(result, 'verification emails sent again');
          return result;
        },
      }),
      defineJob({
        queue: 'cleanup.sessions',
        handler: async (_data, { ctx, services }) => {
          const result = await cleanupAccountData({
            db: ctx.db,
            clock: ctx.clock,
            log: ctx.log,
            storage: get(services).storage,
          });
          // OAuth link tickets and dead personal access tokens (T1-01, T1-08).
          const now = ctx.clock.now();
          const linkTickets = await purgeOAuthLinkTickets(ctx.db, now);
          const accessTokens = await purgePersonalAccessTokens(ctx.db, now);
          return { ...result, linkTickets, accessTokens };
        },
      }),
    ],
  });
}

export default createAccountJobs();
