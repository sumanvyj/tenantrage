import { toDayNumber, type Answer, type Question } from '@tenantrage/shared';
import { todayLocal } from '../../lib/routing.ts';

/** A possible answer, for the tenant to confirm. Never used until they do. */
export interface Found {
  questionId: string;
  value: Answer;
  /** The sentence or lines it was found in, so the tenant can check it. */
  excerpt: string;
  /** The text gave no year for this date, so we assumed this one. */
  assumedYear?: number;
}

const MONTH_NAMES = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(
  ' ',
);
const MONTHS =
  'jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
const DATE = new RegExp(
  `\\b(?:(${MONTHS})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?|(\\d{1,2})/(\\d{1,2})/(\\d{4})|(\\d{4})-(\\d{2})-(\\d{2}))\\b`,
  'gi',
);
const MONEY = /\$\s?(\d[\d,]*(?:\.\d{2})?)/g;

const STOP = new Set(
  'the and you your did was were date amount total have has any from for with paid that this are dollars'.split(
    ' ',
  ),
);

/** Words that mean money is coming back to the tenant. */
const RETURNED =
  /\b(return(ed|ing)?|refund(ed|ing|s)?|enclos(ed|ing)|sen[dt] back|reimburs\w*)\b/i;

/** Wording that makes a date an instruction or a plan, not something that happened. */
const NOT_YET =
  /\b(vacate|move out|leave|surrender)\s+(on|by|before)\b|\b(must|will|shall|should|would|need to|needs to|have to|has to|going to|plan to|intend to|please)\b|\bnotice to\b|\bno later than\b/i;

interface Rule {
  /** Used instead of the words in the question's label. */
  words: string[];
  /** Skip a figure or date whose sentence matches. */
  unless?: RegExp;
  /** The answer can't be later than today. */
  pastOnly?: boolean;
}

/**
 * Questions where the label's own words would pick up the wrong figure or
 * date: "returned keys" is not a refund, and "deposit" alone is not the
 * amount that came back.
 */
const RULES: Record<string, Rule> = {
  moveOutDate: {
    words: [
      'moved out',
      'moved-out',
      'move-out date',
      'move out date',
      'vacated',
      'surrendered possession',
      'returned the keys',
      'returned your keys',
      'returned my keys',
      'returned keys',
      'turned in the keys',
      'turned in my keys',
      'keys were returned',
    ],
    unless: NOT_YET,
    pastOnly: true,
  },
  depositAmount: { words: ['deposit'], unless: RETURNED },
  returnedAmount: {
    words: [
      'returned',
      'returning',
      'refund',
      'refunded',
      'enclosed',
      'sent back',
      'reimbursed',
    ],
  },
  // The date printed on a list of charges isn't the day it arrived.
  statementDate: { words: [] },
};

interface Match {
  /** Missing when it's written in a way we can't be sure of. */
  value?: Answer;
  assumedYear?: number;
  /** Where it is in its paragraph. */
  start: number;
  end: number;
}

/** "January 5. 2027": a year is there, but misread, so don't assume one. */
const BROKEN_YEAR = /^\s*[^\w\s$]+\s*\d{4}/;
/** "$2.150.00" or "$3,250 75": a misread amount. */
const BROKEN_MONEY = /^(?:\d|\.\d|[^\S\n]\d{2}(?![\d/]))/;
const WHOLE_MONEY = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{2})?$/;

/** How close two scores must be for neither to be the clear answer. */
const CLOSE = 0.8;

const pad = (n: number) => String(n).padStart(2, '0');

