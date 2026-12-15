/**
 * Server directory jobs (PLAN T2-09):
 *
 * - `servers.verify` (every minute, `JOB_SCHEDULES`): asks the Steam master server list
 *   (`IGameServersService/GetServerList`, filter `\appid\1326470\addr\<ip>:<queryPort>`) about the
 *   online dedicated servers that are new or were last checked 10 minutes ago. Two misses in a row
 *   unlist a server («not visible on Steam»). A no-op without `STEAM_WEB_API_KEY`.
 * - `cleanup.servers` (daily): deletes servers without a heartbeat for 7 days, with their pictures.
 */
import { purgeServers, type SteamServerLookup, steamServerLookup, verifyServers } from '@sotf/core/servers/index';
import { createStorage, storageConfigFromEnv } from '@sotf/core/storage/index';
import { defineJob, defineJobGroup } from '../../define-job.ts';

export interface ServerJobOptions {
  /** Tests inject a lookup instead of calling Steam. */
  lookup?: SteamServerLookup | null;
}

export function createServerJobs(options: ServerJobOptions = {}) {
  return defineJobGroup({
    name: 'servers',
    jobs: [
      defineJob({
        queue: 'servers.verify',
        options: { localConcurrency: 1 },
        handler: async (_data, { ctx, services }) => {
          const key = services.env.STEAM_WEB_API_KEY;
          const lookup = options.lookup !== undefined ? options.lookup : key ? steamServerLookup(key) : null;
          const result = await verifyServers(ctx, lookup);
          if (result.checked + result.failed > 0) ctx.log.info(result, 'directory servers checked on Steam');
          return result;
        },
      }),
      defineJob({
        queue: 'cleanup.servers',
        handler: async (_data, { ctx, services }) => {
          const config = storageConfigFromEnv(services.env);
          const storage = config ? createStorage(config) : null;
          const result = await purgeServers(ctx, storage).finally(() => storage?.destroy());
          ctx.log.info(result, 'offline directory servers deleted');
          return result;
        },
      }),
    ],
  });
}

export default createServerJobs();
