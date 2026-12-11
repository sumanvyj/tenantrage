import { describe, expect, it } from 'vitest';
import { fold, foldLetters, splitSentences } from './fold.ts';

describe('fold', () => {
  it('leaves lowercase words without accents or punctuation', () => {
    expect(fold("They WON'T fix my\nheater — 3-day notice!")).toBe(
      'they wont fix my heater 3 day notice',
    );
    expect(fold('房東換了鎖，$1,400')).toBe('房东换了锁 1400');
    expect(fold('depósito, ﾃ, tiền đặt cọc')).toBe('deposito テ tien dat coc');
  });

  it('keeps every letter where it was', () => {
    for (const text of ['Señor Nguyễn đặt cọc', 'e\u0301', '押金 ß ﬁ 👋🏽'])
      expect(foldLetters(text)).toHaveLength(text.normalize('NFC').length);
  });
});

describe('splitSentences', () => {
  it('splits sentences and paragraphs, but not at a line break', () => {
    expect(
      splitSentences('They cut my power. Why?\n\nPAY RENT\nOR QUIT'),
    ).toEqual(['They cut my power.', 'Why?', 'PAY RENT OR QUIT']);
  });

  it('splits Chinese sentences', () => {
    expect(splitSentences('房東換了鎖。不讓我進去！怎麼辦？')).toEqual([
      '房東換了鎖。',
      '不讓我進去！',
      '怎麼辦？',
    ]);
  });

  it('does not split after an abbreviation', () => {
    expect(splitSentences('I left Oct. 15 from Apt. 4. He kept it.')).toEqual([
      'I left Oct. 15 from Apt. 4.',
      'He kept it.',
    ]);
  });
});
