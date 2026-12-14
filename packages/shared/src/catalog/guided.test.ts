import { describe, expect, it } from 'vitest';
import { generateActionPlan } from '../engine/index.ts';
import {
  UNSURE,
  type Answer,
  type Answers,
  type Applicability,
  type TenantIssue,
} from '../types.ts';
import { tenantIssues } from './index.ts';

// How a guided guide is tested: see "Adding a guided plan" in
// docs/methodology.md. A new one only needs its scenarios below.

const TODAY = '2026-12-11';
const daysAgo = (n: number) =>
  new Date(Date.parse(TODAY) - n * 86_400_000).toISOString().slice(0, 10);

const guided = tenantIssues.filter((i) => i.workflow === 'guided');
const byId = (id: string) => guided.find((i) => i.id === id)!;

/** What happens, in words → the plan it should give. */
interface Scenario {
  name: string;
  answers: Answers;
  plan: Applicability;
  letter: boolean;
  /** The first words of each step, in order. */
  steps: string[];
  /** Words the explanation must have. */
  says?: string;
}

const DEDUCTIONS = { inCalifornia: true, statementReceived: true };
const deductionSteps = [
  'If the list came more than 21 days',
  'Check every charge',
  'If you were charged for professional',
  'If a charge is for a “nonrefundable”',
  'Send your letter',
  'Consider small claims',
];
const recent = ['If you got the list 14 days ago', ...deductionSteps];

const INSPECTION = { inCalifornia: true, movedOut: false };
const inspectionSteps = [
  'Ask for an initial inspection',
  'Set a time',
  'Get the written list',
  'Save the list',
  'Take your own move-out photos',
  'Once you have decided to move',
];
const leaving = [
  'Take your own move-out photos',
  'Once you have decided to move',
];

const ENTRY = { inCalifornia: true, emergency: false, consented: false };
const entrySteps = {
  log: 'Keep a log',
  ask: 'If you did not get proper notice',
  hours: 'If entries come outside business hours',
  counselor: 'Talk to a tenant counselor',
  harassment: 'If entries feel like harassment',
};
const { log, ask, hours, counselor, harassment } = entrySteps;

// Always help first and a lawyer last; never a letter or a date.
const EV = {
  help: 'Get qualified help today',
  respond: 'Respond on time if you got court papers',
  handed: 'If someone handed you the court papers',
  left: 'If the court papers were left',
  late: 'If 10 or more days have passed',
  pay: 'If you got a 3-day notice to pay',
  fix: 'If you got a 3-day notice to fix',
  quit3: 'If you got a 3-day notice to move out',
  end: 'If you got a 30-, 60- or 90-day notice',
  verbal: 'If your landlord told you to leave',
  notice: 'If you got a notice, not court papers',
  locked: 'If your landlord changed the locks',
  reason: 'Ask a lawyer if the eviction reason',
};
const evicted = (
  name: string,
  answers: Answers,
  steps: (keyof typeof EV)[],
): Scenario => ({
  name,
  answers,
  plan: 'seek-legal-help',
  letter: false,
  steps: ['help', ...steps, 'reason'].map((k) => EV[k as keyof typeof EV]),
});
const COURT = { papers: 'court' };

