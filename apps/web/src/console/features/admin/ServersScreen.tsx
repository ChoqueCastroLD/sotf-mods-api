/**
 * `/moderation/admin/servers` — the server directory (T2-09): servers that run the Server Listing
 * mod. Admins feature good ones, hide problems and ban the address a server comes from (stored as
 * a keyed hash, never the IP). Search, filters and page live in the URL; banned hashes are listed
 * below with «Lift ban».
 */
import { m } from '@sotf/i18n/messages';
import { Badge } from '@sotf/ui/badge';
import { Button } from '@sotf/ui/button';
import { cn } from '@sotf/ui/cn';
import { Dialog } from '@sotf/ui/dialog';
import { EmptyState } from '@sotf/ui/empty-state';
import { Field } from '@sotf/ui/field';
import { Icon } from '@sotf/ui/icons';
import { Input } from '@sotf/ui/input';
import { Menu } from '@sotf/ui/menu';
import { Skeleton, SkeletonGroup } from '@sotf/ui/skeleton';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Ban, Eye, EyeOff, MoreHorizontal, Search, Server, Star, StarOff } from 'lucide-react';
import { type FormEvent, useId, useState } from 'react';
import { notify } from '../../lib/notify.ts';
import { FilterBar, FilterSelect, PageNav, SearchField, useListSearch } from '../ranger/controls.tsx';
import {
  type AdminServer,
  adminKeys,
  SERVER_PAGE_SIZES,
  type ServerKindFilter,
  type ServerListParams,
  type ServerState,
  serverBansQuery,
  serversApi,
  serversPageQuery,
} from './api.ts';
import {
  AdminHeader,
  formatCount,
  formatInstant,
  Panel,
  PanelError,
  reportFailure,
  TableScroller,
  tdClasses,
  thClasses,
} from './shared.tsx';

/** The filters and page kept in the URL (absent = default). */
export interface ServersSearch {
  q?: string;
  kind?: ServerKindFilter;
  state?: ServerState;
  page?: number;
  size?: number;
}

const ROUTE = '/moderation/admin/servers';

export function paramsOf(search: ServersSearch): ServerListParams {
  return {
    q: search.q ?? '',
    kind: search.kind,
    state: search.state,
    page: search.page ?? 1,
    size: search.size ?? SERVER_PAGE_SIZES[0],
  };
}

function StatusBadge({ server }: { server: AdminServer }) {
  if (server.banned)
    return (
      <Badge variant="danger" size="sm">
        {m.admin_servers_status_banned()}
      </Badge>
    );
  if (server.hidden)
    return (
      <Badge variant="warning" size="sm">
        {m.admin_servers_status_hidden()}
      </Badge>
    );
  if (!server.online) return <Badge size="sm">{m.admin_servers_status_offline()}</Badge>;
  if (!server.listed)
    return (
      <Badge variant="warning" size="sm">
        {m.admin_servers_status_steam()}
      </Badge>
    );
  return (
    <Badge variant="success" size="sm">
      {m.admin_servers_status_listed()}
    </Badge>
  );
}

