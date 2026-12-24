/**
 * «Errors» of the mod editor: what fails for the players who use the mod with SotF Mods Launcher
 * (latest version, last 14 days), most players first, with the part of the log that names the mod.
 * Anonymous: no names, no ids, nothing else from the player's log.
 */

import { EmptyState } from '@sotf/ui/empty-state';
import { Icon } from '@sotf/ui/icons';
import { Skeleton } from '@sotf/ui/skeleton';
import { useQuery } from '@tanstack/react-query';
import { CircleCheck } from 'lucide-react';
import { CodeBlock } from '../../../components/CodeBlock.tsx';
import { modErrorsQuery } from '../api.ts';
import { number } from '../format.ts';
import { bt } from '../i18n.ts';

export function ErrorsTab({ modId }: { modId: number }) {
  const query = useQuery(modErrorsQuery(modId));
  if (query.isPending) return <Skeleton className="h-48" />;
  if (query.isError) return <p className="text-sm text-fg-muted">{bt('basecamp_errors_failed')}</p>;
  const { players, affected, errors, days } = query.data;
  if (players === 0) {
    return (
      <EmptyState
        headingLevel={3}
        title={bt('basecamp_errors_none_title')}
        description={bt('basecamp_errors_none_text', { days })}
      />
    );
  }
  return (
    <div className="grid gap-5">
      <p className="max-w-(--container-prose) text-sm text-fg-muted">
        <strong className="font-semibold text-fg">
          {bt('basecamp_errors_summary', { affected: number(affected), players: number(players) })}
        </strong>{' '}
        {bt('basecamp_errors_intro', { days })}
      </p>
      {errors.length === 0 ? (
        <p className="flex items-center gap-2 text-sm text-fg">
          <Icon icon={CircleCheck} size={16} className="text-success" />
          {bt('basecamp_errors_clean')}
        </p>
      ) : (
        <ul className="grid gap-3">
          {errors.map((error) => (
            <li key={`${error.message}|${error.lastAt}`} className="rounded-lg border border-border bg-surface p-4">
              <p className="font-mono text-sm break-words text-fg">{error.message}</p>
              <p className="mt-1.5 text-xs text-fg-muted tabular-nums">
                {bt('basecamp_errors_counts', { players: error.players, reports: error.reports })}
                {error.crashes > 0 ? `, ${bt('basecamp_errors_crashes', { count: error.crashes })}` : ''}
              </p>
              {error.stack ? (
                <details className="mt-3">
                  <summary className="cursor-pointer text-sm font-medium text-link">
                    {bt('basecamp_errors_stack')}
                  </summary>
                  <CodeBlock className="mt-2 max-h-96 overflow-auto rounded-md bg-sunken p-3 font-mono text-xs leading-relaxed break-words whitespace-pre-wrap text-fg">
                    {error.stack}
                  </CodeBlock>
                </details>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
