/**
 * `launcher` module: telemetry and crash reports of SotF Mods Launcher (no auth, no cookie, no IP
 * stored) and the admin dashboard. Rules in `@sotf/core/launcher`.
 *
 * The launcher retries anything that is not 2xx, so both intake routes answer 204 for every body
 * whose envelope is valid, even when events inside are dropped.
 */
import { createHash, timingSafeEqual } from 'node:crypto';
import { LAUNCHER_TELEMETRY_RULES, launcherEndpoints } from '@sotf/contracts/launcher';
import {
  ingestCrash,
  ingestTelemetry,
  launcherCrash,
  launcherDevCrashes,
  launcherDevErrors,
  launcherStats,
  modErrors,
} from '@sotf/core/launcher/index';
import { defineModule } from '../../lib/define-module.ts';
import { httpError } from '../../plugins/errors.ts';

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
    // Launcher developer: read-only, with the shared secret `LAUNCHER_DEV_TOKEN` as a Bearer token.
    // Without the secret configured the routes do not exist (404).
    const devToken = m.platform.env.LAUNCHER_DEV_TOKEN;
    const assertDev = (header: string | string[] | undefined): void => {
      if (!devToken) throw httpError('NOT_FOUND');
      const value = Array.isArray(header) ? header[0] : header;
      const sent = /^Bearer\s+(\S+)\s*$/i.exec(value ?? '')?.[1] ?? '';
      const a = createHash('sha256').update(sent).digest();
      const b = createHash('sha256').update(devToken).digest();
      if (!timingSafeEqual(a, b))
        throw httpError('UNAUTHENTICATED', 'Send Authorization: Bearer <launcher developer token>');
    };
    m.implement(launcherEndpoints.devStats, async ({ query, ctx, request }) => {
      assertDev(request.headers.authorization);
      return launcherStats(ctx, query.range, query.launcher);
    });
    m.implement(launcherEndpoints.devErrors, async ({ query, ctx, request }) => {
      assertDev(request.headers.authorization);
      return launcherDevErrors(ctx, query);
    });
    m.implement(launcherEndpoints.devCrashes, async ({ query, ctx, request }) => {
      assertDev(request.headers.authorization);
      return launcherDevCrashes(ctx, query);
    });
    m.implement(launcherEndpoints.devCrash, async ({ params, ctx, request }) => {
      assertDev(request.headers.authorization);
      return launcherCrash(ctx, params.code);
    });

    m.implement(launcherEndpoints.modErrors, async ({ params, ctx }) => modErrors(ctx, params.id));
    m.implement(launcherEndpoints.adminStats, async ({ query, ctx }) =>
      launcherStats(ctx, query.range, query.launcher),
    );
    m.implement(launcherEndpoints.adminCrash, async ({ params, ctx }) => launcherCrash(ctx, params.code));
  },
});
