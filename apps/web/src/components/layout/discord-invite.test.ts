import { describe, expect, it } from 'vitest';
import { INVITE_SNOOZE_MS, readInvite, recordInvite, shouldOfferInvite } from './discord-invite.ts';

const NOW = Date.UTC(2026, 11, 4);

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe('Discord invitation', () => {
  it('offers it on a first visit to a normal page', () => {
    expect(shouldOfferInvite('/mods', NOW, false, null)).toBe(true);
    expect(shouldOfferInvite('/es/mods/user/mod', NOW, false, null)).toBe(true);
  });

  it('stays quiet on account pages and for automated browsers', () => {
    for (const path of ['/login', '/es/register', '/reset-password', '/oauth/discord/callback']) {
      expect(shouldOfferInvite(path, NOW, false, null)).toBe(false);
    }
    expect(shouldOfferInvite('/', NOW, true, null)).toBe(false);
  });

  it('never comes back after joining and waits 45 days after «Not now»', () => {
    expect(shouldOfferInvite('/', NOW, false, { state: 'joined', at: 0 })).toBe(false);
    expect(shouldOfferInvite('/', NOW, false, { state: 'later', at: NOW - 1000 })).toBe(false);
    expect(shouldOfferInvite('/', NOW, false, { state: 'later', at: NOW - INVITE_SNOOZE_MS })).toBe(true);
  });

  it('round-trips the answer and ignores corrupt values', () => {
    const storage = memoryStorage();
    recordInvite('later', NOW, storage);
    expect(readInvite(storage)).toEqual({ state: 'later', at: NOW });
    storage.setItem('sotf-discord-invite', '{oops');
    expect(readInvite(storage)).toBeNull();
  });
});
