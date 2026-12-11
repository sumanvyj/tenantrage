import { describe, expect, it } from 'vitest';
import { fixtureGuidedIssue } from './fixtures.ts';
import type { TenantIssue } from './types.ts';
import { validateIssues } from './validate.ts';

describe('validateIssues unused questions', () => {
  it('flags a question no rule, step or letter uses', () => {
    const errors = validateIssues([
      {
        ...fixtureGuidedIssue,
        questions: [
          ...fixtureGuidedIssue.questions,
          { id: 'petName', label: 'Pet name', type: 'text' },
        ],
      },
    ]);
    expect(errors).toEqual([
      `issue "${fixtureGuidedIssue.id}": question "petName" is not used by any rule, step or letter`,
    ]);
  });

  it('does not flag the letter fields', () => {
    const errors = validateIssues([
      { ...fixtureGuidedIssue, letterTemplate: 'Hello' },
    ]);
    for (const id of ['tenantName', 'landlordName', 'unitAddress'])
      expect(errors.join('\n')).not.toContain(`"${id}"`);
  });
});

describe('validateIssues guided', () => {
  // A plan without a letter: its steps depend on one answer.
  const letterless: TenantIssue = {
    ...fixtureGuidedIssue,
    letterTemplate: undefined,
    translations: undefined,
    questions: [
      { id: 'served', label: 'Got papers?', type: 'boolean', required: true },
    ],
    eligibilityRules: [],
    actionSteps: [
      {
        ...fixtureGuidedIssue.actionSteps[0]!,
        when: [{ questionId: 'served', operator: 'eq', value: true }],
      },
    ],
  };

  it('accepts one without a letter, which need not ask for names', () => {
    expect(validateIssues([letterless])).toEqual([]);
  });

  it('flags names asked for without a letter, or a letter without them', () => {
    const name = { id: 'tenantName', label: 'Name', type: 'text' } as const;
    expect(
      validateIssues([
        { ...letterless, questions: [...letterless.questions, name] },
      ]),
    ).toEqual([
      `issue "${letterless.id}": question "tenantName" is not used by any rule, step or letter`,
    ]);
    expect(
      validateIssues([{ ...letterless, letterTemplate: 'Hello' }]),
    ).toHaveLength(3);
  });

  it('flags questions or a letter on a guide that is not guided', () => {
    expect(
      validateIssues([{ ...fixtureGuidedIssue, workflow: 'information' }]),
    ).toEqual([
      `issue "${fixtureGuidedIssue.id}": has questions but is not guided`,
      `issue "${fixtureGuidedIssue.id}": has a letterTemplate but is not guided`,
    ]);
  });
});

describe('validateIssues featured', () => {
  it('flags two featured issues with the same rank, and an empty hook', () => {
    const errors = validateIssues([
      { ...fixtureGuidedIssue, featured: { rank: 1, hook: 'A right' } },
      {
        ...fixtureGuidedIssue,
        id: 'other',
        featured: { rank: 1, hook: ' ' },
      },
    ]);
    expect(errors).toContain('issue "other": featured hook is empty');
    expect(errors).toContain(
      `issue "other": featured rank 1 also used by "${fixtureGuidedIssue.id}"`,
    );
  });
});
