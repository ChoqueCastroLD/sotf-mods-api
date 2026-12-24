/**
 * SotF Mods Launcher telemetry:
 *
 * - `cleanup.launcher` (daily): deletes telemetry and crash reports older than 90 days.
 * - `launcher.health` (hourly): counts how each mod does for launcher players and tells the authors
 *   whose mods fail for several of them (once a week per mod).
 */
import { alertAuthors, purgeLauncherTelemetry, refreshModHealth } from '@sotf/core/launcher/index';
import { defineJob, defineJobGroup } from '../../define-job.ts';

export default defineJobGroup({
  name: 'launcher',
  jobs: [
    defineJob({
      queue: 'cleanup.launcher',
      handler: async (_data, { ctx }) => {
        const result = await purgeLauncherTelemetry(ctx);
        ctx.log.info(result, 'old launcher telemetry deleted');
        return result;
      },
    }),
    defineJob({
      queue: 'launcher.health',
      options: { localConcurrency: 1 },
      handler: async (_data, { ctx }) => {
        const result = { ...(await refreshModHealth(ctx)), ...(await alertAuthors(ctx)) };
        ctx.log.info(result, 'mod health from the launcher updated');
        return result;
      },
    }),
  ],
});
