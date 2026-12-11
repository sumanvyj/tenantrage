import { toDayNumber } from '@tenantrage/shared';
import { LAST_YEAR } from './cues.ts';

/** Where a date or amount is in its paragraph. */
interface Place {
  start: number;
  end: number;
}

export interface Match<T> extends Place {
  /** Missing when it's written in a way we can't be sure of. */
  value?: T;
  /** The value where Spanish or Vietnamese is written around it, if different. */
  inDayFirst?: T | null;
  assumedYear?: number;
  /** Numbers that could be read month-first or day-first. */
  ambiguous?: boolean;
}

/** Month names in English, Spanish and Filipino, for text without accents. */
const MONTH_NAMES = [
  'jan(?:uary)?|ene(?:ro)?',
  'feb(?:ruary|rero)?|pebrero',
  'mar(?:ch|zo|so)?',
  'apr(?:il)?|abr(?:il)?',
  'mayo?',
  'june?|junio|hunyo',
  'july?|julio|hulyo',
  'aug(?:ust)?|agosto',
  'sept?(?:ember|iembre)?|setiembre|setyembre',
  'oct(?:ober|ubre)?|okt(?:ubre)?',
  'nov(?:ember|iembre)?|nobyembre',
  'dec(?:ember)?|dic(?:iembre)?|disyembre',
].map((names) => new RegExp(`^(?:${names})$`));
const MONTH = `(?<month>${MONTH_NAMES.map((m) => m.source.slice(4, -2)).join('|')})`;

const HAN = '一二三四五六七八九';
const HAN_NUMBER = `[${HAN}十]{1,3}`;

/** 十 → 10, 二十一 → 21, "15" → 15. */
function toNumber(text: string): number {
  if (/^\d+$/.test(text)) return Number(text);
  const [tens, ones] = text.split('十');
  const digit = (s: string | undefined) => HAN.indexOf(s || ' ') + 1;
  if (ones === undefined) return text.length === 1 ? digit(text) : NaN;
  return (tens ? digit(tens) : 1) * 10 + digit(ones);
}

// Named groups can't repeat across one pattern, so each form is its own.
const FORMS = [
  // "October 15, 2026", "octubre 15 de 2026", "Oktubre 15"
  `\\b${MONTH}\\.?\\s+(?:the )?(?<day>\\d{1,2})(?:st|nd|rd|th)?(?:(?:,?\\s+|\\s+del? )(?<year>\\d{4}))?\\b`,
  // "15 de octubre de 2026", "the 15th of October", "ika-15 ng Oktubre"
  `(?<![\\d/.,$-])(?:ika-? ?)?(?<day>\\d{1,2}|primero)(?:(?:st|nd|rd|th|ro|ero|o|°|º)?\\s+(?:de|of|ng)\\s+|(?:st|nd|rd|th)\\s+|\\s+(?!(?:may|mar)\\b(?!\\.?,?\\s+\\d{4})))${MONTH}\\b\\.?(?:,?\\s+(?:del? |ng )?(?<year>\\d{4}))?\\b`,
  // "2026年10月15日", "十月十五號"
  `(?:(?<oddyear>[\\d${HAN}〇零]+)年\\s?)?(?<![\\d${HAN}十])(?<month>\\d{1,2}|${HAN_NUMBER})\\s?月\\s?(?<day>\\d{1,2}|${HAN_NUMBER})(?![\\d${HAN}十个])[日号]?`,
  // "ngày 15 tháng 10 năm 2026"
  '\\b(?<day>\\d{1,2})\\s*thang\\s*(?<month>\\d{1,2})(?![\\d/])(?:,?\\s*(?:nam\\s*)?(?<year>\\d{4})\\b)?',
  '\\bthang\\s*(?<month>\\d{1,2}),?\\s*(?:ngay|mung|mong)\\s*(?<day>\\d{1,2})(?!\\d)(?:,?\\s*nam\\s*(?<year>\\d{4})\\b)?',
  // "2026-10-15"
  '\\b(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})\\b',
  // "2026/10/15"
  '(?<![\\d/.,$-])(?<year>\\d{4})/(?<month>\\d{1,2})/(?<day>\\d{1,2})(?![\\d/])',
  // "10/15/2026", "15-10-2026", "10/15"
  '(?<![\\d/.,$-])(?<first>\\d{1,2})(?<slash>[/-])(?<second>\\d{1,2})\\k<slash>(?<oddyear>\\d{4}|\\d{2})(?![\\d/])',
  '(?<![\\d/.,$-])(?<first>\\d{1,2})/(?<second>\\d{1,2})(?![\\d/]|[.,]\\d)',
].map((form) => new RegExp(form, 'g'));

/** "January 5. 2027": a year is there, but misread, so don't assume one. */
const BROKEN_YEAR = /^\s*[^\w\s$一-鿿，。、；！？]+\s*\d{4}|^,? '\d{2}\b/;
/** "October 15-17", "Oct 15 or 16". */
const RANGE = /^\s?[-–~至到]\s?\d|^ (?:or|o|to) (?:the |el )?\d/;

const pad = (n: number) => String(n).padStart(2, '0');

