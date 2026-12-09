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