const SCENARIOS: Record<string, Scenario[]> = {
  'eviction-notice': [
    evicted('court papers, not saying how', COURT, ['respond']),
    evicted('court papers, handed over', { ...COURT, howServed: 'handed' }, [
      'respond',
      'handed',
    ]),
    evicted('court papers, left and mailed', { ...COURT, howServed: 'left' }, [
      'respond',
      'left',
    ]),
    evicted('court papers, some other way', { ...COURT, howServed: 'other' }, [
      'respond',
    ]),
    evicted(
      'handed over 9 days ago',
      { ...COURT, howServed: 'handed', papersDate: daysAgo(9) },
      ['respond', 'handed'],
    ),
    evicted(
      'handed over 10 days ago: the deadline may be close or passed',
      { ...COURT, howServed: 'handed', papersDate: daysAgo(10) },
      ['respond', 'handed', 'late'],
    ),
    evicted(
      'left and mailed 20 days ago',
      { ...COURT, howServed: 'left', papersDate: daysAgo(20) },
      ['respond', 'left', 'late'],
    ),
    evicted(
      'not sure when the papers came',
      { ...COURT, howServed: 'handed', papersDate: UNSURE },
      ['respond', 'handed'],
    ),
    evicted('3-day notice to pay', { papers: 'pay' }, ['pay', 'notice']),
    evicted('3-day notice to fix', { papers: 'fix' }, ['fix', 'notice']),
    evicted('3-day notice to move out', { papers: 'quit3' }, [
      'quit3',
      'notice',
    ]),
    evicted('30-, 60- or 90-day notice', { papers: 'end' }, ['end', 'notice']),
    evicted('told to leave, nothing in writing', { papers: 'verbal' }, [
      'verbal',
    ]),
    evicted('something else, or not sure', { papers: 'other' }, [
      'respond',
      'notice',
    ]),
    evicted(
      'a notice, with court-paper answers left over',
      { papers: 'pay', howServed: 'handed', papersDate: daysAgo(20) },
      ['pay', 'notice'],
    ),
    evicted(
      'told to leave and locked out',
      { papers: 'verbal', lockedOut: true },
      ['verbal', 'locked'],
    ),
    evicted(
      'court papers and utilities shut off',
      { ...COURT, howServed: 'handed', lockedOut: true },
      ['respond', 'handed', 'locked'],
    ),
    evicted('not locked out', { papers: 'verbal', lockedOut: false }, [
      'verbal',
    ]),
  ],
  'deposit-unfair-deductions': [
    {
      name: 'got the list today',
      answers: { ...DEDUCTIONS, statementDate: TODAY },
      plan: 'potentially-applicable',
      letter: true,
      steps: recent,
      says: 'You got the list 14 days ago or less',
    },
    {
      name: 'day 14: the last day to ask',
      answers: { ...DEDUCTIONS, statementDate: daysAgo(14) },
      plan: 'potentially-applicable',
      letter: true,
      steps: recent,
      says: 'You got the list 14 days ago or less',
    },
    {
      name: 'day 15: too late for the 14-day rule, but can still ask',
      answers: { ...DEDUCTIONS, statementDate: daysAgo(15) },
      plan: 'potentially-applicable',
      letter: true,
      steps: deductionSteps,
      says: 'More than 14 days have passed',
    },
    {
      name: 'not sure when the list came',
      answers: { ...DEDUCTIONS, statementDate: UNSURE },
      plan: 'potentially-applicable',
      letter: true,
      steps: ['If you are not sure when you got the list', ...deductionSteps],
      says: 'The date matters',
    },
    {
      name: 'no list came',
      answers: { inCalifornia: true, statementReceived: false },
      plan: 'exception-identified',
      letter: false,
      steps: [],
      says: 'My landlord kept my security deposit',
    },
    {
      name: 'home outside California',
      answers: { ...DEDUCTIONS, inCalifornia: false, statementDate: TODAY },
      plan: 'exception-identified',
      letter: false,
      steps: [],
    },
  ],
  'deposit-pre-move-out-inspection': [
    {
      name: 'tenant gave notice',
      answers: { ...INSPECTION, endReason: 'tenant-notice' },
      plan: 'potentially-applicable',
      letter: true,
      steps: inspectionSteps,
    },
    ...['lease-end', 'landlord-notice'].map((endReason) => ({
      name: `${endReason}: warned before sending`,
      answers: { ...INSPECTION, endReason },
      plan: 'potentially-applicable' as const,
      letter: true,
      steps: inspectionSteps,
      says: 'does not always mean you have to move',
    })),
    {
      name: '3-day notice or court papers: eviction help, no inspection',
      answers: { ...INSPECTION, endReason: 'three-day' },
      plan: 'exception-identified',
      letter: false,
      steps: [],
      says: 'Court papers have a short deadline',
    },
    {
      name: 'nobody has given notice',
      answers: { ...INSPECTION, endReason: 'none-yet' },
      plan: 'not-confirmed',
      letter: false,
      steps: leaving,
      says: 'Come back when that has happened',
    },
    {
      name: 'not sure how it is ending',
      answers: { ...INSPECTION, endReason: 'other' },
      plan: 'not-confirmed',
      letter: false,
      steps: leaving,
    },
    {
      name: 'already moved out',
      answers: {
        inCalifornia: true,
        movedOut: true,
        endReason: 'tenant-notice',
      },
      plan: 'exception-identified',
      letter: false,
      steps: [],
    },
    {
      name: 'home outside California',
      answers: {
        ...INSPECTION,
        inCalifornia: false,
        endReason: 'tenant-notice',
      },
      plan: 'exception-identified',
      letter: false,
      steps: [],
    },
  ],
  'entry-without-notice': [
    ...['none', 'informal', 'written-short'].map((noticeGiven) => ({
      name: `${noticeGiven}: asks for written notice`,
      answers: { ...ENTRY, noticeGiven, outsideHours: false },
      plan: 'potentially-applicable' as const,
      letter: true,
      steps: [log, ask, counselor, harassment],
    })),
    {
      name: 'no notice, at night',
      answers: { ...ENTRY, noticeGiven: 'none', outsideHours: true },
      plan: 'potentially-applicable',
      letter: true,
      steps: [log, ask, hours, counselor, harassment],
      says: 'needs your agreement at the time',
    },
    ...['written-ok', 'agreed', 'sale-call'].flatMap((noticeGiven) => [
      {
        name: `${noticeGiven}: no letter`,
        answers: { ...ENTRY, noticeGiven, outsideHours: false },
        plan: 'not-confirmed' as const,
        letter: false,
        steps: [log, counselor, harassment],
      },
      {
        name: `${noticeGiven}, but at night: asks about the hours`,
        answers: { ...ENTRY, noticeGiven, outsideHours: true },
        plan: 'potentially-applicable' as const,
        letter: true,
        steps: [log, hours, counselor, harassment],
        says: 'needs your agreement at the time',
      },
    ]),
    {
      name: 'emergency',
      answers: { ...ENTRY, emergency: true, noticeGiven: 'none' },
      plan: 'exception-identified',
      letter: false,
      steps: [log, counselor, harassment],
    },
    {
      name: 'not sure it was an emergency',
      answers: { ...ENTRY, emergency: UNSURE, noticeGiven: 'none' },
      plan: 'needs-more-information',
      letter: false,
      steps: [log, counselor, harassment],
    },
    {
      name: 'let them in',
      answers: { ...ENTRY, consented: true, noticeGiven: 'none' },
      plan: 'exception-identified',
      letter: false,
      steps: [log, counselor, harassment],
    },
    {
      name: 'home outside California',
      answers: { ...ENTRY, inCalifornia: false, noticeGiven: 'none' },
      plan: 'exception-identified',
      letter: false,
      steps: [],
    },
  ],
};

