import { describe, expect, it } from 'vitest';
import { fixtureGuidedIssue } from '../../fixtures.ts';
import { tenantIssues } from '../index.ts';
import {
  englishSnapshot,
  snapshotDrift,
  type EnglishSnapshot,
} from './englishSnapshot.ts';
import snapshotFile from './english-snapshot.json' with { type: 'json' };

const recorded: EnglishSnapshot = snapshotFile;

describe('English snapshot for translations', () => {
  it('matches the English that translations line up with', () => {
    const drift = snapshotDrift(recorded, englishSnapshot(tenantIssues));
    if (drift.length > 0)
      expect.fail(
        [
          'English text that translations are matched to by position has changed:',
          ...drift.map((d) => `  - ${d}`),
          '',
          'Translations are matched to English by index, so they may now show the',
          'wrong text. Re-check (and reorder or update) the translations for these',
          'issues in packages/shared/src/catalog/translations/*.ts, then regenerate',
          'the snapshot with: pnpm translations:snapshot',
        ].join('\n'),
      );
  });

  it('catches a reordered or inserted rule', () => {
    const issue = {
      ...fixtureGuidedIssue,
      translations: { es: { reviewedBy: 'ai-only' as const } },
    };
    const before = englishSnapshot([issue]);
    const [first, ...rest] = issue.eligibilityRules;
    const reordered = englishSnapshot([
      { ...issue, eligibilityRules: [...rest, first!] },
    ]);
    expect(snapshotDrift(before, reordered)).toContain(
      `${issue.id} ruleExplanations[0]: was "${first!.explanation}", now "${rest[0]!.explanation}"`,
    );
    const inserted = englishSnapshot([
      {
        ...issue,
        actionSteps: [
          { title: 'New step', description: 'd', sourceIds: [] },
          ...issue.actionSteps,
        ],
      },
    ]);
    const drift = snapshotDrift(before, inserted);
    expect(drift[0]).toMatch(/actionSteps\[0\]: was ".*", now "New step"/);
    expect(drift.join('\n')).toMatch(/actionSteps\[3\]: added/);
    expect(snapshotDrift(before, englishSnapshot([issue]))).toEqual([]);
  });

  it('catches a reworded question or letter', () => {
    const issue = {
      ...fixtureGuidedIssue,
      translations: { es: { reviewedBy: 'ai-only' as const } },
    };
    const [first, ...rest] = issue.questions;
    const drift = snapshotDrift(
      englishSnapshot([issue]),
      englishSnapshot([
        {
          ...issue,
          questions: [{ ...first!, label: 'New label' }, ...rest],
          letterTemplate: `Hello\n${issue.letterTemplate}`,
        },
      ]),
    ).join('\n');
    expect(drift).toContain(`now "${first!.id}: New label"`);
    expect(drift).toContain('now "Hello"');
  });
});
