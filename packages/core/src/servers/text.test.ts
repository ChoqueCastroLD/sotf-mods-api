import { describe, expect, it } from 'vitest';
import { plainText } from './text.ts';

const RLO = String.fromCharCode(0x202e);
const BELL = String.fromCharCode(7);
const ZWSP = String.fromCharCode(0x200b);

describe('plainText', () => {
  it('removes markup, control and bidi characters and collapses whitespace', () => {
    expect(plainText(`  <b>Luis's</b>\tisland\n${RLO}evil${BELL}${ZWSP} `, 64)).toBe("Luis's island evil");
    expect(plainText('a <script>alert(1)</script> b', 64)).toBe('a alert(1) b');
    expect(plainText('5 > 3 < 4', 64)).toBe('5 3 4');
  });
  it('cuts to the limit', () => {
    expect(plainText('x'.repeat(100), 64)).toHaveLength(64);
  });
});
