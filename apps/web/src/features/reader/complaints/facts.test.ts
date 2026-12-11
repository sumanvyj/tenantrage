import { describe, expect, it } from 'vitest';
import { tenantIssues, type Answer } from '@tenantrage/shared';
import { findAnswers } from '../findAnswers.ts';

// Messages another model wrote without seeing the code, with the facts in
// them. As in complaints.test.ts, their misses were used to improve it
// afterward: this guards against getting worse. The first scores are in the
// pull request that added them.

interface Message {
  text: string;
  moveOutDate?: string;
  depositAmount?: number;
}

const FACTS = ['moveOutDate', 'depositAmount'] as const;
const TODAY = '2026-12-11';
const { questions } = tenantIssues.find(
  (i) => i.id === 'deposit-not-returned',
)!;

const SETS = Object.entries(
  import.meta.glob<Message[]>('./facts/*.json', {
    eager: true,
    import: 'default',
  }),
);

describe.each(SETS)('facts: %s', (file, messages) => {
  it('is rarely wrong, and still finds many', () => {
    let facts = 0;
    let right = 0;
    const wrong: { text: string; fact: string; got: Answer }[] = [];
    for (const message of messages) {
      const found = findAnswers(message.text, questions, TODAY);
      for (const fact of FACTS) {
        const got = found.find((f) => f.questionId === fact)?.value;
        // A deposit isn't looked for in Filipino.
        const lookedFor = fact === 'moveOutDate' || !file.includes('/fil-');
        if (message[fact] && lookedFor) facts++;
        if (got === undefined) continue;
        if (got === message[fact]) right++;
        else wrong.push({ text: message.text, fact, got });
      }
    }
    expect(
      right / (right + wrong.length),
      JSON.stringify(wrong, null, 1),
    ).toBeGreaterThan(0.9);
    expect(right / facts).toBeGreaterThanOrEqual(0.4);
  });
});
