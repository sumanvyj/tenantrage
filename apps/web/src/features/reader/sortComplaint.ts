import type { Category, TenantIssue } from '@tenantrage/shared';
import { fold, splitSentences } from './fold.ts';
import { TOPICS, topicsIn, type TopicId } from './phrases/index.ts';

export interface Sorted {
  category: Category;
  /** The tenant's own sentences about this. */
  said: string[];
  issues: TenantIssue[];
}

/** Most urgent first. */
const ORDER: Category[] = [
  'harassment',
  'repairs',
  'privacy',
  'housing-services',
  'deposits',
  'rent',
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * How many of the issue's keywords appear, each starting a word. One that's
 * also in the guide's title counts a little more, to break ties.
 */
function keywordScore(text: string, issue: TenantIssue): number {
  const title = fold(issue.title);
  return [...new Set(issue.keywords.map(fold))]
    .filter((k) => new RegExp(`(?<![a-z0-9])${escape(k)}`).test(text))
    .reduce((n, k) => n + (title.includes(k) ? 1.1 : 1), 0);
}

/**
 * The category's guides that fit best: urgent ones whose own phrases appear,
 * then by phrases and search keywords in the complaint. If nothing fits, the
 * category's first guides.
 */
function rank(
  text: string,
  hits: Map<TopicId, number>,
  issues: TenantIssue[],
): TenantIssue[] {
  const scored = issues
    .map((issue) => {
      const phrases = hits.get(issue.id as TopicId) ?? 0;
      return {
        issue,
        urgent: issue.urgent && phrases > 0 ? 1 : 0,
        score: 2 * phrases + keywordScore(text, issue),
      };
    })
    .filter((s) => s.score > 0);
  if (scored.length === 0) return issues.slice(0, 3);
  return scored
    .sort((a, b) => b.urgent - a.urgent || b.score - a.score)
    .slice(0, 3)
    .map((s) => s.issue);
}

/** Sorts a complaint, in any order and any words, into the app's categories. */
export function sortComplaint(text: string, issues: TenantIssue[]): Sorted[] {
  const said = new Map<Category, string[]>();
  const hits = new Map<TopicId, number>();
  for (const sentence of splitSentences(text)) {
    const categories = new Set<Category>();
    for (const [topic, n] of topicsIn(sentence)) {
      hits.set(topic, (hits.get(topic) ?? 0) + n);
      categories.add(TOPICS[topic]);
    }
    for (const category of categories)
      said.set(category, [...(said.get(category) ?? []), sentence]);
  }
  const folded = fold(text);
  return ORDER.flatMap((category) => {
    const sentences = said.get(category);
    if (!sentences) return [];
    const inCategory = issues.filter((i) => i.category === category);
    return [
      { category, said: sentences, issues: rank(folded, hits, inCategory) },
    ];
  });
}
