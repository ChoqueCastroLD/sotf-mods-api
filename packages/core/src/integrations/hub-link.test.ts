import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { HUB_LINK_TTL_SECONDS, hubLinkClaims, signHubToken } from './hub-link.ts';

describe('Hub of the Forest link token', () => {
  const secret = 'test-secret';
  const now = new Date('2026-12-14T16:00:00Z');
  const claims = hubLinkClaims({ id: 328, handle: 'glad0s', name: 'GLaD0S' }, now, 'jti-1');

  it('carries the user, the audience and a five minute expiry', () => {
    expect(claims).toMatchObject({
      iss: 'sotf-mods.com',
      aud: 'huboftheforest.com',
      sub: '328',
      handle: 'glad0s',
      jti: 'jti-1',
    });
    expect(claims.exp - claims.iat).toBe(HUB_LINK_TTL_SECONDS);
  });

  it('is a standard HS256 JWT any library can verify', () => {
    const token = signHubToken(claims, secret);
    const [head, body, signature] = token.split('.');
    expect(JSON.parse(Buffer.from(head as string, 'base64url').toString())).toEqual({ alg: 'HS256', typ: 'JWT' });
    expect(JSON.parse(Buffer.from(body as string, 'base64url').toString())).toEqual(claims);
    expect(signature).toBe(createHmac('sha256', secret).update(`${head}.${body}`).digest('base64url'));
    expect(signHubToken(claims, 'other-secret')).not.toBe(token);
  });
});
