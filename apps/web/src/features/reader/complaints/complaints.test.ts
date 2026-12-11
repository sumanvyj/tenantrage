import { describe, expect, it, test } from 'vitest';
import { tenantIssues } from '@tenantrage/shared';
import { PHRASES, TOPICS } from '../phrases/index.ts';
import { sortComplaint } from '../sortComplaint.ts';
import { en } from './en.ts';
import en1 from './heldout/en-1.json';
import en2 from './heldout/en-2.json';
import en3 from './heldout/en-3.json';
import { fromExamples, score, type Complaint } from './score.ts';

// Two kinds of complaints. `examples` were written along with the phrases, so
// they say what must keep working. The held-out ones were written by another
// model that never saw the phrases, and scored before anyone read them; the
// pull requests that added them give those first scores. Their misses were
// then used to improve the phrases, so a pass here is a guard against getting
// worse, not a measure of how well a new complaint will do.

const run = (complaints: Complaint[]) =>
  score(complaints, (text) => sortComplaint(text, tenantIssues), tenantIssues);

const EXAMPLES = { en };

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

/** The least each may score, out of 100 complaints and 40 urgent ones. */
const HELD_OUT: [string, Complaint[], { offered: number; urgent: number }][] = [
  ['en-1', en1, { offered: 95, urgent: 39 }],
  ['en-2', en2, { offered: 95, urgent: 39 }],
  ['en-3', en3, { offered: 95, urgent: 39 }],
];

describe.each(HELD_OUT)('held-out: %s', (_, complaints, least) => {
  const result = run(complaints);

  it('keeps its score', () => {
    expect(result.urgent - result.urgentMissed).toBeGreaterThanOrEqual(
      least.urgent,
    );
    expect(result.total - result.missed.length).toBeGreaterThanOrEqual(
      least.offered,
    );
    expect(result.extra.length / result.total).toBeLessThan(0.2);
    expect(result.falseAlarms.length).toBeLessThanOrEqual(2);
  });
});

describe('the phrases', () => {
  it('cover every guide, under its own category', () => {
    for (const issue of tenantIssues)
      expect(TOPICS).toHaveProperty(issue.id, issue.category);
  });

  // Uppercase would never match, and folding could change what \D means.
  test.each(Object.entries(PHRASES))('are lowercase: %s', (_, phrases) => {
    for (const source of Object.values(phrases).flat())
      expect(source).not.toMatch(/[A-Z]/);
  });
});
