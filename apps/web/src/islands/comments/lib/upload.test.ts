import { afterEach, describe, expect, it, vi } from 'vitest';
import { COMMENT_IMAGE_MAX_BYTES, fitSide, uploadCommentImage } from './upload.ts';

const file = (type: string, size: number, name = 'shot.png') => {
  const f = new File(['x'], name, { type });
  Object.defineProperty(f, 'size', { value: size });
  return f;
};

afterEach(() => vi.unstubAllGlobals());

describe('comment images', () => {
  it('keeps the proportions and never enlarges', () => {
    expect(fitSide(3440, 1440, 2560)).toEqual({ width: 2560, height: 1072 });
    expect(fitSide(800, 600, 3840)).toEqual({ width: 800, height: 600 });
  });

  it('sends a screenshot over the limit as a smaller JPEG instead of refusing it', async () => {
    const drawn: number[] = [];
    vi.stubGlobal('createImageBitmap', async () => ({ width: 3440, height: 1440, close: () => {} }));
    vi.stubGlobal('document', {
      cookie: '',
      createElement: () => ({
        width: 0,
        height: 0,
        getContext: () => ({ fillRect: () => {}, drawImage: () => {} }),
        toBlob(this: { width: number }, done: (blob: Blob) => void) {
          drawn.push(this.width);
          done(new Blob(['small'], { type: 'image/jpeg' }));
        },
      }),
    });
    const bodies: string[] = [];
    vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
      bodies.push(String(init.body));
      return new Response('{}', { status: 500 });
    });
    await uploadCommentImage(file('image/png', COMMENT_IMAGE_MAX_BYTES + 1, 'Screenshot 1.png'));
    expect(drawn).toEqual([3440]);
    expect(JSON.parse(bodies[0] ?? '{}')).toMatchObject({
      filename: 'Screenshot 1.jpg',
      contentType: 'image/jpeg',
      size: 5,
    });
  });

  it('says why when it really cannot be used', async () => {
    expect(await uploadCommentImage(file('image/bmp', 10))).toEqual({ ok: false, reason: 'type' });
    expect(await uploadCommentImage(file('image/gif', COMMENT_IMAGE_MAX_BYTES + 1))).toEqual({
      ok: false,
      reason: 'size',
    });
    expect(await uploadCommentImage(file('image/png', 0))).toEqual({ ok: false, reason: 'size' });
  });
});
