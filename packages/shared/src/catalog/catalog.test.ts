import { describe, expect, it } from 'vitest';
import { fixtureGuidedIssue } from '../fixtures.ts';
import { validateIssues } from '../validate.ts';
import { tenantIssues } from './index.ts';
import { missingTranslations } from './translations/completeness.ts';
import { orphanTranslationIds } from './translations/index.ts';

describe('tenantIssues', () => {
  it('passes catalog validation', () => {
    expect(validateIssues(tenantIssues)).toEqual([]);
  });

  it('gives help, never a letter, for an eviction or a lockout', () => {
    for (const id of ['eviction-notice', 'lockout-or-threats']) {
      const issue = tenantIssues.find((i) => i.id === id)!;
      expect(issue).toMatchObject({
        urgent: true,
        workflow: 'information',
        questions: [],
      });
      expect(issue.letterTemplate).toBeUndefined();
    }
  });

  it('has no translations for unknown issues', () => {
    expect(orphanTranslationIds(tenantIssues)).toEqual([]);
  });

  // An issue is either untranslated or translated completely, in every
  // language: no half-translated pages.
  it('translates every started issue completely', () => {
    const partial = Object.fromEntries(
      tenantIssues
        .filter((i) => Object.keys(i.translations ?? {}).length > 0)
        .map((i) => [i.id, missingTranslations(i)] as const)
        .filter(([, missing]) => missing.length > 0),
    );
    expect(partial).toEqual({});
  });

  it('translates every issue into every language', () => {
    const untranslated = tenantIssues
      .filter((i) => missingTranslations(i).length > 0)
      .map((i) => i.id);
    expect(untranslated).toEqual([]);
  });

  it('lists what a translation is missing', () => {
    const missing = missingTranslations({
      ...fixtureGuidedIssue,
      translations: {
        es: { reviewedBy: 'ai-only', title: 'T', letterTemplate: 'Hola' },
      },
    });
    expect(missing).toContain('fil: no translation');
    expect(missing).toContain('es: summary');
    expect(missing).toContain(
      'es: letterTemplate placeholders differ from the English',
    );
  });

  it('requires a translated deadline label for each rule that has one', () => {
    const deadlines = fixtureGuidedIssue.eligibilityRules
      .map((r, i) => (r.landlordDeadline ? i : -1))
      .filter((i) => i >= 0);
    expect(deadlines.length).toBeGreaterThan(0);
    const missing = missingTranslations(fixtureGuidedIssue);
    for (const i of deadlines)
      expect(missing).toContain(`es: ruleDeadlines[${i}]`);
  });
});
