import { LOCALES, type TenantIssue } from '../../types.ts';

const PLACEHOLDER = /\{\{\s*([\w-]+)\s*\}\}/g;
const placeholders = (text: string) =>
  [...new Set([...text.matchAll(PLACEHOLDER)].map((m) => m[1]))].sort();

/**
 * Everything tenant-facing in an issue that has no translation, per
 * language. An empty list means the issue is fully translated.
 */
export function missingTranslations(issue: TenantIssue): string[] {
  const missing: string[] = [];
  for (const locale of LOCALES) {
    if (locale === 'en') continue;
    const tr = issue.translations?.[locale];
    const at = (what: string) => missing.push(`${locale}: ${what}`);
    if (!tr) {
      at('no translation');
      continue;
    }
    if (!tr.title) at('title');
    if (!tr.shortDescription) at('shortDescription');
    if (!tr.summary) at('summary');
    if (issue.featured && !tr.featuredHook) at('featuredHook');
    if (!tr.keywords?.length) at('keywords');
    const list = (name: string, tr: unknown[] | undefined, n: number) => {
      for (let i = 0; i < n; i++) if (!tr?.[i]) at(`${name}[${i}]`);
    };
    list('eligibility', tr.eligibility, issue.eligibility.length);
    list('exceptions', tr.exceptions, issue.exceptions.length);
    list(
      'evidenceChecklist',
      tr.evidenceChecklist,
      issue.evidenceChecklist.length,
    );
    list(
      'ruleExplanations',
      tr.ruleExplanations,
      issue.eligibilityRules.length,
    );
    issue.eligibilityRules.forEach((rule, i) => {
      if (rule.landlordDeadline && !tr.ruleDeadlines?.[i])
        at(`ruleDeadlines[${i}]`);
    });
    issue.actionSteps.forEach((_, i) => {
      const step = tr.actionSteps?.[i];
      if (!step?.title) at(`actionSteps[${i}].title`);
      if (!step?.description) at(`actionSteps[${i}].description`);
    });
    for (const q of issue.questions) {
      const qt = tr.questions?.[q.id];
      if (!qt?.label) at(`questions.${q.id}.label`);
      if (q.helpText && !qt?.helpText) at(`questions.${q.id}.helpText`);
      for (const o of q.options ?? [])
        if (!qt?.options?.[o.value]) at(`questions.${q.id}.options.${o.value}`);
    }
    for (const [city, section] of Object.entries(issue.cities ?? {}))
      if (
        (section.notes.length || section.steps.length || section.firstStep) &&
        !section.translations?.[locale]
      )
        at(`cities.${city}`);
    if (issue.letterTemplate) {
      if (!tr.letterTemplate) at('letterTemplate');
      else if (
        placeholders(tr.letterTemplate).join() !==
        placeholders(issue.letterTemplate).join()
      )
        at('letterTemplate placeholders differ from the English');
    }
  }
  return missing;
}
