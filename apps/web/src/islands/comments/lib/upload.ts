/**
 * Comment images (PLAN §7.6: up to 2, restricted upload, WebP without EXIF produced by the
 * worker): `POST /uploads { purpose: 'comment_image' }` → presigned `PUT` straight to storage →
 * `POST /uploads/:id/complete` → poll until the media exists. The comment then references the
 * upload id (`imageUploadIds`); the API attaches the processed media.
 *
 * Screenshots of the game in PNG pass the 5 MB limit easily on wide monitors, so a larger image is
 * re-encoded here first instead of being refused.
 */
import type { PresignedUploadDTO, UploadDTO } from '@sotf/contracts/uploads';
import type { z } from 'zod';
import { api, type Failure, get } from './api.ts';

type Presigned = z.output<typeof PresignedUploadDTO>;
type Upload = z.output<typeof UploadDTO>;

/** Same limits as `UPLOAD_LIMITS.comment_image` of @sotf/contracts (kept literal: no Zod here). */
export const COMMENT_IMAGE_MAX_BYTES = 5 * 1024 * 1024;
export const COMMENT_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif'] as const;

export type UploadOutcome =
  | { ok: true; uploadId: string }
  | { ok: false; reason: 'type' | 'size' | 'failed'; failure?: Failure };

const POLL_MS = 1200;
const POLL_LIMIT = 40;

/** Largest file worth opening in the browser to make it fit. */
const SHRINK_MAX_BYTES = 60 * 1024 * 1024;
/** Longest side and quality tried in turn until the image fits. */
const SHRINK_STEPS = [
  { side: 3840, quality: 0.9 },
  { side: 2560, quality: 0.85 },
  { side: 1920, quality: 0.8 },
] as const;

/** Size that fits `side` on the longest edge, keeping the proportions (never larger than the original). */
export function fitSide(width: number, height: number, side: number): { width: number; height: number } {
  const scale = Math.min(1, side / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

/** The image re-encoded to fit the limit, or null when this browser cannot do it. */
async function shrinkImage(file: File): Promise<File | null> {
  // A canvas keeps only the first frame of a GIF: better to say it is too large.
  if (file.type === 'image/gif' || file.size > SHRINK_MAX_BYTES) return null;
  let bitmap: ImageBitmap | null = null;
  try {
    bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return null;
    for (const step of SHRINK_STEPS) {
      const size = fitSide(bitmap.width, bitmap.height, step.side);
      canvas.width = size.width;
      canvas.height = size.height;
      // JPEG has no transparency.
      context.fillStyle = '#fff';
      context.fillRect(0, 0, size.width, size.height);
      context.drawImage(bitmap, 0, 0, size.width, size.height);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', step.quality));
      if (blob && blob.type === 'image/jpeg' && blob.size <= COMMENT_IMAGE_MAX_BYTES) {
        return new File([blob], `${file.name.replace(/\.[^.]*$/, '').slice(0, 190) || 'image'}.jpg`, {
          type: blob.type,
        });
      }
    }
    return null;
  } catch {
    return null;
  } finally {
    bitmap?.close();
  }
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function uploadCommentImage(original: File, signal?: AbortSignal): Promise<UploadOutcome> {
  if (!(COMMENT_IMAGE_TYPES as readonly string[]).includes(original.type)) return { ok: false, reason: 'type' };
  const file = original.size > COMMENT_IMAGE_MAX_BYTES ? await shrinkImage(original) : original;
  if (!file || file.size === 0) return { ok: false, reason: 'size' };
  const created = await api<Presigned>(
    'POST',
    '/api/v2/uploads',
    { purpose: 'comment_image', filename: file.name.slice(0, 200) || 'image', size: file.size, contentType: file.type },
    signal,
  );
  if (!created.ok) return { ok: false, reason: 'failed', failure: created };
  const { upload, url, headers } = created.data;
  if (!url) return { ok: false, reason: 'failed' };
  try {
    const put = await fetch(url, { method: 'PUT', body: file, headers, ...(signal ? { signal } : {}) });
    if (!put.ok) return { ok: false, reason: 'failed' };
  } catch {
    return { ok: false, reason: 'failed', failure: { ok: false, kind: 'network' } };
  }
  const completed = await api<Upload>('POST', `/api/v2/uploads/${encodeURIComponent(upload.id)}/complete`, {}, signal);
  if (!completed.ok) return { ok: false, reason: 'failed', failure: completed };
  let state = completed.data;
  for (let attempt = 0; attempt < POLL_LIMIT; attempt += 1) {
    if (state.status === 'rejected' || state.status === 'expired') return { ok: false, reason: 'failed' };
    if (state.mediaId && (state.status === 'processing' || state.status === 'ready'))
      return { ok: true, uploadId: state.id };
    if (signal?.aborted) return { ok: false, reason: 'failed' };
    await wait(POLL_MS);
    const next = await get<Upload>(`/api/v2/uploads/${encodeURIComponent(upload.id)}`, signal);
    if (!next.ok) return { ok: false, reason: 'failed', failure: next };
    state = next.data;
  }
  return { ok: false, reason: 'failed' };
}
