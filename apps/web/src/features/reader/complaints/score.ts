import type { Category, TenantIssue } from '@tenantrage/shared';
import type { TopicId } from '../phrases/index.ts';
import type { Sorted } from '../sortComplaint.ts';

/** A complaint, and the guides it's about: the best one first. */
export interface Complaint {
  text: string;
  guides: string[];
}

/** Complaints by the guide each is about; 'none' is about nothing here. */
export type Examples = Partial<Record<TopicId | 'none', string[]>>;

export const fromExamples = (examples: Examples): Complaint[] =>
  Object.entries(examples).flatMap(([id, texts]) =>
    texts.map((text) => ({ text, guides: id === 'none' ? [] : [id] })),
  );

const URGENT = ['eviction-notice', 'lockout-or-threats'];

/** How well complaints are matched, and the ones that aren't. */
export function score(
  complaints: Complaint[],
  sort: (text: string) => Sorted[],
  issues: TenantIssue[],
) {
  const categoryOf = (id: string) => issues.find((i) => i.id === id)!.category;
  const missed: string[] = [];
  const extra: string[] = [];
  const falseAlarms: string[] = [];
  let first = 0;
  let urgentMissed = 0;
  for (const { text, guides } of complaints) {
    const sorted = sort(text);
    const offered = sorted.flatMap((s) => s.issues.map((i) => i.id));
    const [best] = guides;
    if (!best) {
      if (sorted.length > 0)
        falseAlarms.push(`${text} (${sorted[0]!.category})`);
      continue;
    }
    if (!offered.includes(best)) {
      missed.push(`${best}: ${text}`);
      if (URGENT.includes(best)) urgentMissed += 1;
    }
    if (sorted.some((s) => s.issues[0]?.id === best)) first += 1;
    const expected: Category[] = guides.map(categoryOf);
    const unexpected = sorted
      .map((s) => s.category)
      .filter((c) => !expected.includes(c));
    if (unexpected.length > 0)
      extra.push(`${unexpected.join()} (${guides.join()}): ${text}`);
  }
  const neutral = complaints.filter((c) => c.guides.length === 0).length;
  return {
    total: complaints.length - neutral,
    urgent: complaints.filter((c) => URGENT.includes(c.guides[0]!)).length,
    neutral,
    first,
    urgentMissed,
    missed,
    extra,
    falseAlarms,
  };
}
