import { describe, expect, it } from 'vitest';
import { tenantIssues } from '@ratl/shared';
import { sortComplaint } from './sortComplaint.ts';

const guides = (text: string) =>
  sortComplaint(text, tenantIssues).map(({ category, issues }) => [
    category,
    issues.map((i) => i.id),
  ]);

describe('sortComplaint with the real catalog', () => {
  it('finds the eviction guide for court papers', () => {
    expect(guides('I was handed a summons and complaint.')).toEqual([
      ['harassment', ['eviction-notice']],
    ]);
  });

  it('finds the eviction guide for a notice to pay rent or quit', () => {
    expect(guides('They gave me a notice to pay rent or quit.')).toEqual([
      ['harassment', ['eviction-notice']],
    ]);
  });

  it('finds the pests guide for bed bugs', () => {
    expect(guides('My apartment has bed bugs.')).toEqual([
      ['repairs', ['pests']],
    ]);
  });

  it('puts a matching urgent guide first', () => {
    const [harassment] = guides(
      'They locked me out and keep threatening and harassing me.',
    );
    expect(harassment?.[1]).toEqual(
      expect.arrayContaining(['lockout-or-threats']),
    );
    expect(harassment?.[1]?.[0]).toBe('lockout-or-threats');
  });

  it('still offers guides when no keywords match', () => {
    const bare = tenantIssues.map((i) => ({ ...i, keywords: [] }));
    const [deposits] = sortComplaint('What about my deposit?', bare);
    expect(deposits?.issues.map((i) => i.id)).toEqual(
      bare
        .filter((i) => i.category === 'deposits')
        .slice(0, 3)
        .map((i) => i.id),
    );
  });
});