describe.each(Object.entries(SCENARIOS))('%s', (id, scenarios) => {
  it.each(scenarios.map((s) => [s.name, s] as const))('%s', (_, s) => {
    const plan = generateActionPlan(byId(id), s.answers, TODAY);
    expect(plan.applicability).toBe(s.plan);
    expect(plan.letter !== undefined).toBe(s.letter);
    expect(plan.steps).toHaveLength(s.steps.length);
    s.steps.forEach((start, i) =>
      expect(plan.steps[i]!.title.slice(0, start.length)).toBe(start),
    );
    if (s.says) expect(plan.explanation.join(' ')).toContain(s.says);
  });
});

it('asks for written notice before entry only when the law does', () => {
  const entry = byId('entry-without-notice');
  expect(entry.letterTemplate).toContain(
    'written notice whenever section 1954 requires it',
  );
  // The advice on recording, in every language, and its source.
  expect(entry.sources.map((s) => s.id)).toContain('pen-recording');
  for (const tr of Object.values(entry.translations!))
    expect(tr.evidenceChecklist!.at(-1)).toMatch(/California|加州/);
});

/** Every guide's answers that change its plan, in every combination. */
function combinations(issue: TenantIssue): Answers[] {
  const conditions = [
    ...issue.eligibilityRules.flatMap((r) => r.conditions),
    ...issue.actionSteps.flatMap((s) => s.when ?? []),
  ];
  const read = new Set(conditions.map((c) => c.questionId));
  let all: Answers[] = [{}];
  for (const q of issue.questions) {
    if (!read.has(q.id) && !q.affectsEligibility) continue;
    const values: (Answer | undefined)[] =
      q.type === 'boolean'
        ? [true, false]
        : q.type === 'select'
          ? q.options!.map((o) => o.value)
          : q.type === 'date'
            ? conditions
                .filter(
                  (c) =>
                    c.questionId === q.id && c.operator.startsWith('daysSince'),
                )
                .flatMap((c) => [Number(c.value), Number(c.value) + 1])
                .map(daysAgo)
            : [1];
    if (q.allowUnsure) values.push(UNSURE);
    // The page sends the tenant back to a required question they skipped.
    if (!q.required) values.push(undefined);
    all = all.flatMap((answers) =>
      values.map((v) =>
        v === undefined ? answers : { ...answers, [q.id]: v },
      ),
    );
  }
  return all;
}