export function ServersScreen({ search }: { search: ServersSearch }) {
  const queryClient = useQueryClient();
  const patch = useListSearch(ROUTE);
  const params = paramsOf(search);
  const list = useQuery(serversPageQuery(params));
  const data = list.data;
  const [banning, setBanning] = useState<AdminServer | null>(null);
  const filtersActive = [search.q, search.kind, search.state].filter(Boolean).length;
  const clear = () => patch({ q: undefined, kind: undefined, state: undefined });

  const refresh = () => queryClient.invalidateQueries({ queryKey: adminKeys.servers });

  const update = useMutation({
    mutationFn: ({ server, body }: { server: AdminServer; body: { featured?: boolean; hidden?: boolean } }) =>
      serversApi.update(server.id, body),
    onSuccess: async (server) => {
      await refresh();
      notify.success(m.admin_servers_saved({ name: server.name }));
    },
    onError: (error) => reportFailure(error, m.admin_servers_save_failed()),
  });

  return (
    <div className="grid gap-5">
      <AdminHeader title={m.admin_servers_title()} description={m.admin_servers_description()} />

      <FilterBar
        search={
          <SearchField
            label={m.admin_servers_search()}
            value={params.q}
            maxLength={64}
            onCommit={(value) => patch({ q: value || undefined })}
          />
        }
        activeCount={filtersActive}
        onClear={clear}
      >
        <FilterSelect<ServerKindFilter>
          label={m.admin_servers_filter_kind()}
          allLabel={m.admin_servers_kind_any()}
          value={search.kind}
          options={[
            { value: 'dedicated', label: m.admin_servers_kind_dedicated() },
            { value: 'lobby', label: m.admin_servers_kind_lobby() },
          ]}
          onChange={(value) => patch({ kind: value })}
        />
        <FilterSelect<ServerState>
          label={m.admin_servers_filter_state()}
          allLabel={m.admin_servers_state_all()}
          value={search.state}
          options={[
            { value: 'online', label: m.admin_servers_state_online() },
            { value: 'offline', label: m.admin_servers_state_offline() },
            { value: 'hidden', label: m.admin_servers_state_hidden() },
            { value: 'unlisted', label: m.admin_servers_state_unlisted() },
          ]}
          onChange={(value) => patch({ state: value })}
        />
      </FilterBar>

      {list.isPending ? (
        <SkeletonGroup label={m.admin_servers_loading()} className="grid gap-2">
          {Array.from({ length: 8 }, (_, index) => (
            <Skeleton key={index} className="h-11 w-full" />
          ))}
        </SkeletonGroup>
      ) : list.isError ? (
        <PanelError error={list.error} onRetry={() => void list.refetch()} />
      ) : !data || data.total === 0 ? (
        filtersActive === 0 ? (
          <EmptyState
            icon={<Icon icon={Server} size={32} />}
            title={m.admin_servers_empty_title()}
            description={m.admin_servers_empty_text()}
          />
        ) : (
          <EmptyState
            icon={<Icon icon={Search} size={32} />}
            title={m.admin_servers_no_results_title()}
            description={m.admin_servers_no_results_text()}
            action={
              <Button variant="secondary" onClick={clear}>
                {m.admin_servers_clear()}
              </Button>
            }
          />
        )
      ) : (
        <div
          className={cn('grid gap-4 transition-opacity duration-(--dur-fast)', list.isPlaceholderData && 'opacity-60')}
        >
          <TableScroller label={m.admin_servers_table_label()}>
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">{m.admin_servers_table_label()}</caption>
              <thead className="bg-sunken">
                <tr>
                  <th scope="col" className={thClasses}>
                    {m.admin_servers_col_server()}
                  </th>
                  <th scope="col" className={thClasses}>
                    {m.admin_servers_col_players()}
                  </th>
                  <th scope="col" className={thClasses}>
                    {m.admin_servers_col_status()}
                  </th>
                  <th scope="col" className={thClasses}>
                    {m.admin_servers_col_seen()}
                  </th>
                  <th scope="col" className={thClasses}>
                    <span className="sr-only">{m.admin_col_actions()}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((server) => (
                  <tr key={server.id} className="border-t border-border">
                    <th scope="row" className={`${tdClasses} text-start font-normal`}>
                      <span className="flex flex-wrap items-center gap-2 font-semibold text-fg">
                        {server.name}
                        {server.featured ? (
                          <Badge variant="featured" size="sm" icon={<Icon icon={Star} size={12} />}>
                            {m.admin_servers_featured()}
                          </Badge>
                        ) : null}
                        {server.verified ? (
                          <Badge variant="success" size="sm">
                            {m.admin_servers_verified()}
                          </Badge>
                        ) : null}
                      </span>
                      <span className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-fg-muted">
                        <span>
                          {server.kind === 'dedicated'
                            ? m.admin_servers_kind_dedicated()
                            : m.admin_servers_kind_lobby()}
                        </span>
                        {server.address ? (
                          <span className="font-mono">
                            {server.address}:{server.gamePort}
                          </span>
                        ) : null}
                        <span>{m.admin_servers_mods({ count: server.modsCount })}</span>
                        <span className="font-mono" title={server.ipHash}>
                          {server.ipHash.slice(0, 12)}
                        </span>
                      </span>
                    </th>
                    <td className={`${tdClasses} whitespace-nowrap tabular-nums text-fg-muted`}>
                      {formatCount(server.players)} / {formatCount(server.maxPlayers)}
                    </td>
                    <td className={tdClasses}>
                      <StatusBadge server={server} />
                    </td>
                    <td className={`${tdClasses} whitespace-nowrap text-fg-muted`}>
                      <time dateTime={server.lastSeen}>{formatInstant(server.lastSeen)}</time>
                    </td>
                    <td className={`${tdClasses} text-end`}>
                      <Menu
                        align="end"
                        trigger={
                          <Button variant="icon" size="sm" aria-label={m.admin_actions_for({ name: server.name })}>
                            <Icon icon={MoreHorizontal} size={18} />
                          </Button>
                        }
                        items={[
                          {
                            type: 'item',
                            label: server.featured ? m.admin_servers_unfeature() : m.admin_servers_feature(),
                            icon: <Icon icon={server.featured ? StarOff : Star} size={16} />,
                            onSelect: () => update.mutate({ server, body: { featured: !server.featured } }),
                          },
                          {
                            type: 'item',
                            label: server.hidden ? m.admin_servers_unhide() : m.admin_servers_hide(),
                            icon: <Icon icon={server.hidden ? Eye : EyeOff} size={16} />,
                            onSelect: () => update.mutate({ server, body: { hidden: !server.hidden } }),
                          },
                          ...(server.banned
                            ? []
                            : [
                                { type: 'separator' as const },
                                {
                                  type: 'item' as const,
                                  label: m.admin_servers_ban(),
                                  icon: <Icon icon={Ban} size={16} />,
                                  danger: true,
                                  onSelect: () => setBanning(server),
                                },
                              ]),
                        ]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroller>
          <PageNav
            page={data.page}
            totalPages={data.totalPages}
            total={data.total}
            pageSize={data.pageSize}
            sizes={SERVER_PAGE_SIZES}
            onPage={(page) => patch({ page: page > 1 ? page : undefined })}
            onPageSize={(size) => patch({ size: size === SERVER_PAGE_SIZES[0] ? undefined : size })}
          />
        </div>
      )}

      <BansPanel />
      <BanDialog server={banning} onClose={() => setBanning(null)} onDone={refresh} />
    </div>
  );
}

function BanDialog({
  server,
  onClose,
  onDone,
}: {
  server: AdminServer | null;
  onClose: () => void;
  onDone: () => Promise<unknown>;
}) {
  const formId = useId();
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);
  const close = () => {
    setReason('');
    onClose();
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!server) return;
    setSaving(true);
    try {
      await serversApi.ban(server.ipHash, reason.trim());
      await onDone();
      notify.success(m.admin_servers_banned_done());
      close();
    } catch (error) {
      reportFailure(error, m.admin_servers_ban_failed());
    } finally {
      setSaving(false);
    }
  };
  return (
    <Dialog
      open={server !== null}
      onOpenChange={(open) => {
        if (!open) close();
      }}
      title={m.admin_servers_ban_title({ name: server?.name ?? '' })}
      description={m.admin_servers_ban_text()}
      footer={
        <>
          <Button variant="ghost" onClick={close}>
            {m.settings_cancel()}
          </Button>
          <Button variant="danger" type="submit" form={formId} loading={saving}>
            {m.admin_servers_ban_confirm()}
          </Button>
        </>
      }
    >
      <form id={formId} className="grid gap-4" onSubmit={(event) => void submit(event)}>
        <Field label={m.admin_servers_ban_reason()}>
          <Input value={reason} maxLength={200} onChange={(event) => setReason(event.target.value)} />
        </Field>
      </form>
    </Dialog>
  );
}

function BansPanel() {
  const queryClient = useQueryClient();
  const bans = useQuery(serverBansQuery);
  const unban = useMutation({
    mutationFn: (ipHash: string) => serversApi.unban(ipHash),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: adminKeys.servers });
      notify.success(m.admin_servers_unbanned_done());
    },
    onError: (error) => reportFailure(error, m.admin_servers_ban_failed()),
  });
  return (
    <Panel title={m.admin_servers_bans_title()} description={m.admin_servers_bans_description()}>
      {bans.isPending ? (
        <Skeleton className="h-11 w-full" />
      ) : bans.isError ? (
        <PanelError error={bans.error} onRetry={() => void bans.refetch()} />
      ) : bans.data.items.length === 0 ? (
        <p className="text-sm text-fg-muted">{m.admin_servers_bans_empty()}</p>
      ) : (
        <TableScroller label={m.admin_servers_bans_title()}>
          <table className="w-full border-collapse text-sm">
            <thead className="bg-sunken">
              <tr>
                <th scope="col" className={thClasses}>
                  {m.admin_servers_col_hash()}
                </th>
                <th scope="col" className={thClasses}>
                  {m.admin_servers_col_reason()}
                </th>
                <th scope="col" className={thClasses}>
                  {m.admin_servers_col_servers()}
                </th>
                <th scope="col" className={thClasses}>
                  {m.admin_servers_col_banned_at()}
                </th>
                <th scope="col" className={thClasses}>
                  <span className="sr-only">{m.admin_col_actions()}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {bans.data.items.map((ban) => (
                <tr key={ban.ipHash} className="border-t border-border">
                  <th
                    scope="row"
                    className={`${tdClasses} text-start font-mono text-xs font-normal`}
                    title={ban.ipHash}
                  >
                    {ban.ipHash.slice(0, 16)}
                  </th>
                  <td className={`${tdClasses} text-fg-muted`}>{ban.reason || '-'}</td>
                  <td className={`${tdClasses} tabular-nums text-fg-muted`}>{formatCount(ban.servers)}</td>
                  <td className={`${tdClasses} whitespace-nowrap text-fg-muted`}>
                    <time dateTime={ban.createdAt}>{formatInstant(ban.createdAt)}</time>
                  </td>
                  <td className={`${tdClasses} text-end`}>
                    <Button
                      variant="secondary"
                      size="sm"
                      loading={unban.isPending && unban.variables === ban.ipHash}
                      onClick={() => unban.mutate(ban.ipHash)}
                    >
                      {m.admin_servers_unban()}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableScroller>
      )}
    </Panel>
  );
}
