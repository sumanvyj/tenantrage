import { simplified } from './simplified.ts';

/**
 * Letters without their accents ("depósito" → "deposito", "tiền" → "tien"),
 * and Traditional Chinese as Simplified ("鎖" → "锁"). A
 * character that would become
 * more or fewer letters is left alone, so every position in the result is the
 * same position in the text.
 */
export const foldLetters = (text: string) =>
  text.normalize('NFC').replace(/[^\x20-\x7f]/gu, (char) => {
    if (char === 'đ') return 'd';
    if (char === 'Đ') return 'D';
    const han = simplified(char);
    if (han !== char) return han;
    const bare = char.normalize('NFD').replace(/\p{M}/gu, '');
    return bare.length === char.length ? bare : char;
  });

/** Lowercase words and spaces only, keeping any accents. */
export const plain = (text: string) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/['’‘ʼ`]/g, '')
    .replace(/(?<=\d)[,.](?=\d{3}(?!\d))/g, '') // "$1,400" is one number
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim();

/** What the phrases are matched against: lowercase words without accents. */
export const fold = (text: string) => foldLetters(plain(text));

/** Whether someone typed Vietnamese with its accents. */
export const hasVietnameseAccents = (text: string) =>
  /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(
    text.normalize('NFC'),
  );

const ABBREVIATION =
  /\b(?:jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec|mr|mrs|ms|mx|dr|apt|st|ave|blvd|no)\.$/i;

/**
 * Splits text into sentences, in the writer's own words. A line break inside a
 * sentence (photos of letters have many) doesn't end it; a blank line does.
 */
export function splitSentences(text: string): string[] {
  const sentences: string[] = [];
  for (const paragraph of text.split(/\n\s*\n/)) {
    let start = 0;
    for (const end of paragraph.matchAll(/[.!?…]+\s+|[。！？]+\s*/g)) {
      const sentence = paragraph.slice(start, end.index + end[0].length).trim();
      // "Oct. 15" is one date, not the end of a sentence.
      if (ABBREVIATION.test(sentence)) continue;
      sentences.push(sentence);
      start = end.index + end[0].length;
    }
    sentences.push(paragraph.slice(start));
  }
  return sentences.map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

/**
 * For finding dates and amounts: lowercase, no accents, full-width digits as
 * plain ones. Every position is the same position in the text.
 */
export const foldForCues = (text: string) =>
  foldLetters(text).replace(/./gsu, (char) => {
    if (char === '’' || char === '‘') return "'";
    const small = char.normalize('NFKC').toLowerCase();
    return small.length === char.length ? small : char;
  });
