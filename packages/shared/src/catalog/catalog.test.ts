import { describe, expect, it } from 'vitest';
import { fixtureGuidedIssue } from '../fixtures.ts';
import { generateActionPlan } from '../engine/index.ts';
import type { Question } from '../types.ts';
import { validateIssues } from '../validate.ts';
import { orphanSectionIds, tenantIssues } from './index.ts';
import { missingTranslations } from './translations/completeness.ts';
import { orphanTranslationIds } from './translations/index.ts';

describe('tenantIssues', () => {
  it('passes catalog validation', () => {
    expect(validateIssues(tenantIssues)).toEqual([]);
  });

  it('gives help, never a letter, for an eviction or a lockout', () => {
    const eviction = tenantIssues.find((i) => i.id === 'eviction-notice')!;
    expect(eviction).toMatchObject({ urgent: true, workflow: 'guided' });
    expect(eviction.letterTemplate).toBeUndefined();
    // No letter, so nothing asks who it's from or to.
    for (const id of ['tenantName', 'landlordName', 'unitAddress'])
      expect(eviction.questions.map((q) => q.id)).not.toContain(id);
    const plan = generateActionPlan(
      eviction,
      { papers: 'court', howServed: 'handed' },
      '2026-12-10',
    );
    expect(plan.applicability).toBe('seek-legal-help');
    expect(plan.letter).toBeUndefined();

    const lockout = tenantIssues.find((i) => i.id === 'lockout-or-threats')!;
    expect(lockout).toMatchObject({
      urgent: true,
      workflow: 'information',
      questions: [],
    });
    expect(lockout.letterTemplate).toBeUndefined();
  });

  it('drafts one repair letter for four guides, with help first', () => {
    const ids = ['repairs-not-made', 'sf-no-heat', 'pests', 'mold'];
    const guides = ids.map((id) => tenantIssues.find((i) => i.id === id)!);
    const answers = {
      tenantName: 'Pat Doe',
      unitAddress: '1 Main St, Apt 2',
      problemDescription: 'The heater does not turn on.',
    };
    for (const guide of guides) {
      expect(guide).toMatchObject({ urgent: true, workflow: 'guided' });
      const plan = generateActionPlan(guide, answers, '2026-12-10');
      expect(plan.applicability).toBe('seek-legal-help');
      expect(plan.letter).toBe(
        `2026-12-10

To: [Landlord or property manager name]
Re: Request for repairs at 1 Main St, Apt 2

Dear [Landlord or property manager name],

I am your tenant at 1 Main St, Apt 2. I am writing to ask you to fix the following:

The heater does not turn on.

Please let me know in writing, as soon as you can, when it will be fixed.

Sincerely,
Pat Doe`,
      );
    }
    // The guides differ only in the example of what to type.
    const same = (questions: Question[]) =>
      questions.map(({ helpText: _, ...q }) => q);
    for (const guide of guides)
      expect(same(guide.questions)).toEqual(same(guides[0]!.questions));
  });

  it('names no city, law or number of days in the repair letter', () => {
    for (const id of ['repairs-not-made', 'sf-no-heat', 'pests', 'mold']) {
      const guide = tenantIssues.find((i) => i.id === id)!;
      const text = JSON.stringify([
        guide.questions,
        guide.letterTemplate,
        ...Object.values(guide.translations!).map((tr) => [
          tr.questions,
          tr.letterTemplate,
        ]),
      ]);
      expect(text).not.toMatch(
        /San Francisco|三藩市|\bSF\b|Oakland|Rent Board|DBI|\b311\b|§|Code|Código|民法|Bộ luật|\bdays\b|días|天內|araw|ngày kể/i,
      );
    }
  });

  it('has no translations for unknown issues', () => {
    expect(orphanTranslationIds(tenantIssues)).toEqual([]);
    expect(orphanSectionIds).toEqual([]);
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