/** Dates in text from `foldForCues`. */
export function findDates(text: string, today: string): Match<string>[] {
  const matches = FORMS.flatMap((form) =>
    [...text.matchAll(form)].map((m) => {
      const g = m.groups!;
      const start = m.index;
      const end = start + m[0].length;
      const rest = text.slice(end);
      const year = g.year ?? g.oddyear;
      const unclear =
        (year !== undefined && !/^\d{4}$/.test(year)) ||
        RANGE.test(rest) ||
        /\d (?:or|o) (?:the |el )?$/.test(text.slice(0, start)) ||
        (!year && (BROKEN_YEAR.test(rest) || lastYear(text, start, end)));

      /** Only real calendar dates: no February 31, or 29 in a common year. */
      const read = (month: number, day: number) => {
        if (unclear) return undefined;
        const monthDay = `${pad(month)}-${pad(day)}`;
        // No year written: the most recent one that isn't in the future.
        const thisYear = Number(today.slice(0, 4));
        const value = `${year ?? (monthDay > today.slice(5) ? thisYear - 1 : thisYear)}-${monthDay}`;
        return toDayNumber(value) === undefined ? undefined : value;
      };

      const match: Match<string> = { start, end };
      if (g.first) {
        const [first, second] = [Number(g.first), Number(g.second)];
        const monthFirst = read(first, second);
        const dayFirst = first > 12 ? read(second, first) : undefined;
        // "3/4" with no year could be anything; "10/15" is a date.
        const sure = second > 12 ? monthFirst : undefined;
        match.value = year ? monthFirst : sure;
        // Someone writing Spanish or Vietnamese could mean March 4 or April 3.
        match.inDayFirst = dayFirst ?? sure ?? null;
        match.ambiguous = first <= 12 && second <= 12;
        if (!year && !match.value && !dayFirst) return undefined;
      } else {
        const month = MONTH_NAMES.findIndex((name) => name.test(g.month!)) + 1;
        match.value = read(
          month || toNumber(g.month!),
          g.day === 'primero' ? 1 : toNumber(g.day!),
        );
      }
      const value = match.value ?? match.inDayFirst;
      if (!year && value) match.assumedYear = Number(value.slice(0, 4));
      return match;
    }),
  ).filter((m) => m !== undefined);

  // Where two forms overlap, the longest is the one that was meant.
  return matches
    .filter(
      (m) =>
        !matches.some(
          (o) =>
            o !== m &&
            o.start < m.end &&
            m.start < o.end &&
            o.end - o.start > m.end - m.start,
        ),
    )
    .sort((a, b) => a.start - b.start);
}

function lastYear(text: string, start: number, end: number) {
  const before = text
    .slice(0, start)
    .split(/[.;!?]\s|[。！？；]/)
    .at(-1);
  const after = text.slice(end).split(/[.;!?]\s|[。！？；]/)[0];
  return LAST_YEAR.test(`${before} ${after}`);
}

const CURRENCY =
  "dollars?|bucks|usd|dolares?|dolyares|dolyar|do la|do(?![a-z'])|美元|美金|元|块|蚊";
const MONEY = new RegExp(
  `(?:(?:usd? ?)?\\$|(?<![a-z])usd|美金)\\s?(?<a>\\d[\\d.,]*)(?:\\s?(?:${CURRENCY})(?![a-z]))?|(?<![\\d.,$/-]|千|万|百|k|\\bmil |libo'?t? |ngan |nghin |thousand )(?<b>\\d[\\d.,]*)\\s?(?:${CURRENCY})(?![a-z])`,
  'g',
);
/** "$2.150.00" or "$3,250 75": a misread amount. "$2k" isn't exact. */
const BROKEN_MONEY =
  /^(?:\d|[^\S\n]\d{2,3}(?![\d/])|\s?(?:k|mil|thousand|grand|libo|ngan|nghin|trieu)\b|\s?[千万百]|\s?[-–~]\s?\$?\d)/;
const WHOLE_MONEY = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{2})?$/;
/** "2.400,00", as many people write it outside the US. */
const DOT_THOUSANDS = /^\d{1,3}(?:\.\d{3})+(?:,\d{2})?$/;

/** Amounts of money in text from `foldForCues`. `original` has its accents. */
export function findMoney(text: string, original: string): Match<number>[] {
  return [...text.matchAll(MONEY)].flatMap((m): Match<number>[] => {
    const written = m.groups!.a ?? m.groups!.b!;
    const amount = written.replace(/[.,]+$/, '');
    const start = m.index;
    const numberEnd = start + m[0].indexOf(written) + amount.length;
    const bare = m[0].endsWith(written);
    const end = bare ? numberEnd : start + m[0].length;
    // Without accents, "do" is also English.
    if (
      m.groups!.b &&
      / ?do$/.test(m[0]) &&
      !/đ/i.test(original[end - 2]!) &&
      !/\bcoc\b/.test(text)
    )
      return [];
    const broken =
      /^\s\d{1,2} ?(?:xu|cents?|centavos)\b/.test(text.slice(end)) ||
      (BROKEN_MONEY.test(text.slice(numberEnd)) && amount === written);
    if (broken) return [{ start, end }];
    if (WHOLE_MONEY.test(amount))
      return [{ value: Number(amount.replaceAll(',', '')), start, end }];
    if (DOT_THOUSANDS.test(amount))
      return [
        {
          inDayFirst: Number(amount.replaceAll('.', '').replace(',', '.')),
          start,
          end,
        },
      ];
    return [{ start, end }];
  });
}
