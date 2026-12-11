import { describe, expect, it } from 'vitest';
import { fixtureGuidedIssue } from './fixtures.ts';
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
