import { describe, expect, it } from 'vitest';
import { plainSummary } from './summary.ts';

describe('plainSummary', () => {
  it('removes the Markdown marks authors paste into short descriptions', () => {
    expect(plainSummary('## **Raft** mod with `F5` and [docs](https://example.com/a)')).toBe(
      'Raft mod with F5 and docs',
    );
  });

  it('leaves ordinary text alone', () => {
    for (const text of [
      'Uses C# and snake_case_names',
      '2 * 3 * 4',
      'Stacks [x5] (configurable)',
      '__init',
      '#1 mod',
    ]) {
      expect(plainSummary(text)).toBe(text);
    }
  });
});