describe.each(guided.map((i) => [i.id, i] as const))('%s', (id, issue) => {
  it('never drafts a letter the answers don’t support', () => {
    for (const answers of combinations(issue)) {
      const plan = generateActionPlan(issue, answers, TODAY);
      const at = `${id} ${JSON.stringify(answers)}`;
      if (plan.letter === undefined) continue;
      expect(plan.applicability, at).not.toBe('exception-identified');
      expect(plan.applicability, at).not.toBe('not-confirmed');
      for (const q of issue.questions.filter((q) => q.affectsEligibility))
        expect(answers[q.id], `${at}: ${q.id}`).not.toBe(UNSURE);
      expect(plan.letter).not.toContain('{{');
    }
  });

  // Questions the older guides leave optional are hidden behind a one-tap
  // question on the plan page instead. Don't add to this list.
  const OLDER = [
    'deposit-not-returned',
    'deposit-interest-unpaid',
    'decreased-housing-services',
  ];
  it.skipIf(OLDER.includes(id))('requires each deciding answer', () => {
    for (const q of issue.questions)
      if (q.affectsEligibility)
        expect(q, q.id).toHaveProperty('required', true);
  });

  // The urgent guides' "ask a counselor" step says nothing about the law.
  it.skipIf(issue.urgent)('has a source for every step', () => {
    for (const step of issue.actionSteps)
      expect(step.sourceIds, step.title).not.toEqual([]);
  });

  // The guide's page lists every step, and only the plan has the letter.
  it('never says a letter is below', () => {
    for (const step of issue.actionSteps)
      expect(step.description).not.toMatch(/letter below/i);
    for (const tr of Object.values(issue.translations!))
      for (const step of tr.actionSteps!)
        expect(step!.description).not.toMatch(
          /carta de abajo|下方的信|sulat sa ibaba|thư dưới đây/i,
        );
  });

  it.runIf(issue.letterTemplate)(
    'has a letter that asks, the same in every language',
    () => {
      const letter = issue.letterTemplate!;
      expect(letter).toContain('{{today}}');
      expect(letter).toContain('{{tenantName}}');
      expect(letter).not.toMatch(
        /withhold|repair and deduct|illegal|unlawful|violat|bad faith|penalt|twice/i,
      );
      const numbers = letter.match(/\d[\d.]*\d|\d/g) ?? [];
      for (const [locale, tr] of Object.entries(issue.translations!))
        for (const n of numbers)
          expect(tr.letterTemplate, `${locale}: ${n}`).toContain(n);
    },
  );
});
