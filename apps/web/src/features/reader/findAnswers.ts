import type { Answer, Question } from '@tenantrage/shared';
import { todayLocal } from '../../lib/routing.ts';
import {
  hideNotReturned,
  isEnglish,
  PAST,
  PART_OF_DEPOSIT,
  RULES,
  type Language,
  type Rule,
} from './cues.ts';
import { findDates, findMoney, type Match } from './findDates.ts';
import { foldForCues } from './fold.ts';

/** A possible answer, for the tenant to confirm. Never used until they do. */
export interface Found {
  questionId: string;
  value: Answer;
  /** The sentence or lines it was found in, so the tenant can check it. */
  excerpt: string;
  /** The text gave no year for this date, so we assumed this one. */
  assumedYear?: number;
}

const STOP = new Set(
  'the and you your did was were date amount total have has any from for with paid that this are dollars'.split(
    ' ',
  ),
);

/** Below this, the words are too far away to mean anything. */
const RELATED = 0.25;

/** A new sentence is a new topic. */
const SENTENCE_END = /[.;!?]\s|[。！？；]/;
/** Where a new clause starts, after a value. */
const CLAUSE_END =
  / (?:and|but|y|pero|at|va|nhung|ma)(?: |$)|[，,]?\s?(?:但|而|却|可是)/;
const COMMA = /[,，、]/;
const CLAUSE_START = new RegExp(`${CLAUSE_END.source}|${COMMA.source}`);

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

