import { describe, expect, it } from 'vitest';
import { buildTimeline } from '../engine/timeline.ts';
import { generateActionPlan } from '../engine/generateActionPlan.ts';
import type { Answers, TenantIssue } from '../types.ts';
import { tenantIssues } from './index.ts';

const TODAY = '2026-12-08';
const issue = (id: string): TenantIssue => {
  const found = tenantIssues.find((i) => i.id === id);
  if (!found) throw new Error(`no issue ${id}`);
  return found;
};
const titles = (i: TenantIssue, answers: Answers) =>
  generateActionPlan(i, answers, TODAY).steps.map((s) => s.title);

describe('deposit-not-returned', () => {
  const notReturned = issue('deposit-not-returned');
  const base: Answers = {
    tenantName: 'Ana',
    unitAddress: '1 Main St',
    inCalifornia: true,
  };
  const WITHIN_DEADLINE =
    'It has been 21 days or fewer since you moved out, so your landlord may still be within the legal deadline.';

  it('shows no California steps when the home is not in California', () => {
    for (const receivedSoFar of [
      'nothing',
      'partial-no-statement',
      'itemized-statement',
      'full-refund',
      'unsure',
    ])
      for (const moveOutDate of ['2026-12-01', '2026-10-01']) {
        const plan = generateActionPlan(
          notReturned,
          { ...base, inCalifornia: false, receivedSoFar, moveOutDate },
          TODAY,
        );
        expect(plan.applicability).toBe('exception-identified');
        expect(plan.steps.map((s) => s.title)).toEqual([]);
      }
  });

  it('still shows statement steps for a California home', () => {
    expect(
      titles(notReturned, {
        ...base,
        receivedSoFar: 'itemized-statement',
        moveOutDate: '2026-10-01',
      }),
    ).toEqual(
      expect.arrayContaining([
        'Check each charge',
        'Ask for receipts and photos',
      ]),
    );
  });

  it('drops the 21-day framing once a statement or full refund arrived', () => {
    for (const receivedSoFar of ['itemized-statement', 'full-refund']) {
      const answers = { ...base, moveOutDate: '2026-12-01', receivedSoFar };
      const plan = generateActionPlan(notReturned, answers, TODAY);
      expect(plan.explanation).not.toContain(WITHIN_DEADLINE);
      expect(plan.steps.map((s) => s.title)).not.toContain(
        'Wait for the 21-day deadline',
      );
      expect(buildTimeline(notReturned, answers, TODAY)).toBeUndefined();
    }
  });

  it('keeps the 21-day framing while nothing final has arrived', () => {
    for (const receivedSoFar of ['nothing', 'partial-no-statement', 'unsure']) {
      const answers = { ...base, moveOutDate: '2026-12-01', receivedSoFar };
      const plan = generateActionPlan(notReturned, answers, TODAY);
      expect(
        plan.explanation.filter((e) => e === WITHIN_DEADLINE),
      ).toHaveLength(1);
      expect(plan.letter).toBeUndefined();
      expect(buildTimeline(notReturned, answers, TODAY)?.events[1]?.label).toBe(
        'Deadline to return your deposit',
      );
    }
  });

  it('puts the amount returned so far in the letter', () => {
    const plan = generateActionPlan(
      notReturned,
      {
        ...base,
        moveOutDate: '2026-10-01',
        receivedSoFar: 'partial-no-statement',
        depositAmount: 2000,
        returnedAmount: 500,
      },
      TODAY,
    );
    expect(plan.letter).toContain('$2,000.00');
    expect(plan.letter).toContain(
      'The amount I have received back so far is $500.00.',
    );
  });
});

describe('deposit-interest-unpaid', () => {
  const interest = issue('deposit-interest-unpaid');
  const eligible: Answers = {
    tenantName: 'Ana',
    unitAddress: '1 Main St',
    inSanFrancisco: true,
    subsidized: false,
    heldOneYear: true,
    interestReceived: 'never',
    tenancyStatus: 'moved-out',
  };

  it('uses the deposit date: under a year is not held a full year', () => {
    const plan = generateActionPlan(
      interest,
      { ...eligible, depositDate: '2026-11-01' },
      TODAY,
    );
    expect(plan.applicability).toBe('exception-identified');
    expect(plan.letter).toBeUndefined();
    expect(plan.steps.map((s) => s.title)).toEqual([
      'Find your deposit records',
    ]);
  });

  it('may apply once the deposit date is over a year ago', () => {
    const plan = generateActionPlan(
      interest,
      { ...eligible, depositDate: '2024-11-01' },
      TODAY,
    );
    expect(plan.applicability).toBe('potentially-applicable');
    expect(plan.letter).toBeDefined();
  });

  it('does not overrule a "held one year" answer across a leap day', () => {
    // 365 days, but 2024-02-29 falls inside: let the tenant's answer decide.
    const plan = generateActionPlan(
      interest,
      { ...eligible, depositDate: '2023-12-09' },
      '2024-12-08',
    );
    expect(plan.applicability).toBe('potentially-applicable');
  });
});
