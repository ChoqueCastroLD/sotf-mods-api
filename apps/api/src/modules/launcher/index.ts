/**
 * `launcher` module: telemetry and crash reports of SotF Mods Launcher (no auth, no cookie, no IP
 * stored) and the admin dashboard. Rules in `@sotf/core/launcher`.
 *
 * The launcher retries anything that is not 2xx, so both intake routes answer 204 for every body
 * whose envelope is valid, even when events inside are dropped.
 */
import { LAUNCHER_TELEMETRY_RULES, launcherEndpoints } from '@sotf/contracts/launcher';
import { ingestCrash, ingestTelemetry, launcherCrash, launcherStats } from '@sotf/core/launcher/index';
import { defineModule } from '../../lib/define-module.ts';

export default defineModule({
  name: 'launcher',
  register(m) {
    m.implement(
      launcherEndpoints.telemetry,
      async ({ body, ctx }) => {
        await ingestTelemetry(ctx, body);
      },
      { csrfExempt: true, bodyLimit: LAUNCHER_TELEMETRY_RULES.telemetryBytes },
    );
    m.implement(
      launcherEndpoints.crash,
      async ({ body, ctx }) => {
        await ingestCrash(ctx, body);
      },
      { csrfExempt: true, bodyLimit: LAUNCHER_TELEMETRY_RULES.crashBytes },
    );
    m.implement(launcherEndpoints.adminStats, async ({ query, ctx }) => launcherStats(ctx, query.range));
    m.implement(launcherEndpoints.adminCrash, async ({ params, ctx }) => launcherCrash(ctx, params.code));
  },
});