/** The sentence around a match, cut down if it's long. */
function sentenceAt(text: string, start: number, end: number): string {
  let from = 0;
  let to = text.length;
  for (const m of text.matchAll(/[.;!?]\s|[。！？；]/g)) {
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

/** The rule for a question, or one made from the words in its label. */
function ruleFor(question: Question): Rule {
  const rule = RULES[question.id];
  if (rule) return rule;
  const words = question.label
    .toLowerCase()
    .split(/[^a-z-]+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
  return {
    cues: words.map((word) => ({
      language: 'en',
      pattern: new RegExp(word, 'g'),
    })),
  };
}

/**
 * How well a date or amount fits a question, and the language of the words
 * that say so. Closer words score higher; 0 has nothing to do with it.
 */
function score(
  text: string,
  matches: Match<Answer>[],
  i: number,
  question: Question,
  rule: Rule,
): { score: number; language: Language } {
  const match = matches[i]!;
  const next = matches[i + 1]?.start ?? Infinity;
  const from = Math.max(matches[i - 1]?.end ?? 0, match.start - 90);
  const before = text.slice(from, match.start).split(SENTENCE_END).at(-1) ?? '';
  const after =
    text
      .slice(match.end, Math.min(match.end + 30, next))
      .split(/[.;!?]\s|[\n$。！？；]|\.$/)[0] ?? '';
  const clause =
    text
      .slice(match.end, Math.min(match.end + 90, next))
      .split(SENTENCE_END)[0]!
      .split(CLAUSE_END)[0] ?? '';
  const near = after.split(CLAUSE_END)[0] ?? '';
  // The words have to be in the same clause. A date can open one: "On
  // October 15, I moved out".
  const opening = before.split(CLAUSE_START).at(-1) ?? '';
  const closing =
    question.type === 'date'
      ? (/^[,，]?[^,，]*/.exec(near)?.[0] ?? '')
      : (near.split(COMMA)[0] ?? '');

  const closest = (pattern: RegExp) => {
    const last = [...opening.matchAll(pattern)].at(-1);
    const back = last
      ? 1 / (1 + (opening.length - last.index - last[0].length) / 30)
      : 0;
    const [first] = closing.matchAll(pattern);
    if (!first) return back;
    const end = first.index + first[0].length;
    // "rent $3,000 deposit $2,400": a word right before the next one is its.
    if (match.end + end + 6 > next) return back;
    // "my $2,400 deposit" is as close as can be.
    if (first.index <= 1) return 1;
    return Math.max(back, 0.8 / (1 + first.index / 30));
  };

  const best = { score: 0, language: 'en' as Language };
  if (
    rule.unless?.test(`${before} ${clause}`) ||
    rule.unlessAnywhere?.test(text) ||
    (rule.unlessBefore &&
      `${before}|${clause.split(/[,，]/)[0]}`.search(rule.unlessBefore) >= 0) ||
    (question.id === 'depositAmount' && PART_OF_DEPOSIT.test(after))
  )
    return best;
  for (const { language, pattern } of rule.cues) {
    const s = closest(pattern);
    // "deposito" is both languages: take the later one.
    if (s > 0 && s >= best.score) {
      best.score = s;
      best.language = language;
    }
  }
  if (rule.other && closest(rule.other) >= (rule.strict ? RELATED : best.score))
    best.score = 0;
  return best;
}

/**
 * Whether nothing else in the sentence could be the answer: "$2,000, then
 * $500 more" or "the 4th or the 5th". Something plainly about another matter
 * doesn't count.
 */
function alone(
  text: string,
  matches: Match<Answer>[],
  i: number,
  question: Question,
): boolean {
  const match = matches[i]!;
  return matches.every((other, j) => {
    if (j === i) return true;
    if (other.value !== undefined && other.value === match.value) return true;
    const between =
      j < i
        ? text.slice(other.end, match.start)
        : text.slice(match.end, other.start);
    if (SENTENCE_END.test(between)) return true;
    const others = Object.entries(RULES).filter(([id]) =>
      question.type === 'date'
        ? false
        : id !== question.id && /amount/i.test(id),
    );
    const about = others.some(
      ([id, rule]) =>
        score(text, matches, j, { ...question, id }, rule).score > RELATED,
    );
    const elsewhere = RULES[question.id]?.other;
    return (
      about ||
      (elsewhere !== undefined &&
        score(
          text,
          matches,
          j,
          { ...question, id: '' },
          { cues: [{ language: 'en', pattern: elsewhere }] },
        ).score > RELATED)
    );
  });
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
  const text = fullText.normalize('NFC').replace(/\r\n?/g, '\n');
  // A blank line is a new topic, as is a new page.
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((paragraph) => ({
      paragraph,
      folded: hideNotReturned(foldForCues(paragraph)),
    }))
    .map(({ paragraph, folded }) => ({
      paragraph,
      folded,
      dates: findDates(folded, today),
      money: findMoney(folded, paragraph),
    }));
  const found: Found[] = [];
  const candidates: {
    questionId: string;
    match: Match<Answer>;
    value?: Answer;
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
    const rule = ruleFor(question);
    for (const { paragraph, folded, dates, money } of paragraphs) {
      const matches = question.type === 'date' ? dates : money;
      matches.forEach((match, i) => {
        const fit = score(folded, matches, i, question, rule);
        if (fit.score <= RELATED) return;
        const english = fit.language === 'en' && isEnglish(paragraph);
        // "4/5/2026" is April 5 only in English. And "December 20", written
        // in early December, might be a plan rather than last year's.
        const unclear =
          (match.ambiguous && !english) ||
          (match.assumedYear &&
            match.assumedYear < Number(today.slice(0, 4)) &&
            !(english && PAST.test(folded))) ||
          !alone(folded, matches, i, question);
        const dayFirst = fit.language === 'es' || fit.language === 'vi';
        const value = unclear
          ? undefined
          : ((match.inDayFirst !== undefined &&
            (dayFirst ||
              (typeof match.inDayFirst === 'number' && fit.language !== 'en'))
              ? match.inDayFirst
              : match.value) ?? undefined);
        if (rule.pastOnly && value !== undefined && String(value) > today)
          return;
        candidates.push({
          questionId,
          match,
          value,
          paragraph,
          score: fit.score,
        });
      });
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  // Each figure or date answers at most one question: the one it fits best.
  const settled = new Set<string>();
  const usedMatches = new Set<Match<Answer>>();
  for (const c of candidates) {
    const { questionId, match, paragraph } = c;
    if (settled.has(questionId) || usedMatches.has(match)) continue;
    settled.add(questionId);
    usedMatches.add(match);
    const rivals = candidates.filter(
      (r) => r.questionId === questionId && r.value !== c.value,
    );
    // More than one answer: leave it to the tenant.
    for (const r of rivals) usedMatches.add(r.match);
    if (c.value === undefined || rivals.length > 0) continue;
    found.push({
      questionId,
      value: c.value,
      excerpt: sentenceAt(paragraph, match.start, match.end),
      ...(match.assumedYear && { assumedYear: match.assumedYear }),
    });
  }
  const order = questions.map((q) => q.id);
  return found.sort(
    (a, b) => order.indexOf(a.questionId) - order.indexOf(b.questionId),
  );
}