function findDates(text: string, today: string): Match[] {
  return [...text.matchAll(DATE)].map((m) => {
    const month = m[1]
      ? MONTH_NAMES.indexOf(m[1].slice(0, 3).toLowerCase()) + 1
      : Number(m[4] ?? m[8]);
    const day = Number(m[2] ?? m[5] ?? m[9]);
    const monthDay = `${pad(month)}-${pad(day)}`;
    // No year written: the most recent one that isn't in the future.
    const thisYear = Number(today.slice(0, 4));
    const written = m[3] ?? m[6] ?? m[7];
    const year = Number(
      written ?? (monthDay > today.slice(5) ? thisYear - 1 : thisYear),
    );
    const value = `${year}-${monthDay}`;
    const start = m.index;
    const end = start + m[0].length;
    // Only real calendar dates: no February 31 or Feb 29 in a common year.
    if (
      toDayNumber(value) === undefined ||
      (!written && BROKEN_YEAR.test(text.slice(end)))
    )
      return { start, end };
    return { value, start, end, ...(!written && { assumedYear: year }) };
  });
}

function findMoney(text: string): Match[] {
  return [...text.matchAll(MONEY)].map((m) => {
    const amount = m[1]!.replace(/,+$/, '');
    const start = m.index;
    const end = start + m[0].length;
    if (!WHOLE_MONEY.test(amount) || BROKEN_MONEY.test(text.slice(end)))
      return { start, end };
    return { value: Number(amount.replaceAll(',', '')), start, end };
  });
}

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

/** The sentence around a match, cut down if it's long. */
function sentenceAt(text: string, start: number, end: number): string {
  let from = 0;
  let to = text.length;
  for (const m of text.matchAll(/[.;!?]\s/g)) {
    if (m.index < start) from = m.index + 1;
    else if (m.index + 1 >= end) {
      to = m.index + 1;
      break;
    }
  }
  if (to - from <= 140) return oneLine(text.slice(from, to));
  const cutFrom = Math.max(from, start - 90);
  const cutTo = Math.min(to, end + 30);
  return (
    (cutFrom > from ? '…' : '') +
    oneLine(text.slice(cutFrom, cutTo)) +
    (cutTo < to ? '…' : '')
  );
}

