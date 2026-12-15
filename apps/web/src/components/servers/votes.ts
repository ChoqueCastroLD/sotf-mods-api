/**
 * `/servers` in the browser: upvotes and «copy address».
 *
 * The cached HTML renders each vote button as a sign-in link, the same for everyone. For signed-in
 * visitors one lookup (`GET /api/v2/me/server-votes/lookup`) marks the servers they upvoted and
 * turns the links into toggles (`aria-pressed`). The change is optimistic and rolls back with a
 * toast when the API refuses it (unverified email, rate limit, server gone offline).
 */
import { type ApiFailure, apiCall } from '../../scripts/mod/api.ts';
import { whenSession } from '../../scripts/mod/session.ts';
import { toast } from '../../scripts/mod/toast.ts';

export interface ServerVoteMessages {
  verify: string;
  rate: string;
  gone: string;
  error: string;
  copied: string;
  copyFailed: string;
}

function failureText(messages: ServerVoteMessages, reason: ApiFailure, status: number): string {
  if (reason === 'email') return messages.verify;
  if (reason === 'rate') return messages.rate;
  if (status === 404) return messages.gone;
  return messages.error;
}

function setState(button: HTMLElement, voted: boolean, votes: number): void {
  button.setAttribute('aria-pressed', voted ? 'true' : 'false');
  button.dataset.votes = String(votes);
  const count = button.querySelector('[data-vote-count]');
  if (count) count.textContent = new Intl.NumberFormat(document.documentElement.lang || 'en').format(votes);
}

export function initServerVotes(root: ParentNode, messages: ServerVoteMessages): void {
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-copy-address]')) {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copyAddress ?? '');
        toast(messages.copied, undefined, 'success');
      } catch {
        toast(messages.copyFailed, undefined, 'error');
      }
    });
  }

  const buttons = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[data-server-vote]'));
  if (buttons.length === 0) return;
  void (async () => {
    const session = await whenSession();
    if (!session) return;
    const ids = buttons.map((button) => button.dataset.serverVote ?? '').filter(Boolean);
    const query = ids.map((id) => `server=${encodeURIComponent(id)}`).join('&');
    const lookup = await apiCall<{ servers: string[] }>('GET', `/api/v2/me/server-votes/lookup?${query}`);
    const mine = new Set(lookup.ok ? lookup.data.servers : []);
    for (const button of buttons) {
      button.setAttribute('role', 'button');
      button.removeAttribute('title');
      setState(button, mine.has(button.dataset.serverVote ?? ''), Number(button.dataset.votes) || 0);
      button.addEventListener('click', async (event) => {
        event.preventDefault();
        if (button.getAttribute('aria-busy') === 'true') return;
        const id = button.dataset.serverVote ?? '';
        const voted = button.getAttribute('aria-pressed') === 'true';
        const before = Number(button.dataset.votes) || 0;
        setState(button, !voted, Math.max(0, before + (voted ? -1 : 1)));
        button.setAttribute('aria-busy', 'true');
        const url = `/api/v2/servers/${encodeURIComponent(id)}/vote`;
        const result = await apiCall<{ voted: boolean; votes: number }>(voted ? 'DELETE' : 'PUT', url);
        button.removeAttribute('aria-busy');
        if (!result.ok) {
          setState(button, voted, before);
          toast(failureText(messages, result.reason, result.status), undefined, 'error');
          return;
        }
        setState(button, result.data.voted, result.data.votes);
      });
    }
  })();
}
