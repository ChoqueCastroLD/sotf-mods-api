/**
 * When the Discord invitation (`DiscordInvite.astro`) may open by itself, and what the visitor
 * answered. Stored in `localStorage` only.
 */

export const INVITE_STORAGE_KEY = 'sotf-discord-invite';

/** «Not now» (or closing it) hides the invitation for this long. */
export const INVITE_SNOOZE_MS = 45 * 24 * 60 * 60 * 1000;

/** Pages where an interruption gets in the way (sign in, sign up, account recovery, OAuth). */
const QUIET_PATHS =
  /^(?:\/[a-z]{2})?\/(?:login|register|logout|forgot-password|reset-password|verify-email|unsubscribe|oauth)(?:\/|$)/;

export interface InviteRecord {
  state: 'joined' | 'later';
  at: number;
}

export function readInvite(storage: Pick<Storage, 'getItem'> | null = safeStorage()): InviteRecord | null {
  try {
    const raw = storage?.getItem(INVITE_STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<InviteRecord>;
    if ((value.state === 'joined' || value.state === 'later') && typeof value.at === 'number') {
      return { state: value.state, at: value.at };
    }
  } catch {
    // Corrupt or blocked storage: behave as if nothing was stored.
  }
  return null;
}

export function recordInvite(
  state: InviteRecord['state'],
  now = Date.now(),
  storage: Pick<Storage, 'setItem'> | null = safeStorage(),
): void {
  try {
    storage?.setItem(INVITE_STORAGE_KEY, JSON.stringify({ state, at: now }));
  } catch {
    // Private mode or full storage: the invitation may simply show again later.
  }
}

export function shouldOfferInvite(
  pathname: string,
  now: number,
  automated: boolean,
  record: InviteRecord | null = readInvite(),
): boolean {
  if (automated || QUIET_PATHS.test(pathname)) return false;
  if (!record) return true;
  if (record.state === 'joined') return false;
  return now - record.at >= INVITE_SNOOZE_MS;
}

function safeStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}
