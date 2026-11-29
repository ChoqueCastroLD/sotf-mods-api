import { MAX_MARKDOWN_LENGTH } from '@sotf/markdown';
import { describe, expect, it } from 'vitest';
import { renderDoc } from './markdown.ts';

describe('renderDoc with documents over the pipeline limit', () => {
  const filler = (word: string) => `${word} `.repeat(Math.ceil(MAX_MARKDOWN_LENGTH / 2 / (word.length + 1)));
  const markdown = [
    '# First',
    filler('alpha'),
    '```text',
    '# not a heading inside a fence',
    '```',
    '# Second',
    filler('beta'),
    '# Third',
    'end',
  ].join('\n');

  it('renders every section and applies the anchors in order', () => {
    expect(markdown.length).toBeGreaterThan(MAX_MARKDOWN_LENGTH);
    const doc = renderDoc(markdown, { anchors: ['one', 'two', 'three'], source: 'long.md' });
    expect(doc.headings.filter((h) => h.level === 2).map((h) => h.id)).toEqual(['one', 'two', 'three']);
    expect(doc.html).toContain('id="three"');
    expect(doc.html).toContain('# not a heading inside a fence');
  });
});
