/** `cleanup.launcher` (daily): deletes launcher telemetry and crash reports older than 90 days. */
import { purgeLauncherTelemetry } from '@sotf/core/launcher/index';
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
  ],
});
