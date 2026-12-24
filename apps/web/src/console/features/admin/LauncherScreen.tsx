/**
 * `/moderation/admin/launcher` — SotF Mods Launcher telemetry (admins): installs active per day,
 * week and month, new installs and installer runs, launcher versions, how often and how long it is
 * used, the most used mods, pages and buttons, errors by place and reason, crashes by suspect mod
 * and a search by `SML-…` code that opens the full report with its logs. Data is anonymous (random
 * install ids, no IP) and kept 90 days.
 */
import { m } from '@sotf/i18n/messages';
import { Badge } from '@sotf/ui/badge';
import { Button } from '@sotf/ui/button';
import { cn } from '@sotf/ui/cn';
import { ChartFigure } from '@sotf/ui/domain';
import { EmptyState } from '@sotf/ui/empty-state';
import { Select } from '@sotf/ui/select';
import { Skeleton } from '@sotf/ui/skeleton';
import { useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useCallback, useState } from 'react';
import { CategoryFigure } from '../basecamp/charts/figures.tsx';
import { type SeriesSpec, TimeSeriesChart } from '../basecamp/charts/lazy.tsx';
import { dayLabel, number } from '../basecamp/format.ts';
import { SearchField } from '../ranger/controls.tsx';
import {
  type LauncherCrash,
  type LauncherRange,
  type LauncherStats,
  launcherCrashQuery,
  launcherStatsQuery,
} from './api.ts';
import {
  AdminHeader,
  formatCount,
  formatInstant,
  Panel,
  PanelError,
  TableScroller,
  tdClasses,
  thClasses,
} from './shared.tsx';

type Day = LauncherStats['days'][number];
type Row = LauncherStats['breakdowns'][string][number];

const RANGES: readonly LauncherRange[] = ['7d', '30d', '90d'];
const CODE = /^SML-[A-Z0-9]{2,12}(-[A-Z0-9]{2,12}){0,3}$/i;
const ALL = 'all';
const LOGS = ['errors', 'game', 'unityCrash'] as const;

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="grid content-start gap-1 rounded-lg border border-border bg-surface p-3">
      <span className="text-xs text-fg-muted">{label}</span>
      <span className="text-2xl font-bold text-fg tabular-nums">{value}</span>
      {hint && <span className="text-xs text-fg-subtle">{hint}</span>}
    </div>
  );
}

function Series({
  title,
  days,
  series,
  kind,
}: {
  title: string;
  days: readonly Day[];
  series: ReadonlyArray<{ key: keyof Day; label: string }>;
  kind: 'area' | 'line' | 'bar';
}) {
  const specs: SeriesSpec[] = series.map((s) => ({ key: String(s.key), label: s.label }));
  const data = days.map((d) => {
    const row: { day: string } & Record<string, number | string> = { day: d.day };
    for (const s of series) row[String(s.key)] = d[s.key];
    return row;
  });
  const rows = days.map((d) => {
    const row: { label: string } & Record<string, number | string | null> = { label: dayLabel(d.day, true) };
    for (const s of series) row[String(s.key)] = d[s.key];
    return row;
  });
  return (
    <ChartFigure title={title} series={specs} rows={rows} rowHeader={m.admin_traffic_day()} height={240}>
      <TimeSeriesChart
        data={data}
        series={specs}
        kind={kind}
        title={title}
        height={240}
        formatDay={(day) => dayLabel(day)}
        formatDayLong={(day) => dayLabel(day, true)}
        formatValue={number}
      />
    </ChartFigure>
  );
}

function Breakdown({
  title,
  rows,
  value = 'installs',
  colorIndex,
  limit = 12,
}: {
  title: string;
  rows: readonly Row[] | undefined;
  value?: 'installs' | 'count';
  colorIndex?: number;
  limit?: number;
}) {
  const top = (rows ?? []).slice(0, limit).map((row) => ({ label: row.key, value: row[value] }));
  return (
    <CategoryFigure
      title={title}
      rowHeader={title}
      valueLabel={value === 'installs' ? m.admin_launcher_installs() : m.admin_launcher_times()}
      rows={top}
      {...(colorIndex !== undefined ? { colorIndex } : {})}
    />
  );
}