function keywords(question: Question): string[] {
  const rule = RULES[question.id];
  if (rule) return rule.words;
  const words = question.label
    .toLowerCase()
    .split(/[^a-z-]+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
  return [...new Set(words)];
}

/** Closer keywords score higher. 0 means the number has nothing to do with the question. */
function score(
  text: string,
  matches: Match[],
  i: number,
  words: string[],
  unless?: RegExp,
) {
  const match = matches[i]!;
  const from = Math.max(matches[i - 1]?.end ?? 0, match.start - 90);
  const before = text.slice(from, match.start).toLowerCase();
  // A new sentence is a new topic.
  const sentence = before.split(/[.;!?]\s/).at(-1) ?? '';
  const after = (
    text.slice(match.end, match.end + 30).split(/[.;!?\n$]/)[0] ?? ''
  ).toLowerCase();
  if (unless?.test(`${sentence} ${after}`)) return 0;
  let best = 0;
  for (const word of words) {
    const at = sentence.lastIndexOf(word);
    if (at >= 0) best = Math.max(best, 1 / (1 + (sentence.length - at) / 30));
    const next = after.indexOf(word);
    if (next >= 0) best = Math.max(best, 0.8 / (1 + next / 30));
  }
  return best;
}

function textPattern(questionId: string): RegExp | undefined {
  const name = "([A-Z][A-Za-z.'-]+(?:[ ]+[A-Z][A-Za-z.'&-]+){0,4})";
  if (questionId === 'tenantName')
    return new RegExp(
      `Dear\\s+(?:Mr\\.|Ms\\.|Mrs\\.|Mx\\.)?\\s*${name}\\s*[,:]`,
      'g',
    );
  if (questionId === 'landlordName')
    return new RegExp(
      `(?:Sincerely|Regards|Best regards|Thank you|Yours truly),?\\s*\\n+\\s*${name}`,
      'g',
    );
  if (questionId === 'unitAddress')
    return /\b\d{1,5} (?:[A-Z0-9][A-Za-z0-9]*\.? ){1,4}(?:Street|St|Avenue|Ave|Boulevard|Blvd|Road|Rd|Drive|Dr|Lane|Ln|Way|Court|Ct|Place|Pl|Terrace)\b\.?(?:,? (?:Apt|Apartment|Unit|Suite|#)\.? ?#?[A-Za-z0-9]+)?/g;
  return undefined;
}

/**
 * A name or address, if the text gives only one. Any other must be the start
 * of it: the same address without its unit number, say.
 */
function findText(
  text: string,
  questionId: string,
): Pick<Found, 'value' | 'excerpt'> | undefined {
  const pattern = textPattern(questionId);
  if (!pattern) return undefined;
  const all = [...text.matchAll(pattern)].map((m) => ({
    value: m[1] ?? m[0],
    words: `${(m[1] ?? m[0]).toLowerCase().replace(/[^a-z0-9]+/g, ' ')} `,
    at: m,
  }));
  const longest = all.sort((a, b) => b.words.length - a.words.length)[0];
  if (!longest || !all.every((m) => longest.words.startsWith(m.words)))
    return undefined;
  const { value, at } = longest;
  const end = at.index + at[0].length;
  const lineStart = text.lastIndexOf('\n', at.index) + 1;
  const nextBreak = text.indexOf('\n', end);
  const lineEnd = nextBreak < 0 ? text.length : nextBreak;
  return {
    value,
    excerpt: sentenceAt(
      text.slice(lineStart, lineEnd),
      at.index - lineStart,
      end - lineStart,
    ),
  };
}

/**
 * Finds possible answers in the text of a landlord's letter. Only copies
 * facts that are written in the letter; yes/no questions are always left to
 * the tenant. When the text is unclear it finds nothing, rather than guess.
 */
export function findAnswers(
  fullText: string,
  questions: Question[],
  today = todayLocal(),
): Found[] {
  const text = fullText.replace(/\r\n?/g, '\n');
  // A blank line is a new topic, as is a new page.
  const paragraphs = text.split(/\n\s*\n/).map((paragraph) => ({
    paragraph,
    dates: findDates(paragraph, today),
    money: findMoney(paragraph),
  }));
  const found: Found[] = [];
  const candidates: {
    questionId: string;
    match: Match;
    paragraph: string;
    score: number;
  }[] = [];
  for (const question of questions) {
    const { id: questionId } = question;
    if (question.type === 'text') {
      const match = findText(text, questionId);
      if (match) found.push({ questionId, ...match });
      continue;
    }
    if (question.type !== 'date' && question.type !== 'number') continue;
    if (question.type === 'number' && !/amount/i.test(questionId)) continue;
    const rule = RULES[questionId];
    const words = keywords(question);
    for (const { paragraph, dates, money } of paragraphs) {
      const matches = question.type === 'date' ? dates : money;
      matches.forEach((match, i) => {
        if (
          rule?.pastOnly &&
          match.value !== undefined &&
          String(match.value) > today
        )
          return;
        const s = score(paragraph, matches, i, words, rule?.unless);
        if (s > 0.25)
          candidates.push({ questionId, match, paragraph, score: s });
      });
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  // Each figure or date answers at most one question: the one it fits best.
  const bestFit = new Map<Match, string>();
  for (const c of candidates)
    if (!bestFit.has(c.match)) bestFit.set(c.match, c.questionId);
  const settled = new Set<string>();
  const usedMatches = new Set<Match>();
  for (const c of candidates) {
    const { questionId, match, paragraph } = c;
    if (settled.has(questionId) || usedMatches.has(match)) continue;
    settled.add(questionId);
    usedMatches.add(match);
    const rivals = candidates.filter(
      (r) =>
        r.questionId === questionId &&
        bestFit.get(r.match) === questionId &&
        r.match.value !== match.value &&
        r.score >= c.score * CLOSE,
    );
    for (const r of rivals) usedMatches.add(r.match);
    if (match.value === undefined || rivals.length > 0) continue;
    found.push({
      questionId,
      value: match.value,
      excerpt: sentenceAt(paragraph, match.start, match.end),
      ...(match.assumedYear && { assumedYear: match.assumedYear }),
    });
  }
  const order = questions.map((q) => q.id);
  return found.sort(
    (a, b) => order.indexOf(a.questionId) - order.indexOf(b.questionId),
  );
}
