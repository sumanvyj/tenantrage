import { slugErrors } from './places.ts';
import { LOCALES, type Condition, type TenantIssue } from './types.ts';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const PLACEHOLDER = /\{\{\s*([\w-]+)\s*\}\}/g;
const LETTER_FIELDS = ['tenantName', 'landlordName', 'unitAddress'];

/**
 * Checks a catalog for broken references and contract violations.
 * Returns a list of human-readable problems; an empty list means valid.
 */
export function validateIssues(issues: TenantIssue[]): string[] {
  const errors: string[] = [];
  const issueIds = new Set<string>();

  for (const issue of issues) {
    const at = `issue "${issue.id}"`;
    if (issueIds.has(issue.id)) errors.push(`${at}: duplicate issue id`);
    issueIds.add(issue.id);

    const questionIds = new Set<string>();
    for (const q of issue.questions) {
      if (questionIds.has(q.id))
        errors.push(`${at}: duplicate question id "${q.id}"`);
      questionIds.add(q.id);
      if (q.type === 'select' && !q.options?.length)
        errors.push(`${at}: select question "${q.id}" has no options`);
    }

    const sourceIds = new Set<string>();
    for (const s of issue.sources) {
      if (sourceIds.has(s.id))
        errors.push(`${at}: duplicate source id "${s.id}"`);
      sourceIds.add(s.id);
      if (!ISO_DATE.test(s.checkedOn))
        errors.push(`${at}: source "${s.id}" checkedOn is not YYYY-MM-DD`);
      if (!s.url.startsWith('https://'))
        errors.push(`${at}: source "${s.id}" url is not https`);
      if (!s.quote.trim()) errors.push(`${at}: source "${s.id}" has no quote`);
    }

    const checkConditions = (conditions: Condition[], where: string) => {
      for (const c of conditions) {
        if (!questionIds.has(c.questionId))
          errors.push(
            `${at}: ${where} references unknown question "${c.questionId}"`,
          );
        const needsValue =
          c.operator !== 'answered' && c.operator !== 'unanswered';
        if (needsValue && c.value === undefined)
          errors.push(`${at}: ${where} operator "${c.operator}" needs a value`);
        if (c.operator.startsWith('daysSince') && typeof c.value !== 'number')
          errors.push(
            `${at}: ${where} operator "${c.operator}" needs a number of days`,
          );
      }
    };

    issue.eligibilityRules.forEach((rule, i) => {
      if (rule.conditions.length === 0)
        errors.push(`${at}: eligibilityRules[${i}] has no conditions`);
      checkConditions(rule.conditions, `eligibilityRules[${i}]`);
    });

    issue.actionSteps.forEach((step, i) => {
      for (const id of step.sourceIds)
        if (!sourceIds.has(id))
          errors.push(
            `${at}: actionSteps[${i}] references unknown source "${id}"`,
          );
      checkConditions(step.when ?? [], `actionSteps[${i}]`);
    });

    if (issue.letterTemplate) {
      for (const [, token] of issue.letterTemplate.matchAll(PLACEHOLDER))
        if (token !== 'today' && token && !questionIds.has(token))
          errors.push(
            `${at}: letter placeholder "{{${token}}}" has no question`,
          );
    }

    // A question nothing reads only costs the tenant time. The letter fields
    // are exempt if there's a letter, which must ask them (checked below).
    const used = new Set<string>(issue.letterTemplate ? LETTER_FIELDS : []);
    for (const rule of issue.eligibilityRules)
      for (const c of rule.conditions) used.add(c.questionId);
    for (const step of issue.actionSteps)
      for (const c of step.when ?? []) used.add(c.questionId);
    for (const [, token] of issue.letterTemplate?.matchAll(PLACEHOLDER) ?? [])
      if (token) used.add(token);
    for (const q of issue.questions)
      if (!used.has(q.id))
        errors.push(
          `${at}: question "${q.id}" is not used by any rule, step or letter`,
        );

    if (issue.workflow === 'guided') {
      if (issue.questions.length === 0)
        errors.push(`${at}: guided issue has no questions`);
      // A letter is optional, but one has to say who it's from and to.
      if (issue.letterTemplate)
        for (const field of LETTER_FIELDS)
          if (!questionIds.has(field))
            errors.push(`${at}: its letter needs the "${field}" question`);
    } else {
      if (issue.questions.length > 0)
        errors.push(`${at}: has questions but is not guided`);
      if (issue.letterTemplate)
        errors.push(`${at}: has a letterTemplate but is not guided`);
    }

    const cities = Object.entries(issue.cities ?? {});
    if (issue.jurisdiction === 'CA') {
      for (const s of issue.sources)
        if (s.jurisdiction !== 'CA')
          errors.push(`${at}: statewide, but source "${s.id}" is local`);
    } else if (cities.length > 0)
      errors.push(`${at}: only a statewide guide can have city sections`);
    if (issue.local) errors.push(`${at}: local is for inPlace to set`);

    for (const [city, section] of cities) {
      const where = `${at} city "${city}"`;
      const ids = new Set(sourceIds);
      for (const s of section.sources) {
        if (ids.has(s.id))
          errors.push(`${where}: duplicate source id "${s.id}"`);
        ids.add(s.id);
        if (s.jurisdiction !== city)
          errors.push(`${where}: source "${s.id}" is not that city's`);
        if (!ISO_DATE.test(s.checkedOn))
          errors.push(`${where}: source "${s.id}" checkedOn is not YYYY-MM-DD`);
        if (!s.url.startsWith('https://'))
          errors.push(`${where}: source "${s.id}" url is not https`);
        if (!s.quote.trim())
          errors.push(`${where}: source "${s.id}" has no quote`);
      }
      for (const r of section.resources)
        if (!r.url.startsWith('https://'))
          errors.push(`${where}: resource "${r.title}" url is not https`);
      const steps = section.firstStep
        ? [section.firstStep, ...section.steps]
        : section.steps;
      for (const step of steps) {
        for (const id of step.sourceIds)
          if (!ids.has(id))
            errors.push(
              `${where}: step "${step.title}" references unknown source "${id}"`,
            );
        if (step.when)
          errors.push(`${where}: step "${step.title}" can't have conditions`);
      }
      if (section.firstStep && issue.actionSteps[0]?.when)
        errors.push(`${where}: replaces a step that has conditions`);
      for (const [locale, tr] of Object.entries(section.translations ?? {})) {
        if (
          tr.notes.length !== section.notes.length ||
          tr.steps.length !== section.steps.length ||
          !tr.firstStep !== !section.firstStep
        )
          errors.push(`${where} translation "${locale}": not the same parts`);
      }
    }

    if (issue.sources.length === 0) errors.push(`${at}: no sources`);

    for (const r of issue.escalationResources)
      if (!r.url.startsWith('https://'))
        errors.push(`${at}: resource "${r.title}" url is not https`);

    errors.push(...validateTranslations(issue, at, questionIds));
  }

  errors.push(...slugErrors(issues));

  const ranks = new Map<number, string>();
  for (const issue of issues) {
    if (!issue.featured) continue;
    const { rank, hook } = issue.featured;
    const at = `issue "${issue.id}"`;
    if (!hook.trim()) errors.push(`${at}: featured hook is empty`);
    const other = ranks.get(rank);
    if (other)
      errors.push(`${at}: featured rank ${rank} also used by "${other}"`);
    ranks.set(rank, issue.id);
  }

  for (const issue of issues)
    for (const id of issue.relatedIssueIds ?? [])
      if (id === issue.id || !issueIds.has(id))
        errors.push(`issue "${issue.id}": unknown related issue "${id}"`);

  return errors;
}