function Table({ label, head, children }: { label: string; head: readonly string[]; children: React.ReactNode }) {
  return (
    <TableScroller label={label}>
      <table className="w-full text-sm">
        <thead>
          <tr>
            {head.map((title, index) => (
              <th key={title} className={cn(thClasses, index > 0 && 'text-end')}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </TableScroller>
  );
}

const num = cn(tdClasses, 'text-end tabular-nums');

export function LauncherScreen({ range, code, launcher }: { range: LauncherRange; code: string; launcher: string }) {
  const { data } = useSuspenseQuery(launcherStatsQuery(range, launcher));
  const versions = (data.breakdowns.version ?? []).map((row) => row.key).filter((key) => key !== '?');
  if (launcher && !versions.includes(launcher)) versions.unshift(launcher);
  const navigate = useNavigate();
  const open = useCallback(
    (next: string) =>
      void navigate({
        to: '/moderation/admin/launcher',
        search: (prev: Record<string, unknown>) => ({ ...prev, code: next ? next.toUpperCase() : undefined }),
      }),
    [navigate],
  );
  const t = data.totals;
  const u = data.usage;
  const empty = !launcher && t.installs === 0 && data.crashes.length === 0;

  return (
    <div className="grid gap-6">
      <AdminHeader
        title={m.admin_launcher_title()}
        description={m.admin_launcher_description()}
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Select<string>
              label={m.admin_launcher_version_filter()}
              size="sm"
              value={launcher || ALL}
              onValueChange={(next) => {
                if (next)
                  void navigate({
                    to: '/moderation/admin/launcher',
                    search: (prev: Record<string, unknown>) => ({ ...prev, launcher: next === ALL ? undefined : next }),
                  });
              }}
              options={[
                { value: ALL, label: m.admin_launcher_all_versions() },
                ...versions.map((value) => ({ value, label: value })),
              ]}
            />
            <Select<LauncherRange>
              label={m.admin_traffic_range()}
              size="sm"
              value={range}
              onValueChange={(next) => {
                if (next)
                  void navigate({
                    to: '/moderation/admin/launcher',
                    search: (prev: Record<string, unknown>) => ({ ...prev, range: next === '30d' ? undefined : next }),
                  });
              }}
              options={RANGES.map((value) => ({
                value,
                label: m.admin_traffic_range_days({ days: Number.parseInt(value, 10) }),
              }))}
            />
          </div>
        }
      />

      <Panel title={m.admin_launcher_crash_search()} description={m.admin_launcher_crash_search_hint()}>
        <SearchField
          label={m.admin_launcher_crash_search()}
          placeholder="SML-XXXX-XXXX"
          value={code}
          onCommit={open}
          maxLength={40}
          isValid={(value) => CODE.test(value)}
          hint={m.admin_launcher_crash_code_hint()}
          className="max-w-sm"
        />
        {code && <CrashReport code={code} onClose={() => open('')} />}
      </Panel>

      {empty ? (
        <EmptyState title={m.admin_launcher_empty_title()} description={m.admin_launcher_empty()} />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            <Stat label={m.admin_launcher_active_1d()} value={formatCount(t.active1d)} />
            <Stat label={m.admin_launcher_active_7d()} value={formatCount(t.active7d)} />
            <Stat label={m.admin_launcher_active_30d()} value={formatCount(t.active30d)} />
            <Stat label={m.admin_launcher_installs_total()} value={formatCount(t.installs)} />
            <Stat label={m.admin_launcher_new_installs()} value={formatCount(t.newInstalls)} />
            <Stat
              label={m.admin_launcher_setups()}
              value={formatCount(t.setups)}
              hint={m.admin_launcher_setups_hint()}
            />
            <Stat
              label={m.admin_launcher_sessions()}
              value={formatCount(t.sessions)}
              hint={m.admin_launcher_per_install({ value: number(u.sessionsPerInstall) })}
            />
            <Stat
              label={m.admin_launcher_play_hours()}
              value={number(t.playHours)}
              hint={m.admin_launcher_play_minutes({
                median: number(u.playMinutesMedian),
                avg: number(u.playMinutesAvg),
              })}
            />
            <Stat
              label={m.admin_launcher_menu_seconds()}
              value={number(u.menuSecondsMedian)}
              hint={m.admin_launcher_ready_ms({ value: number(u.readyMsMedian) })}
            />
            <Stat
              label={m.admin_launcher_crashes()}
              value={formatCount(t.crashes)}
              hint={m.admin_launcher_reports_hint({ count: formatCount(t.errorReports) })}
            />
            <Stat
              label={m.admin_launcher_errors()}
              value={formatCount(t.errors)}
              hint={m.admin_launcher_errors_hint()}
            />
          </div>

          <Panel title={m.admin_launcher_installs_title()}>
            <Series
              title={m.admin_launcher_installs_title()}
              days={data.days}
              kind="line"
              series={[
                { key: 'active', label: m.admin_launcher_active_1d() },
                { key: 'newInstalls', label: m.admin_launcher_new_installs() },
                { key: 'setups', label: m.admin_launcher_setups() },
              ]}
            />
          </Panel>

          <div className="grid gap-6 xl:grid-cols-2">
            <Panel title={m.admin_launcher_usage_title()}>
              <Series
                title={m.admin_launcher_usage_title()}
                days={data.days}
                kind="bar"
                series={[
                  { key: 'sessions', label: m.admin_launcher_sessions() },
                  { key: 'playHours', label: m.admin_launcher_play_hours() },
                ]}
              />
            </Panel>
            <Panel title={m.admin_launcher_problems_title()}>
              <Series
                title={m.admin_launcher_problems_title()}
                days={data.days}
                kind="bar"
                series={[
                  { key: 'errors', label: m.admin_launcher_errors() },
                  { key: 'errorReports', label: m.admin_launcher_error_reports() },
                  { key: 'crashes', label: m.admin_launcher_crashes() },
                ]}
              />
            </Panel>
          </div>

          <Panel title={m.admin_launcher_breakdowns_title()} description={m.admin_launcher_breakdowns_description()}>
            <div className="grid gap-6 lg:grid-cols-2">
              <Breakdown title={m.admin_launcher_by_version()} rows={data.breakdowns.version} />
              <Breakdown title={m.admin_launcher_by_frequency()} rows={data.breakdowns.frequency} colorIndex={1} />
              <Breakdown
                title={m.admin_launcher_by_choice()}
                rows={data.breakdowns.choice}
                value="count"
                colorIndex={2}
              />
              <Breakdown
                title={m.admin_launcher_by_profile()}
                rows={data.breakdowns.profileKind}
                value="count"
                colorIndex={3}
              />
              <Breakdown title={m.admin_launcher_by_lang()} rows={data.breakdowns.lang} colorIndex={4} />
              <Breakdown title={m.admin_launcher_by_os()} rows={data.breakdowns.os} colorIndex={5} />
            </div>
          </Panel>

          <div className="grid gap-6 xl:grid-cols-2">
            <Panel title={m.admin_launcher_top_mods()}>
              <Table
                label={m.admin_launcher_top_mods()}
                head={[m.admin_launcher_mod(), m.admin_launcher_installs(), m.admin_launcher_enabled()]}
              >
                {data.mods.map((mod) => (
                  <tr key={mod.id}>
                    <td className={cn(tdClasses, 'max-w-72 truncate font-medium')}>{mod.id}</td>
                    <td className={num}>{formatCount(mod.installs)}</td>
                    <td className={num}>{formatCount(mod.enabled)}</td>
                  </tr>
                ))}
              </Table>
            </Panel>
            <Panel title={m.admin_launcher_used_title()} description={m.admin_launcher_used_description()}>
              <Table
                label={m.admin_launcher_used_title()}
                head={[m.admin_launcher_used_key(), m.admin_launcher_times(), m.admin_launcher_installs()]}
              >
                {(data.breakdowns.used ?? []).map((row) => (
                  <tr key={row.key}>
                    <td className={cn(tdClasses, 'max-w-72 truncate font-mono text-xs')}>{row.key}</td>
                    <td className={num}>{formatCount(row.count)}</td>
                    <td className={num}>{formatCount(row.installs)}</td>
                  </tr>
                ))}
              </Table>
            </Panel>
          </div>

          <Panel title={m.admin_launcher_errors_title()}>
            <Table
              label={m.admin_launcher_errors_title()}
              head={[
                m.admin_launcher_error(),
                m.admin_launcher_times(),
                m.admin_launcher_installs(),
                m.admin_launcher_last(),
              ]}
            >
              {data.errors.map((row) => (
                <tr key={`${row.where}|${row.reason}`}>
                  <td className={cn(tdClasses, 'max-w-[36rem]')}>
                    <Badge size="sm">{row.where}</Badge> <span className="break-words text-fg">{row.reason}</span>
                  </td>
                  <td className={num}>{formatCount(row.count)}</td>
                  <td className={num}>{formatCount(row.installs)}</td>
                  <td className={cn(num, 'whitespace-nowrap')}>
                    <time dateTime={row.lastAt}>{formatInstant(row.lastAt)}</time>
                  </td>
                </tr>
              ))}
            </Table>
          </Panel>

          <Panel title={m.admin_launcher_failing_title()} description={m.admin_launcher_failing_description()}>
            <Table
              label={m.admin_launcher_failing_title()}
              head={[m.admin_launcher_mod(), m.admin_launcher_failing_affected(), m.admin_launcher_failing_share()]}
            >
              {data.failing.map((row) => (
                <tr key={row.modId}>
                  <td className={cn(tdClasses, 'max-w-72 truncate font-medium')}>
                    <a href={row.path} className="text-fg hover:text-link">
                      {row.name}
                    </a>{' '}
                    {row.outdated ? (
                      <Badge size="sm" variant="outdated">
                        {m.ui_domain_badge_outdated()}
                      </Badge>
                    ) : null}
                  </td>
                  <td className={num}>
                    {m.admin_launcher_failing_of({
                      affected: formatCount(row.affected),
                      installs: formatCount(row.installs),
                    })}
                  </td>
                  <td className={num}>{Math.round((row.affected / row.installs) * 100)}%</td>
                </tr>
              ))}
            </Table>
          </Panel>

          <div className="grid gap-6 xl:grid-cols-2">
            <Panel title={m.admin_launcher_suspects_title()} description={m.admin_launcher_suspects_description()}>
              <Table
                label={m.admin_launcher_suspects_title()}
                head={[
                  m.admin_launcher_mod(),
                  m.admin_launcher_crashes(),
                  m.admin_launcher_error_reports(),
                  m.admin_launcher_installs(),
                ]}
              >
                {data.suspects.map((row) => (
                  <tr key={row.mod}>
                    <td className={cn(tdClasses, 'max-w-72 truncate font-medium')}>{row.mod}</td>
                    <td className={num}>{formatCount(row.crashes)}</td>
                    <td className={num}>{formatCount(row.errorReports)}</td>
                    <td className={num}>{formatCount(row.installs)}</td>
                  </tr>
                ))}
              </Table>
            </Panel>
            <Panel title={m.admin_launcher_recent_title()}>
              <Table
                label={m.admin_launcher_recent_title()}
                head={[m.admin_launcher_code(), m.admin_launcher_suspects(), m.admin_launcher_when()]}
              >
                {data.crashes.map((crash) => (
                  <tr key={crash.code}>
                    <td className={cn(tdClasses, 'whitespace-nowrap')}>
                      <button
                        type="button"
                        onClick={() => open(crash.code)}
                        className="font-mono text-xs font-semibold text-link hover:underline"
                      >
                        {crash.code}
                      </button>{' '}
                      <Badge size="sm" variant={crash.kind === 'crash' ? 'danger' : 'warning'}>
                        {crash.kind}
                      </Badge>
                    </td>
                    <td className={cn(num, 'max-w-56 truncate')}>{crash.suspects.join(', ') || '–'}</td>
                    <td className={cn(num, 'whitespace-nowrap')}>
                      <time dateTime={crash.createdAt}>{formatInstant(crash.createdAt)}</time>
                    </td>
                  </tr>
                ))}
              </Table>
            </Panel>
          </div>
        </>
      )}
    </div>
  );
}

function CrashReport({ code, onClose }: { code: string; onClose: () => void }) {
  const query = useQuery(launcherCrashQuery(code));
  const [log, setLog] = useState<(typeof LOGS)[number]>('errors');
  if (query.isPending) return <Skeleton className="mt-4 h-64" />;
  if (query.isError) {
    const status = (query.error as { status?: number }).status;
    if (status === 404) return <p className="mt-4 text-sm text-fg-muted">{m.admin_launcher_crash_missing({ code })}</p>;
    return <PanelError error={query.error} onRetry={() => void query.refetch()} />;
  }
  const crash: LauncherCrash = query.data;
  const facts: [string, string][] = [
    [m.admin_launcher_kind(), crash.kind],
    [m.admin_launcher_when(), formatInstant(crash.createdAt)],
    [m.admin_launcher_version(), crash.launcher ?? '–'],
    [m.admin_launcher_os(), crash.os ?? '–'],
    [m.admin_launcher_profile(), crash.profileKind ?? '–'],
    [m.admin_launcher_errors(), formatCount(crash.errorCount)],
    [m.admin_launcher_install(), crash.install ?? '–'],
    [m.admin_launcher_other_reports(), formatCount(crash.otherReports)],
  ];
  const available = LOGS.filter((name) => crash.logs[name] !== '');
  const shown = available.includes(log) ? log : (available[0] ?? 'errors');
  return (
    <article className="mt-4 grid gap-4 rounded-lg border border-border p-4" aria-label={crash.code}>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-mono text-lg font-bold text-fg">{crash.code}</h3>
        <Button variant="ghost" size="sm" onClick={onClose}>
          {m.admin_launcher_close()}
        </Button>
      </header>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label} className="grid min-w-0 gap-0.5">
            <dt className="text-xs text-fg-muted">{label}</dt>
            <dd className="truncate text-fg" title={value}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {crash.firstError && (
        <div className="grid gap-1">
          <h4 className="text-xs font-semibold text-fg-muted">{m.admin_launcher_first_error()}</h4>
          <p className="font-mono text-xs break-words whitespace-pre-wrap text-fg">{crash.firstError}</p>
        </div>
      )}
      {crash.suspects.length > 0 && (
        <p className="flex flex-wrap items-center gap-1.5 text-sm">
          <span className="text-xs font-semibold text-fg-muted">{m.admin_launcher_suspects()}</span>
          {crash.suspects.map((mod) => (
            <Badge key={mod} size="sm" variant="danger">
              {mod}
            </Badge>
          ))}
        </p>
      )}
      {crash.mods.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer font-medium text-fg">
            {m.admin_launcher_mods_count({ count: crash.mods.length })}
          </summary>
          <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            {crash.mods.map((mod) => (
              <li key={mod.id} className={cn('flex gap-2', !mod.on && 'text-fg-subtle line-through')}>
                <span className="truncate">{mod.id}</span>
                <span className="font-mono text-xs text-fg-subtle">{mod.v ?? ''}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
      {available.length > 0 ? (
        <div className="grid gap-2">
          <fieldset className="flex flex-wrap gap-1">
            <legend className="sr-only">{m.admin_launcher_logs()}</legend>
            {available.map((name) => (
              <Button
                key={name}
                size="sm"
                variant={name === shown ? 'secondary' : 'ghost'}
                aria-pressed={name === shown}
                onClick={() => setLog(name)}
              >
                {name === 'errors'
                  ? m.admin_launcher_log_errors()
                  : name === 'game'
                    ? m.admin_launcher_log_game()
                    : m.admin_launcher_log_unity()}
              </Button>
            ))}
            <Button
              size="sm"
              variant="ghost"
              className="ms-auto"
              onClick={() => void navigator.clipboard?.writeText(crash.logs[shown])}
            >
              {m.admin_launcher_copy_log()}
            </Button>
          </fieldset>
          <pre className="max-h-[32rem] overflow-auto rounded-md bg-fg/5 p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-fg">
            {crash.logs[shown]}
          </pre>
        </div>
      ) : (
        <p className="text-sm text-fg-muted">{m.admin_launcher_no_logs()}</p>
      )}
    </article>
  );
}
