import { describe, expect, it } from 'vitest';
import { suggestEmail } from './email-typo.ts';

describe('suggestEmail', () => {
  it('corrects mistyped providers seen in real sign-ups', () => {
    expect(suggestEmail('kelvin@gamil.com')).toBe('kelvin@gmail.com');
    expect(suggestEmail('kelvin@gmai.com')).toBe('kelvin@gmail.com');
    expect(suggestEmail('Kelvin@gmail.con')).toBe('Kelvin@gmail.com');
    expect(suggestEmail('kelvin@hotmial.com')).toBe('kelvin@hotmail.com');
  });

  it('leaves right and unknown addresses alone', () => {
    for (const ok of [
      'a@gmail.com',
      'a@QQ.com',
      'a@mail.com',
      'a@gmx.com',
      'a@email.com',
      'a@corkie.me.uk',
      'a@',
      'gmail.com',
    ]) {
      expect(suggestEmail(ok)).toBeNull();
    }
  });
});
