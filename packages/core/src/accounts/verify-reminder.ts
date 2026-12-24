/**
 * One more verification email (2026-12). More than half of the new accounts never opened the first
 * one (its link lasts 24 hours), and an unverified account cannot comment, review or vote. So an
 * account still unverified about a day after signing up gets a fresh link, once and never again.
 */
import { sql } from 'drizzle-orm';
import { siteLink } from '../auth/service.ts';
import { issueAuthToken } from '../auth/tokens-store.ts';
import { queueEmail } from '../email/outbox.ts';
import type { Ctx } from '../kernel/context.ts';

const HOUR_MS = 3_600_000;
/** Age of the account when it is reminded. The upper bound keeps old accounts out for good. */
export const VERIFY_REMINDER_HOURS = { from: 20, to: 48 } as const;

export async function remindUnverified(ctx: Ctx, siteUrl: string): Promise<{ sent: number }> {
  const now = ctx.clock.now();
  const res = await ctx.db.execute<{ id: number; email: string; name: string; locale: string | null }>(sql`
    SELECT u."id", u."email", coalesce(nullif(btrim(u."displayName"), ''), u."name") AS "name",
           u."settings"->>'locale' AS "locale"
      FROM "User" u
     WHERE u."emailVerifiedAt" IS NULL AND u."deletedAt" IS NULL AND u."bannedAt" IS NULL
       AND u."createdAt" >= ${new Date(now.getTime() - VERIFY_REMINDER_HOURS.to * HOUR_MS)}
       AND u."createdAt" < ${new Date(now.getTime() - VERIFY_REMINDER_HOURS.from * HOUR_MS)}
       AND NOT EXISTS (SELECT 1 FROM "EmailOutbox" e
                        WHERE e."userId" = u."id" AND e."dedupeKey" = 'auth.verify_reminder:' || u."id")
     ORDER BY u."id" LIMIT 200`);
  for (const row of res.rows) {
    await ctx.db.transaction(async (tx) => {
      const locale = row.locale ?? 'en';
      const issued = await issueAuthToken(tx, { userId: row.id, kind: 'email_verify', now });
      await queueEmail(tx, ctx.jobs, {
        userId: row.id,
        to: row.email,
        template: 'auth.verify_email',
        locale,
        payload: {
          displayName: row.name,
          url: `${siteLink(siteUrl, locale, '/verify-email')}?token=${issued.token}`,
          expiresHours: 24,
        },
        dedupeKey: `auth.verify_reminder:${row.id}`,
      });
    });
  }
  return { sent: res.rows.length };
}
