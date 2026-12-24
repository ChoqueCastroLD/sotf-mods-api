import { afterEach, describe, expect, it, vi } from 'vitest';
import { wasReloaded, whenHuman } from './beacon.ts';

const perf = (type?: string) => ({ getEntriesByType: () => (type ? [{ type }] : []) }) as unknown as Performance;

afterEach(() => vi.unstubAllGlobals());

describe('pages nobody touched', () => {
  it('only treats a reload as suspicious', () => {
    expect(wasReloaded(perf('reload'))).toBe(true);
    for (const type of ['navigate', 'back_forward', 'prerender', undefined])
      expect(wasReloaded(perf(type))).toBe(false);
  });

  it('starts at the first touch, key or wheel, and only once', () => {
    const target = new EventTarget();
    vi.stubGlobal('addEventListener', target.addEventListener.bind(target));
    vi.stubGlobal('removeEventListener', target.removeEventListener.bind(target));
    const run = vi.fn();
    whenHuman(run);
    target.dispatchEvent(new Event('mousemove'));
    expect(run).not.toHaveBeenCalled();
    target.dispatchEvent(new Event('keydown'));
    target.dispatchEvent(new Event('pointerdown'));
    expect(run).toHaveBeenCalledTimes(1);
  });
});
