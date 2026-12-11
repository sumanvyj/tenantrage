import { describe, expect, it, test } from 'vitest';
import { LOCALES, tenantIssues } from '@tenantrage/shared';
import { MESSAGES } from '../../i18n/I18nProvider.tsx';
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

  it.each(LOCALES)('sorts the example under the box (%s)', (locale) => {
    const found = guides(MESSAGES[locale].reader.complaintPlaceholder);
    expect(found.map(([category]) => category)).toEqual([
      'repairs',
      'deposits',
    ]);
    expect(found[1]?.[1]?.[0]).toBe('deposit-not-returned');
  });

  it('tells a Chinese date from a number of days to leave', () => {
    const categories = (text: string) => guides(text).map(([c]) => c);
    expect(categories('我10月15日搬走，房東沒退押金。')).toEqual(['deposits']);
    expect(categories('十月十五日搬走，房東沒退押金。')).toEqual(['deposits']);
    expect(categories('房東叫我15日內搬走。')).toContain('harassment');
    expect(categories('房東要我10月15日搬走。')).toContain('harassment');
    expect(categories('給我三天離開。')).toContain('harassment');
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
    const bare = tenantIssues.map((i) => ({
      ...i,
      id: `other-${i.id}`,
      keywords: [],
      translations: undefined,
    }));
    const [deposits] = sortComplaint('What about my deposit?', bare);
    expect(deposits?.issues.map((i) => i.id)).toEqual(
      bare
        .filter((i) => i.category === 'deposits')
        .slice(0, 3)
        .map((i) => i.id),
    );
  });
});

describe('sortComplaint everyday phrasings', () => {
  test.each([
    ['They cut off my electricity', 'lockout-or-threats'],
    ['They turned off my water', 'lockout-or-threats'],
    ['He shut my power off', 'lockout-or-threats'],
    ['He threw my things out on the street', 'lockout-or-threats'],
    ["He says he'll call immigration on me", 'lockout-or-threats'],
    ['There are cockroaches in the kitchen', 'pests'],
    [
      "He just shows up in my apartment when I'm at work",
      'entry-without-notice',
    ],
    ['He used his key to get in while I was out', 'entry-without-notice'],
    [
      'They never gave me my money back after I moved out',
      'deposit-not-returned',
    ],
    ['I got a 3-day notice to pay or quit', 'eviction-notice'],
    ['He is punishing me because I complained', 'retaliation'],
    ["They won't rent to me because I have Section 8", 'discrimination'],
    ['There are rats in my kitchen', 'pests'],
    ['They want a huge move-in fee', 'move-in-fees'],
    ['They want 300 dollars more rent every month', 'rent-increase'],
  ])('%s', (text, id) => {
    expect(sortComplaint(text, tenantIssues)[0]?.issues[0]?.id).toBe(id);
  });
});
