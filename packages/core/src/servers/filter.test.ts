import { describe, expect, it } from 'vitest';
import { normalizeForFilter, rejectedField } from './filter.ts';

const texts = (overrides: Partial<Record<'title' | 'motd' | 'description' | 'tags', string>> = {}) => ({
  title: 'Luis island',
  motd: 'Weekly events',
  description: 'Rules and links',
  tags: 'pve events',
  ...overrides,
});

describe('server text filter', () => {
  it('normalises case, accents and punctuation', () => {
    expect(normalizeForFilter('¡Árbol-GRANDE!')).toBe(' arbol grande ');
  });

  it('finds whole words in the first field that uses them', () => {
    expect(rejectedField(texts({ motd: 'Join, Spämword!' }), ['spamword'])).toBe('motd');
    expect(rejectedField(texts({ title: 'bad word here', tags: 'bad word' }), ['Bad Word'])).toBe('title');
  });

  it('ignores longer words that contain a term and works without terms', () => {
    expect(rejectedField(texts({ description: 'classic' }), ['ass'])).toBeNull();
    expect(rejectedField(texts(), [])).toBeNull();
  });
});