function validateTranslations(
  issue: TenantIssue,
  at: string,
  questionIds: Set<string>,
): string[] {
  const errors: string[] = [];
  const known = new Set<string>(LOCALES);

  for (const [locale, tr] of Object.entries(issue.translations ?? {})) {
    const where = `${at} translation "${locale}"`;
    if (!known.has(locale) || locale === 'en') {
      errors.push(`${where}: unsupported locale`);
      continue;
    }
    if (!tr) continue;

    const tooLong = (
      name: string,
      translated: unknown[] | undefined,
      english: unknown[],
    ) => {
      if (translated && translated.length > english.length)
        errors.push(`${where}: ${name} has more entries than the English`);
    };
    tooLong('eligibility', tr.eligibility, issue.eligibility);
    tooLong('exceptions', tr.exceptions, issue.exceptions);
    tooLong('evidenceChecklist', tr.evidenceChecklist, issue.evidenceChecklist);
    tooLong('ruleExplanations', tr.ruleExplanations, issue.eligibilityRules);
    tooLong('ruleDeadlines', tr.ruleDeadlines, issue.eligibilityRules);
    tooLong('actionSteps', tr.actionSteps, issue.actionSteps);

    for (const [id, q] of Object.entries(tr.questions ?? {})) {
      const question = issue.questions.find((x) => x.id === id);
      if (!question) {
        errors.push(`${where}: unknown question "${id}"`);
        continue;
      }
      const values = new Set(question.options?.map((o) => o.value));
      for (const value of Object.keys(q.options ?? {}))
        if (!values.has(value))
          errors.push(`${where}: question "${id}" has no option "${value}"`);
    }

    if (tr.letterTemplate !== undefined) {
      if (!issue.letterTemplate)
        errors.push(`${where}: letterTemplate but the issue has none`);
      for (const [, token] of tr.letterTemplate.matchAll(PLACEHOLDER))
        if (token !== 'today' && token && !questionIds.has(token))
          errors.push(
            `${where}: letter placeholder "{{${token}}}" has no question`,
          );
    }
  }

  return errors;
}
