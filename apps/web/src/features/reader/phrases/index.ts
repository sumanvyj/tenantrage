import type { Category } from '@tenantrage/shared';
import { foldLetters, hasVietnameseAccents, plain } from '../fold.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fil } from './fil.ts';
import { vi, viAccented, viPlain } from './vi.ts';
import { zh } from './zh.ts';

/**
 * Ways people say what a guide is about, by the guide's id. Each is a pattern
 * to find in a sentence that has been through `fold`, or only `plain` where
 * accents are kept.
 */
export type Phrases = Partial<Record<TopicId, string[]>>;

/**
 * Every guide's category, by id. Kept here rather than read from the guides a
 * page lists, so a problem is recognized even where its guide doesn't apply.
 */
export const TOPICS = {
  'eviction-notice': 'harassment',
  'lockout-or-threats': 'harassment',
  'sf-landlord-harassment': 'harassment',
  'sf-buyout-offer': 'harassment',
  retaliation: 'harassment',
  discrimination: 'harassment',
  'repairs-not-made': 'repairs',
  'sf-no-heat': 'repairs',
  mold: 'repairs',
  pests: 'repairs',
  'entry-without-notice': 'privacy',
  'decreased-housing-services': 'housing-services',
  'deposit-not-returned': 'deposits',
  'deposit-interest-unpaid': 'deposits',
  'deposit-nonrefundable': 'deposits',
  'deposit-unfair-deductions': 'deposits',
  'deposit-pre-move-out-inspection': 'deposits',
  'deposit-too-high': 'deposits',
  'move-in-fees': 'deposits',
  'rent-increase': 'rent',
  'rent-increase-notice': 'rent',
  'ca-rent-cap': 'rent',
  'sf-rental-fee-disclosures': 'rent',
} satisfies Record<string, Category>;

export type TopicId = keyof typeof TOPICS;

interface List {
  phrases: Phrases;
  /** Matched with accents kept; only text that has them is tried. */
  accents?: true;
  /** Only tried on text with no accents. */
  noAccents?: true;
  /** What may come before and after a phrase. Anything, if not given. */
  before?: string;
  after?: string;
}

const WORD_START = '(?<![a-z0-9])';
const SYLLABLE = { before: '(?<![\\p{L}\\p{N}])', after: '(?![\\p{L}\\p{N}])' };

/** Every language is tried on every sentence, so mixed languages work too. */
export const LISTS: Record<string, List> = {
  en: { phrases: en, before: WORD_START },
  es: { phrases: es, before: WORD_START },
  fil: { phrases: fil, before: WORD_START },
  // No spaces between words.
  zh: { phrases: zh },
  // Each syllable is a word, so a phrase has to end where one does.
  vi: { phrases: vi, accents: true, ...SYLLABLE },
  viAccented: { phrases: viAccented, accents: true, ...SYLLABLE },
  viFolded: { phrases: vi, noAccents: true, ...SYLLABLE },
  viPlain: { phrases: viPlain, noAccents: true, ...SYLLABLE },
};

const compile = () =>
  Object.values(LISTS).map((list) => ({
    ...list,
    patterns: Object.entries(list.phrases).flatMap(([topic, sources]) =>
      sources.map((source) => ({
        topic: topic as TopicId,
        pattern: new RegExp(
          `${list.before ?? ''}(?:${list.accents ? source : foldLetters(source)})${list.after ?? ''}`,
          'u',
        ),
      })),
    ),
  }));

// Made when first needed: most visits never use the box.
let compiled: ReturnType<typeof compile> | undefined;

/** How many of each topic's phrases a sentence has. */
export function topicsIn(sentence: string): Map<TopicId, number> {
  const accented = plain(sentence);
  const folded = foldLetters(accented);
  const vietnamese = hasVietnameseAccents(sentence);
  const topics = new Map<TopicId, number>();
  compiled ??= compile();
  for (const { accents, noAccents, patterns } of compiled) {
    if (vietnamese ? noAccents : accents) continue;
    const text = accents ? accented : folded;
    for (const { topic, pattern } of patterns)
      if (pattern.test(text)) topics.set(topic, (topics.get(topic) ?? 0) + 1);
  }
  return topics;
}
