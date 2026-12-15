/**
 * `servers` module (PLAN T2-09): the server directory. Heartbeats and DELETE from the Server Listing
 * mod, the public list for SotF Mods Launcher (edge cache 15 s) and the admin screen. Rules live in
 * `@sotf/core/servers`.
 *
 * Limits: the contract's `serverHeartbeat` bucket (60/minute per IP) on top of the core rules (one
 * heartbeat per 20 s per server, 10 active servers per IP); heartbeat bodies up to 32 KB.
 */
import { SERVER_RULES, serversEndpoints, serverVoteEndpoints } from '@sotf/contracts/servers';
import {
  adminBan,
  adminListBans,
  adminListServers,
  adminUnban,
  adminUpdateServer,
  getServer,
  heartbeat,
  listServers,
  lookupServerVotes,
  serverTokenFrom,
  stopServer,
  unvoteServer,
  voteServer,
} from '@sotf/core/servers/index';
import { defineModule } from '../../lib/define-module.ts';
import { catalogConfigOf } from '../catalog/index.ts';

export default defineModule({
  name: 'servers',
  register(m) {
    const catalog = catalogConfigOf(m.platform.env);

    m.implement(serversEndpoints.heartbeat, async ({ body, ctx }) => heartbeat(ctx, body), {
      bodyLimit: SERVER_RULES.bodyBytes,
    });

    // The mod sends `DELETE` with only its token: no cookie is read, so there is nothing to forge.
    m.implement(
      serversEndpoints.stop,
      async ({ params, ctx, request }) => {
        await stopServer(ctx, params.id, serverTokenFrom(request.headers.authorization));
      },
      { csrfExempt: true },
    );

    m.implement(serversEndpoints.list, async ({ query, ctx }) => listServers(ctx, catalog, query));

    m.implement(serversEndpoints.get, async ({ params, ctx }) => getServer(ctx, catalog, params.id));

    m.implement(serverVoteEndpoints.vote, async ({ params, ctx }) => voteServer(ctx, params.id));
    m.implement(serverVoteEndpoints.unvote, async ({ params, ctx }) => unvoteServer(ctx, params.id));
    m.implement(serverVoteEndpoints.voteLookup, async ({ query, ctx }) => lookupServerVotes(ctx, query.server ?? []));

    m.implement(serversEndpoints.adminList, async ({ query, ctx }) => adminListServers(ctx, query));

    m.implement(serversEndpoints.adminUpdate, async ({ params, body, ctx }) => adminUpdateServer(ctx, params.id, body));

    m.implement(serversEndpoints.adminBans, async ({ ctx }) => adminListBans(ctx));

    m.implement(serversEndpoints.adminBan, async ({ body, ctx }) => {
      await adminBan(ctx, body.ipHash, body.reason);
    });

    m.implement(serversEndpoints.adminUnban, async ({ params, ctx }) => {
      await adminUnban(ctx, params.ipHash);
    });
  },
});
