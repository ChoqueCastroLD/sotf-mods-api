/**
 * `servers` module (PLAN T2-09, contract rev 2): the server directory. Heartbeats, picture uploads
 * and DELETE from the SotF Mods Launcher Server mod, the public list for SotF Mods Launcher (edge
 * cache 15 s), votes from signed-in users and the admin screen. Rules live in `@sotf/core/servers`.
 *
 * Limits: the contract's `serverHeartbeat` bucket (60/minute per IP) on top of the core rules (one
 * heartbeat per 20 s per server, 10 active servers per IP); heartbeat bodies up to 64 KB; pictures
 * up to 4 MB (icons 1 MB) and 10 uploads per server and hour.
 *
 * The mod's own requests (DELETE, picture PUT) authenticate with the server token and read no
 * cookie, so they skip the CSRF checks (they have no JSON body to send).
 */
import { SERVER_IMAGE_TYPES, SERVER_RULES, serversEndpoints, serverVoteEndpoints } from '@sotf/contracts/servers';
import {
  adminBan,
  adminListBans,
  adminListServers,
  adminRemoveImage,
  adminUnban,
  adminUpdateServer,
  getServer,
  heartbeat,
  listServers,
  lookupServerVotes,
  putServerPicture,
  serverLanguages,
  serverTokenFrom,
  stopServer,
  unvoteServer,
  voteServer,
} from '@sotf/core/servers/index';
import { createStorage, type ObjectStorage, storageConfigFromEnv } from '@sotf/core/storage/index';
import { defineModule } from '../../lib/define-module.ts';
import { httpError } from '../../plugins/errors.ts';
import { catalogConfigOf } from '../catalog/index.ts';

export default defineModule({
  name: 'servers',
  register(m) {
    const env = m.platform.env;
    const catalog = catalogConfigOf(env);
    const publicBaseUrl = catalog.mediaBaseUrl;
    const storageConfig = storageConfigFromEnv(env);
    const storage: ObjectStorage | null = storageConfig ? createStorage(storageConfig) : null;
    m.app.addHook('onClose', async () => storage?.destroy());
    const listConfig = { catalog, publicBaseUrl };
    const pictureConfig = { storage, publicBaseUrl };

    // Raw picture uploads (`PUT /servers/{id}/image|icon`): the body is the file itself.
    m.app.addContentTypeParser(
      [...SERVER_IMAGE_TYPES],
      { parseAs: 'buffer', bodyLimit: SERVER_RULES.imageBytes },
      (_request, body, done) => done(null, body),
    );

    m.implement(serversEndpoints.heartbeat, async ({ body, ctx }) => heartbeat(ctx, body, storage), {
      bodyLimit: SERVER_RULES.bodyBytes,
    });

    for (const kind of ['image', 'icon'] as const) {
      m.implement(
        kind === 'image' ? serversEndpoints.putImage : serversEndpoints.putIcon,
        async ({ params, ctx, request }) => {
          const body = Buffer.isBuffer(request.body) ? request.body : Buffer.alloc(0);
          if (body.length === 0) {
            throw httpError('UNSUPPORTED_MEDIA_TYPE', 'Send the PNG, JPEG or WebP file as the request body');
          }
          return putServerPicture(ctx, pictureConfig, {
            id: params.id,
            token: serverTokenFrom(request.headers.authorization),
            kind,
            body,
            consume: () =>
              m.platform.rateLimiter.consume('server-picture', params.id, {
                max: SERVER_RULES.uploadsPerHour,
                window: '1 hour',
              }),
          });
        },
        { csrfExempt: true, bodyLimit: kind === 'image' ? SERVER_RULES.imageBytes : SERVER_RULES.iconBytes },
      );
    }

    m.implement(
      serversEndpoints.stop,
      async ({ params, ctx, request }) => {
        await stopServer(ctx, params.id, serverTokenFrom(request.headers.authorization));
      },
      { csrfExempt: true },
    );

    m.implement(serversEndpoints.list, async ({ query, ctx }) => listServers(ctx, listConfig, query));
    m.implement(serversEndpoints.languages, async ({ ctx }) => serverLanguages(ctx));
    m.implement(serversEndpoints.get, async ({ params, ctx }) => getServer(ctx, listConfig, params.id));

    m.implement(serverVoteEndpoints.vote, async ({ params, ctx }) => voteServer(ctx, params.id));
    m.implement(serverVoteEndpoints.unvote, async ({ params, ctx }) => unvoteServer(ctx, params.id));
    m.implement(serverVoteEndpoints.voteLookup, async ({ query, ctx }) => lookupServerVotes(ctx, query.server ?? []));

    m.implement(serversEndpoints.adminList, async ({ query, ctx }) => adminListServers(ctx, publicBaseUrl, query));
    m.implement(serversEndpoints.adminUpdate, async ({ params, body, ctx }) =>
      adminUpdateServer(ctx, publicBaseUrl, params.id, body),
    );
    m.implement(serversEndpoints.adminRemoveImage, async ({ params, ctx }) =>
      adminRemoveImage(ctx, pictureConfig, params.id),
    );
    m.implement(serversEndpoints.adminBans, async ({ ctx }) => adminListBans(ctx));
    m.implement(serversEndpoints.adminBan, async ({ body, ctx }) => {
      await adminBan(ctx, body.ipHash, body.reason);
    });
    m.implement(serversEndpoints.adminUnban, async ({ params, ctx }) => {
      await adminUnban(ctx, params.ipHash);
    });
  },
});
