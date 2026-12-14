/**
 * Link with Hub of the Forest (the official Discord's site, huboftheforest.com).
 *
 * The site sends a signed-in user to `HUB_LINK_URL?token=…`; Hub signs the user in with Discord and
 * stores the pair (Discord id, SOTF Mods user id), so its bot can use the public profile API for
 * roles and milestones. Unlinking happens on Hub.
 *
 * The token is a standard JWT (HS256) signed with a secret shared with Hub (`HUB_LINK_SECRET`):
 *
 *   header  {"alg":"HS256","typ":"JWT"}
 *   payload {"iss":"sotf-mods.com","aud":"huboftheforest.com","sub":"<user id>",
 *            "handle":"<handle>","name":"<display name>","iat":…,"exp":iat+300,"jti":"<uuid>"}
 *
 * Hub must check the signature, `aud`, `exp` and that `jti` was not used before, and should show
 * «Link Discord X to SOTF Mods @handle?» before saving: someone could send a victim their own link.
 */
import { createHmac, randomUUID } from 'node:crypto';
import { sql } from 'drizzle-orm';
import type { Ctx } from '../kernel/context.ts';
import { errors } from '../kernel/errors.ts';

export const HUB_LINK_DEFAULT_URL = 'https://huboftheforest.com/linksotfmods';
export const HUB_LINK_TTL_SECONDS = 300;

export interface HubLinkClaims {
  iss: 'sotf-mods.com';
  aud: 'huboftheforest.com';
  sub: string;
  handle: string;
  name: string;
  iat: number;
  exp: number;
  jti: string;
}

function base64url(input: string | Buffer): string {
  return Buffer.from(input).toString('base64url');
}

/** Signs the claims as an HS256 JWT. */
export function signHubToken(claims: HubLinkClaims, secret: string): string {
  const head = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = base64url(JSON.stringify(claims));
  const signature = createHmac('sha256', secret).update(`${head}.${body}`).digest('base64url');
  return `${head}.${body}.${signature}`;
}

export function hubLinkClaims(
  user: { id: number; handle: string; name: string },
  now: Date,
  jti: string = randomUUID(),
): HubLinkClaims {
  const iat = Math.floor(now.getTime() / 1000);
  return {
    iss: 'sotf-mods.com',
    aud: 'huboftheforest.com',
    sub: String(user.id),
    handle: user.handle,
    name: user.name,
    iat,
    exp: iat + HUB_LINK_TTL_SECONDS,
    jti,
  };
}

/** Where to send the signed-in user: Hub's link page with a fresh token. */
export async function hubLinkLocation(
  ctx: Ctx,
  config: { secret: string | undefined; url?: string | undefined },
): Promise<string> {
  const actor = ctx.actor;
  if (!actor) throw errors.unauthenticated();
  if (!config.secret) throw errors.unavailable('Linking with Hub of the Forest is not configured');
  const res = await ctx.db.execute<{ slug: string; name: string }>(sql`
    SELECT u."slug", coalesce(nullif(u."displayName", ''), u."name") AS "name"
      FROM "User" u WHERE u."id" = ${actor.userId}`);
  const row = res.rows[0];
  if (!row) throw errors.unauthenticated();
  const token = signHubToken(
    hubLinkClaims({ id: actor.userId, handle: row.slug, name: row.name }, ctx.clock.now()),
    config.secret,
  );
  const url = new URL(config.url || HUB_LINK_DEFAULT_URL);
  url.searchParams.set('token', token);
  return url.href;
}
