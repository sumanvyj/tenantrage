import type { Category } from '@tenantrage/shared';
import { fold, foldLetters } from '../fold.ts';
import { en } from './en.ts';

/**
 * Ways people say what a guide is about, by the guide's id. Each is a pattern
 * to find in a sentence that has been through `fold`.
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

interface Compiled {
  topic: TopicId;
  pattern: RegExp;
}

const compile = (phrases: Phrases): Compiled[] =>
  Object.entries(phrases).flatMap(([topic, sources]) =>
    sources.map((source) => ({
      topic: topic as TopicId,
      pattern: new RegExp(`(?<![a-z0-9])(?:${foldLetters(source)})`),
    })),
  );

export const PHRASES: Record<string, Phrases> = { en };

const COMPILED = Object.values(PHRASES).flatMap(compile);

/** How many of each topic's phrases a sentence has. */
export function topicsIn(sentence: string): Map<TopicId, number> {
  const text = fold(sentence);
  const topics = new Map<TopicId, number>();
  for (const { topic, pattern } of COMPILED)
    if (pattern.test(text)) topics.set(topic, (topics.get(topic) ?? 0) + 1);
  return topics;
}
