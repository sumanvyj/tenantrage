import { describe, expect, it, test } from 'vitest';
import { tenantIssues } from '@tenantrage/shared';
import { MESSAGES } from '../../../i18n/I18nProvider.tsx';
import { LISTS, TOPICS } from '../phrases/index.ts';
import { sortComplaint } from '../sortComplaint.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fil } from './fil.ts';
import { mixed } from './mixed.ts';
import { fromExamples, score, type Complaint } from './score.ts';
import { vi } from './vi.ts';
import { zh } from './zh.ts';

// Two kinds of complaints. `examples` were written along with the phrases, so
// they say what must keep working. The held-out ones were written by another
// model that never saw the phrases, and scored before anyone read them; the
// pull requests that added them give those first scores. Their misses were
// then used to improve the phrases, so a pass here is a guard against getting
// worse, not a measure of how well a new complaint will do.

const run = (complaints: Complaint[]) =>
  score(complaints, (text) => sortComplaint(text, tenantIssues), tenantIssues);

const EXAMPLES = { en, es, zh, fil, vi, mixed };

describe.each(Object.entries(EXAMPLES))('examples: %s', (_, examples) => {
  const result = run(fromExamples(examples));

  it('offers the right guide for every one', () => {
    expect(result.missed).toEqual([]);
  });

  it('never offers the eviction or lockout guide for nothing', () => {
    const offered = (examples.none ?? []).filter((text) =>
      sortComplaint(text, tenantIssues).some((s) =>
        s.issues.some((i) =>
          ['eviction-notice', 'lockout-or-threats'].includes(i.id),
        ),
      ),
    );
    expect(offered).toEqual([]);
  });

  it('stays quiet about almost everything else', () => {
    expect(result.falseAlarms.length).toBeLessThanOrEqual(2);
  });
});

const HELD_OUT = Object.entries(
  import.meta.glob<Complaint[]>('./heldout/*.json', {
    eager: true,
    import: 'default',
  }),
);

describe.each(HELD_OUT)('held-out: %s', (_, complaints) => {
  const result = run(complaints);

  it('keeps its score', () => {
    expect(result.urgentMissed / result.urgent).toBeLessThan(0.1);
    expect(result.missed.length / result.total).toBeLessThan(0.12);
    expect(result.extra.length / result.total).toBeLessThan(0.3);
    expect(result.falseAlarms.length).toBeLessThanOrEqual(2);
  });
});

describe('the example in the box', () => {
  test.each(Object.entries(MESSAGES))('finds its guides: %s', (_, t) => {
    const offered = sortComplaint(
      t.reader.complaintPlaceholder,
      tenantIssues,
    ).flatMap((s) => s.issues.map((i) => i.id));
    expect(offered).toEqual(
      expect.arrayContaining(['deposit-not-returned', 'mold']),
    );
  });
});

describe('the phrases', () => {
  it('cover every guide, under its own category', () => {
    for (const issue of tenantIssues)
      expect(TOPICS).toHaveProperty(issue.id, issue.category);
  });

  // Uppercase would never match, and folding could change what \D means.
  test.each(Object.entries(LISTS))('are lowercase: %s', (_, { phrases }) => {
    for (const source of Object.values(phrases).flat())
      expect(source).toBe(source.toLowerCase());
  });
});
