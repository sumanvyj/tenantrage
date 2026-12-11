import { describe, expect, it } from 'vitest';
import {
  fixtureAnswers,
  fixtureGuidedIssue,
  fixtureGuidedServicesIssue,
  fixtureInfoIssue,
  fixturePlans,
  fixtureUrgentIssue,
} from '../fixtures.ts';
import type { Answer, Answers, Question, TenantIssue } from '../types.ts';
import { UNSURE } from '../types.ts';
import { tenantIssues } from '../catalog/index.ts';
import {
  generateActionPlan,
  NO_MATCH_EXPLANATION,
  URGENT_EXPLANATION,
} from './index.ts';

const TODAY = '2026-02-01';
const titles = (issue: TenantIssue, answers: Answers, today = TODAY) =>
  generateActionPlan(issue, answers, today).steps.map((s) => s.title);

describe('generateActionPlan', () => {
  it('positive signals: deadline passed with nothing received', () => {
    const plan = generateActionPlan(fixtureGuidedIssue, fixtureAnswers, TODAY);
    expect(plan.applicability).toBe('potentially-applicable');
    expect(plan.explanation).toEqual(
      fixturePlans['potentially-applicable'].explanation,
    );
    expect(plan.steps).toEqual(fixturePlans['potentially-applicable'].steps);
    expect(plan.evidenceChecklist).toEqual(
      fixtureGuidedIssue.evidenceChecklist,
    );
    expect(plan.escalationResources).toEqual(
      fixtureGuidedIssue.escalationResources,
    );
    expect(plan.sources).toEqual(fixtureGuidedIssue.sources);
  });

  it('renders the letter exactly as in the potentially-applicable fixture plan', () => {
    expect(
      generateActionPlan(fixtureGuidedIssue, fixtureAnswers, TODAY).letter,
    ).toBe(fixturePlans['potentially-applicable'].letter);
  });

  it('known exception wins over positive signals and suppresses the letter', () => {
    const plan = generateActionPlan(
      fixtureGuidedIssue,
      { ...fixtureAnswers, depositAppliedToRent: 'yes' },
      TODAY,
    );
    expect(plan.applicability).toBe('exception-identified');
    expect(plan.explanation).toEqual([
      'Fixture: the deposit was applied to rent by agreement.',
    ]);
    expect(plan.letter).toBeUndefined();
  });

  it('exception wins even when eligibility info is missing', () => {
    const { moveOutDate: _omit, ...rest } = fixtureAnswers;
    const plan = generateActionPlan(
      fixtureGuidedIssue,
      { ...rest, depositAppliedToRent: 'yes' },
      TODAY,
    );
    expect(plan.applicability).toBe('exception-identified');
  });

  it('missing eligibility info gives needs-more-information with labels', () => {
    const { moveOutDate: _omit, ...rest } = fixtureAnswers;
    const plan = generateActionPlan(fixtureGuidedIssue, rest, TODAY);
    expect(plan.applicability).toBe('needs-more-information');
    expect(plan.explanation.join(' ')).toContain(
      'Date you moved out and returned keys',
    );
    expect(plan.letter).toBeDefined();
  });

  it("treats 'unsure' as unanswered", () => {
    const plan = generateActionPlan(
      fixtureGuidedIssue,
      { ...fixtureAnswers, receivedAnything: UNSURE },
      TODAY,
    );
    expect(plan.applicability).toBe('needs-more-information');
    expect(plan.explanation.join(' ')).toContain(
      'Have you received a refund or itemized statement?',
    );
    expect(
      titles(fixtureGuidedIssue, {
        ...fixtureAnswers,
        receivedAnything: UNSURE,
      }),
    ).toEqual(['Gather your records']);
  });

  it('false answers count as answered', () => {
    const plan = generateActionPlan(
      fixtureGuidedServicesIssue,
      { notifiedLandlord: false },
      TODAY,
    );
    expect(plan.applicability).toBe('potentially-applicable');
    expect(
      generateActionPlan(fixtureGuidedServicesIssue, {}, TODAY).applicability,
    ).toBe('needs-more-information');
  });

  it('zero answers count as answered and compare numerically', () => {
    const issue: TenantIssue = {
      ...fixtureInfoIssue,
      workflow: 'guided',
      questions: [
        {
          id: 'rentAmount',
          label: 'Rent amount',
          type: 'number',
          affectsEligibility: true,
        },
      ],
      eligibilityRules: [
        {
          conditions: [{ questionId: 'rentAmount', operator: 'lte', value: 0 }],
          outcome: 'possible',
          explanation: 'zero rent',
        },
      ],
      letterTemplate: 'Rent: {{rentAmount}}',
    };
    const plan = generateActionPlan(issue, { rentAmount: 0 }, TODAY);
    expect(plan.applicability).toBe('potentially-applicable');
    expect(plan.explanation).toEqual(['zero rent']);
    expect(plan.letter).toBe('Rent: $0.00');
  });

  it('nothing matched with everything answered is not-confirmed, never applicable', () => {
    const plan = generateActionPlan(
      fixtureGuidedIssue,
      { ...fixtureAnswers, receivedAnything: true },
      TODAY,
    );
    expect(plan.applicability).toBe('not-confirmed');
    expect(plan.explanation).toContain(NO_MATCH_EXPLANATION);
    expect(plan.letter).toBeUndefined();
    expect(plan.explanation.length).toBeGreaterThan(0);
  });

  describe('everything answered but no rule says it may apply (real catalog)', () => {
    const issue = (id: string) => tenantIssues.find((i) => i.id === id)!;
    const today = '2026-12-08';
    const deposit = { inCalifornia: true, receivedSoFar: 'nothing' };
    const cases: [string, string, Answers][] = [
      [
        'moved out 21 days ago, nothing received',
        'deposit-not-returned',
        { ...deposit, moveOutDate: '2026-11-17' },
      ],
      [
        'moved out today',
        'deposit-not-returned',
        { ...deposit, moveOutDate: today },
      ],
      [
        'itemized statement received',
        'deposit-not-returned',
        {
          ...deposit,
          moveOutDate: '2026-11-01',
          receivedSoFar: 'itemized-statement',
        },
      ],
      [
        'interest paid every year',
        'deposit-interest-unpaid',
        {
          inSanFrancisco: true,
          heldOneYear: true,
          depositDate: '2023-03-01',
          subsidized: false,
          interestReceived: 'every-year',
        },
      ],
    ];
    it.each(cases)('%s: not-confirmed, no letter', (_, id, answers) => {
      const plan = generateActionPlan(issue(id), answers, today);
      expect(plan.applicability).toBe('not-confirmed');
      expect(plan.letter).toBeUndefined();
      expect(plan.explanation.join(' ')).not.toMatch(/more information/);
    });

    it('a missing answer still asks for more information', () => {
      const plan = generateActionPlan(
        issue('deposit-not-returned'),
        { receivedSoFar: 'nothing', moveOutDate: '2026-11-17' },
        today,
      );
      expect(plan.applicability).toBe('needs-more-information');
    });

    it('a move-out date in the future never counts as within the deadline', () => {
      const plan = generateActionPlan(
        issue('deposit-not-returned'),
        { ...deposit, moveOutDate: '2026-12-20' },
        today,
      );
      expect(plan.applicability).toBe('not-confirmed');
      expect(plan.explanation).toEqual([NO_MATCH_EXPLANATION]);
      expect(plan.letter).toBeUndefined();
    });
  });

  it('drafts no letter when the answers point away from the protection', () => {
    const real = tenantIssues.find((i) => i.id === 'deposit-not-returned')!;
    const answers: Answers = {
      tenantName: 'A',
      landlordName: 'B',
      unitAddress: 'C',
      inCalifornia: true,
      moveOutDate: '2026-01-20',
      receivedSoFar: 'nothing',
    };
    const early = generateActionPlan(real, answers, TODAY);
    expect(early.applicability).toBe('not-confirmed');
    expect(early.letter).toBeUndefined();
    const late = generateActionPlan(
      real,
      { ...answers, moveOutDate: '2025-12-01' },
      TODAY,
    );
    expect(late.letter).toBeDefined();
  });

  it('still drafts a letter with placeholders while answers are missing', () => {
    const plan = generateActionPlan(fixtureGuidedIssue, {}, TODAY);
    expect(plan.applicability).toBe('needs-more-information');
    expect(plan.letter).toBeDefined();
  });

  describe('"Not sure" on a deciding question drafts no letter', () => {
    const values = (q: Question): (Answer | undefined)[] => [
      undefined,
      UNSURE,
      ...(q.type === 'select'
        ? (q.options ?? []).map((o) => o.value)
        : q.type === 'date'
          ? ['2020-01-01', TODAY]
          : [true, false]),
    ];
    /** Every mix of answers to the questions that decide eligibility. */
    const everyMix = (questions: Question[]): Answers[] =>
      questions
        .filter((q) => q.affectsEligibility)
        .reduce<Answers[]>(
          (mixes, q) =>
            mixes.flatMap((mix) =>
              values(q).map((v) =>
                v === undefined ? mix : { ...mix, [q.id]: v },
              ),
            ),
          [{}],
        );

    it.each(tenantIssues.filter((i) => i.workflow === 'guided'))(
      '$id',
      (issue) => {
        for (const answers of everyMix(issue.questions)) {
          if (!Object.values(answers).includes(UNSURE)) continue;
          const plan = generateActionPlan(issue, answers, TODAY);
          const context = JSON.stringify(answers);
          expect(plan.letter, context).toBeUndefined();
          expect(
            [
              'needs-more-information',
              'exception-identified',
              'seek-legal-help',
            ],
            context,
          ).toContain(plan.applicability);
          // No step may point to a letter that isn't there.
          for (const step of plan.steps)
            expect(step.description, context).not.toMatch(/letter below/i);
        }
      },
    );

    it('but a question not answered yet, or one that decides nothing, still does', () => {
      const real = tenantIssues.find((i) => i.id === 'deposit-not-returned')!;
      const answers: Answers = {
        moveOutDate: '2025-12-01',
        inCalifornia: true,
      };
      const letter = (more: Answers) =>
        generateActionPlan(real, { ...answers, ...more }, TODAY).letter;
      expect(letter({})).toBeDefined();
      expect(letter({ depositAmount: UNSURE })).toBeDefined();
      expect(letter({ receivedSoFar: UNSURE })).toBeUndefined();
    });
  });

  it('issue with no rules is not treated as applicable', () => {
    const plan = generateActionPlan(fixtureInfoIssue, {}, TODAY);
    expect(plan.applicability).toBe('not-confirmed');
    expect(plan.steps).toEqual(fixtureInfoIssue.actionSteps);
    expect(plan.letter).toBeUndefined();
  });

  describe('exact date boundary (moved out 2026-01-01, rule is >21 days)', () => {
    it('21 days: deadline not passed', () => {
      const plan = generateActionPlan(
        fixtureGuidedIssue,
        fixtureAnswers,
        '2026-01-22',
      );
      expect(plan.applicability).toBe('not-confirmed');
      expect(plan.explanation).toContain(
        'Fixture: the deadline has not passed yet.',
      );
      expect(plan.steps.map((s) => s.title)).toEqual([
        'Gather your records',
        'Wait for the deadline',
      ]);
    });

    it('22 days: deadline passed', () => {
      const plan = generateActionPlan(
        fixtureGuidedIssue,
        fixtureAnswers,
        '2026-01-23',
      );
      expect(plan.applicability).toBe('potentially-applicable');
      expect(plan.steps.map((s) => s.title)).toEqual([
        'Gather your records',
        'Send a request letter',
      ]);
    });

    it('counts calendar days across a DST change and month ends', () => {
      // 2026-03-08 is a US DST change; 22 days after 2026-02-20 is 2026-03-14.
      const answers = { ...fixtureAnswers, moveOutDate: '2026-02-20' };
      expect(
        generateActionPlan(fixtureGuidedIssue, answers, '2026-03-13')
          .applicability,
      ).toBe('not-confirmed');
      expect(
        generateActionPlan(fixtureGuidedIssue, answers, '2026-03-14')
          .applicability,
      ).toBe('potentially-applicable');
    });

    it('invalid dates never satisfy date rules', () => {
      const answers = { ...fixtureAnswers, moveOutDate: '2026-02-30' };
      expect(titles(fixtureGuidedIssue, answers)).toEqual([
        'Gather your records',
      ]);
    });
  });

  it('conditional steps are included only when all conditions hold', () => {
    expect(titles(fixtureGuidedIssue, fixtureAnswers)).toEqual([
      'Gather your records',
      'Send a request letter',
    ]);
    expect(
      titles(fixtureGuidedIssue, { ...fixtureAnswers, receivedAnything: true }),
    ).toEqual(['Gather your records']);
    expect(titles(fixtureGuidedIssue, {})).toEqual(['Gather your records']);
  });

  it('urgent guides always route to legal help', () => {
    const plan = generateActionPlan(fixtureUrgentIssue, {}, TODAY);
    expect(plan.applicability).toBe('seek-legal-help');
    expect(plan.steps).toEqual(fixtureUrgentIssue.actionSteps);
    expect(plan.escalationResources).toEqual(
      fixtureUrgentIssue.escalationResources,
    );
    expect(plan.explanation).toEqual([URGENT_EXPLANATION]);
    expect(plan.letter).toBeUndefined();
  });

  it('urgent guides with a letter draft it, whatever their rules say', () => {
    const urgent: TenantIssue = { ...fixtureGuidedIssue, urgent: true };
    for (const answers of [
      fixtureAnswers,
      {},
      { ...fixtureAnswers, depositAppliedToRent: 'yes' },
    ]) {
      const plan = generateActionPlan(urgent, answers, TODAY);
      expect(plan.applicability).toBe('seek-legal-help');
      expect(plan.explanation).toEqual([URGENT_EXPLANATION]);
      expect(plan.letter).toBeDefined();
    }
    // But not when the tenant isn't sure of a deciding fact.
    expect(
      generateActionPlan(
        urgent,
        { ...fixtureAnswers, receivedAnything: UNSURE },
        TODAY,
      ).letter,
    ).toBeUndefined();
  });

  it('is deterministic', () => {
    expect(
      generateActionPlan(fixtureGuidedIssue, fixtureAnswers, TODAY),
    ).toEqual(generateActionPlan(fixtureGuidedIssue, fixtureAnswers, TODAY));
  });
});
