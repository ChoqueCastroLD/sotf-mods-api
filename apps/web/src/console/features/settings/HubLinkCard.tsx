/**
 * Settings → Security → Hub of the Forest: sends the user to the official Discord's site with a
 * signed, short-lived token (`GET /api/v2/me/hub-link`), where they sign in with Discord and the
 * link is stored. Unlinking happens on Hub. Hidden unless the server has the shared secret.
 */
import { m } from '@sotf/i18n/messages';
import { ButtonLink } from '@sotf/ui/button';
import { useSuspenseQuery } from '@tanstack/react-query';
import { DISCORD_ICON_PATH } from '../../../components/layout/nav-items.ts';
import { connectionsQuery } from './api.ts';
import { SettingsCard } from './layout.tsx';

export function HubLinkCard() {
  const { data } = useSuspenseQuery(connectionsQuery);
  if (!data.hubLink) return null;
  return (
    <SettingsCard id="security-hub" title={m.oauth_hub_title()} description={m.oauth_hub_text()}>
      <ButtonLink href="/api/v2/me/hub-link" size="sm" className="justify-self-start">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false">
          <path d={DISCORD_ICON_PATH} />
        </svg>
        {m.oauth_hub_action()}
      </ButtonLink>
    </SettingsCard>
  );
}
