/**
 * `/moderation/modpacks`: modpacks go live as soon as a member creates them; moderators read their
 * mods and incompatible pairs here, take one down, or publish it again.
 */
import { m } from '@sotf/i18n/messages';
import { Badge } from '@sotf/ui/badge';
import { Button } from '@sotf/ui/button';
import { Icon } from '@sotf/ui/icons';
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, EyeOff, Undo2 } from 'lucide-react';
import { useState } from 'react';
import { ListPager } from '../../components/ListPager.tsx';
import { api } from '../../lib/api.ts';
import { notify } from '../../lib/notify.ts';
import { formatInstant } from '../admin/shared.tsx';
import { reportFailure } from '../basecamp/shared.tsx';
import { type ModpackCard, modpackKeys, reviewQuery } from './api.ts';

type Tab = 'published' | 'pending';

const PAGE_SIZE = 24;

function PackDetail({ id }: { id: number }) {
  const detail = useQuery({
    queryKey: ['modpacks', 'review-detail', id],
    queryFn: ({ signal }) => api.kits.getForReview({ params: { id } }, { signal }),
  });
  if (detail.isPending) return <p className="text-sm text-fg-muted">{m.modpacks_review_loading()}</p>;
  if (detail.isError) return <p className="text-sm text-danger">{m.modpacks_review_load_failed()}</p>;
  const pack = detail.data;
  return (
    <div className="grid gap-3">
      {pack.descriptionMd ? <p className="whitespace-pre-line text-sm text-fg">{pack.descriptionMd}</p> : null}
      {pack.conflictPairs.length > 0 ? (
        <div className="flex items-start gap-2 text-sm text-danger">
          <Icon icon={AlertTriangle} size={16} className="mt-0.5 shrink-0" />
          <span className="grid gap-1">
            {pack.conflictPairs.map(([a, b]) => (
              <span key={`${a} ${b}`}>{m.modpacks_conflict_pair({ a, b })}</span>
            ))}
          </span>
        </div>
      ) : null}
      <ol className="grid gap-1 text-sm">
        {pack.items.map((item) => (
          <li key={item.mod.id} className="flex flex-wrap items-center gap-2">
            <a href={item.mod.canonicalPath} className="font-medium text-fg hover:text-link">
              {item.mod.name}
            </a>
            <span className="readout text-fg-subtle">{item.mod.manifestId}</span>
            {item.isAutoDependency ? (
              <Badge variant="neutral" size="sm">
                {m.modpacks_dependency()}
              </Badge>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Row({ pack, tab, onDone }: { pack: ModpackCard; tab: Tab; onDone: () => void }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const decide = async (approved: boolean) => {
    setBusy(true);
    try {
      await api.kits.setApproval({ params: { id: pack.id }, body: { approved } });
      notify.success(
        approved ? m.modpacks_review_approved({ name: pack.name }) : m.modpacks_review_unapproved({ name: pack.name }),
      );
      onDone();
    } catch (error) {
      reportFailure(error, m.modpacks_review_failed());
    } finally {
      setBusy(false);
    }
  };
  return (
    <li className="grid gap-3 border-b border-border py-3 last:border-b-0">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="grid min-w-0 flex-1 basis-64 gap-0.5">
          {tab === 'published' ? (
            <a href={pack.canonicalPath} className="truncate font-semibold text-fg hover:text-link">
              {pack.name}
            </a>
          ) : (
            <span className="truncate font-semibold text-fg">{pack.name}</span>
          )}
          <span className="flex flex-wrap gap-x-3 text-xs text-fg-muted">
            <span>@{pack.owner.handle}</span>
            <span>{m.modpacks_mods_count({ count: pack.itemsCount })}</span>
            <span>{m.modpacks_created({ date: formatInstant(pack.createdAt) })}</span>
          </span>
        </div>
        <span className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? m.modpacks_review_hide() : m.modpacks_review_show()}
          </Button>
          {tab === 'pending' ? (
            <Button size="sm" loading={busy} icon={<Icon icon={Undo2} size={14} />} onClick={() => void decide(true)}>
              {m.modpacks_review_approve()}
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              loading={busy}
              icon={<Icon icon={EyeOff} size={14} />}
              onClick={() => void decide(false)}
            >
              {m.modpacks_review_unapprove()}
            </Button>
          )}
        </span>
      </div>
      {open ? <PackDetail id={pack.id} /> : null}
    </li>
  );
}

export function ModpackReviewScreen() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>('published');
  const [page, setPage] = useState(1);
  const down = useQuery({ ...reviewQuery(tab === 'pending' ? page : 1), placeholderData: keepPreviousData });
  const published = useQuery({
    queryKey: ['modpacks', 'published', page],
    queryFn: ({ signal }) => api.kits.list({ query: { sort: 'new', page, pageSize: PAGE_SIZE } }, { signal }),
    enabled: tab === 'published',
    placeholderData: keepPreviousData,
  });
  const refresh = () => void queryClient.invalidateQueries({ queryKey: modpackKeys.all });
  const list = tab === 'pending' ? down : published;
  const items = list.data?.items ?? [];
  const total = list.data?.total ?? 0;

  return (
    <div className="grid gap-6">
      <header className="grid gap-1">
        <h1 className="text-2xl font-bold text-fg">{m.modpacks_review_title()}</h1>
        <p className="max-w-prose text-sm text-fg-muted">{m.modpacks_review_description()}</p>
      </header>
      <div className="grid gap-2">
        <div role="tablist" aria-label={m.modpacks_review_title()} className="flex gap-1 border-b border-border">
          {(['published', 'pending'] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              onClick={() => {
                setTab(value);
                setPage(1);
              }}
              className="-mb-px border-b-2 border-transparent px-3 py-2 text-sm font-medium text-fg-muted hover:text-fg aria-selected:border-primary aria-selected:text-fg max-md:min-h-11"
            >
              {value === 'pending'
                ? m.modpacks_review_tab_pending({ count: down.data?.total ?? 0 })
                : m.modpacks_review_tab_published()}
            </button>
          ))}
        </div>
        {list.isPending ? <p className="py-3 text-sm text-fg-muted">{m.modpacks_review_loading()}</p> : null}
        {list.isError ? <p className="py-3 text-sm text-danger">{m.modpacks_review_load_failed()}</p> : null}
        {list.isSuccess && items.length === 0 ? (
          <p className="py-3 text-sm text-fg-muted">
            {tab === 'pending' ? m.modpacks_review_empty() : m.modpacks_review_published_empty()}
          </p>
        ) : null}
        <ul className="grid">
          {items.map((pack) => (
            <Row key={pack.id} pack={pack} tab={tab} onDone={refresh} />
          ))}
        </ul>
        {total > PAGE_SIZE ? (
          <ListPager
            page={page}
            totalPages={Math.ceil(total / PAGE_SIZE)}
            total={total}
            pageSize={PAGE_SIZE}
            onPage={setPage}
            busy={list.isPlaceholderData}
          />
        ) : null}
      </div>
    </div>
  );
}
