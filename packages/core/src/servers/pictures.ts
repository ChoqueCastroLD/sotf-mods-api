/**
 * Pictures of the server directory (contract rev 2 §2): the mod uploads the raw PNG, JPEG or WebP;
 * only re-encoded webp files are stored and served, from the public bucket under
 * `servers/{id}/…-{hash}.webp` (immutable, the hash changes with the content).
 *
 * - picture: 1280×720 cover crop + 480×270 thumbnail;
 * - icon: 128×128 cover crop.
 */
import { createHash } from 'node:crypto';
import type { ServerPicture } from '@sotf/contracts/servers';
import sharp from 'sharp';
import { errors } from '../kernel/errors.ts';
import type { ObjectStorage } from '../storage/client.ts';
import { IMMUTABLE_CACHE_CONTROL } from '../storage/disposition.ts';

/** Largest decoded image we accept (a 4 MB file can expand a lot). */
const MAX_PIXELS = 40_000_000;

export interface EncodedPicture {
  hash: string;
  files: Array<{ role: 'image' | 'thumb' | 'icon'; key: string; body: Buffer }>;
}

export function sha256Bytes(bytes: Uint8Array): string {
  return createHash('sha256').update(bytes).digest('hex');
}

async function webp(input: Buffer, width: number, height: number, quality: number): Promise<Buffer> {
  return sharp(input, { failOn: 'error', limitInputPixels: MAX_PIXELS, animated: false })
    .rotate()
    .resize(width, height, { fit: 'cover', position: 'attention' })
    .webp({ quality, effort: 4 })
    .toBuffer();
}

/** Decodes and re-encodes an upload; an image that does not decode is a 422 on `body`. */
export async function encodePicture(serverId: string, kind: ServerPicture, upload: Buffer): Promise<EncodedPicture> {
  const hash = sha256Bytes(upload);
  const short = hash.slice(0, 16);
  try {
    if (kind === 'icon') {
      return {
        hash,
        files: [
          { role: 'icon', key: `servers/${serverId}/icon-${short}.webp`, body: await webp(upload, 128, 128, 85) },
        ],
      };
    }
    const [image, thumb] = await Promise.all([webp(upload, 1280, 720, 82), webp(upload, 480, 270, 78)]);
    return {
      hash,
      files: [
        { role: 'image', key: `servers/${serverId}/image-${short}.webp`, body: image },
        { role: 'thumb', key: `servers/${serverId}/thumb-${short}.webp`, body: thumb },
      ],
    };
  } catch {
    throw errors.validation('The image could not be decoded', [
      { path: 'body', code: 'invalid_image', message: 'not a valid PNG, JPEG or WebP image' },
    ]);
  }
}

export async function storePicture(storage: ObjectStorage, picture: EncodedPicture): Promise<void> {
  for (const file of picture.files) {
    await storage.put({
      bucket: storage.config.publicBucket,
      key: file.key,
      body: file.body,
      contentLength: file.body.length,
      contentType: 'image/webp',
      cacheControl: IMMUTABLE_CACHE_CONTROL,
    });
  }
}

/** Deletes objects of the public bucket; failures are logged by the caller, never thrown. */
export async function deleteObjects(storage: ObjectStorage | null, keys: ReadonlyArray<string | null>): Promise<void> {
  if (!storage) return;
  await Promise.all(
    keys
      .filter((key): key is string => typeof key === 'string' && key.startsWith('servers/'))
      .map((key) => storage.delete(storage.config.publicBucket, key).catch(() => undefined)),
  );
}
