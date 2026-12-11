import type {
  ActionPlan,
  Applicability,
  EligibilityRule,
  GenerateActionPlan,
  TenantIssue,
} from '../types.ts';
import { UNSURE } from '../types.ts';
import { evaluateConditions, isAnswered } from './conditions.ts';
import { renderTemplate } from './renderTemplate.ts';

export const URGENT_EXPLANATION =
  'If anyone is in danger, get emergency help first. This situation may also need legal help right away: contact one of the help groups below as soon as you can.';
export const NO_MATCH_EXPLANATION =
  'Based on your answers, we could not confirm that this protection applies. A tenant counselor can help you check your situation.';

export function missingInfoExplanation(labels: string[]): string {
  return `We need more information to tell whether this protection applies. Please answer: ${labels.join('; ')}.`;
}

/**
 * A letter is drafted when the protection may apply, or when answers are
 * still missing (its placeholders show what to fill in). It is not drafted
 * when the answers point the other way, e.g. a deadline that hasn't passed, or
 * when the tenant isn't sure of a deciding fact: the letter would assert it.
 * An urgent guide that has a letter drafts it, below the help.
 */
function wantsLetter(
  applicability: Applicability,
  matched: EligibilityRule[],
  missingLabels: string[],
  unsure: boolean,
): boolean {
  if (applicability === 'potentially-applicable') return true;
  if (applicability === 'seek-legal-help') return !unsure;
  return (
    applicability === 'needs-more-information' &&
    missingLabels.length > 0 &&
    !unsure &&
    !matched.some((r) => r.outcome === 'uncertain')
  );
}

function decide(
  issue: TenantIssue,
  matched: EligibilityRule[],
  missingLabels: string[],
): { applicability: Applicability; explanation: string[] } {
  const explain = (outcomes: EligibilityRule['outcome'][]) =>
    matched
      .filter((r) => outcomes.includes(r.outcome))
      .map((r) => r.explanation);

  if (issue.urgent) {
    return {
      applicability: 'seek-legal-help',
      explanation: [URGENT_EXPLANATION],
    };
  }
  if (matched.some((r) => r.outcome === 'exception')) {
    return {
      applicability: 'exception-identified',
      explanation: explain(['exception']),
    };
  }
  if (missingLabels.length > 0) {
    return {
      applicability: 'needs-more-information',
      explanation: [
        ...explain(['uncertain']),
        missingInfoExplanation(missingLabels),
      ],
    };
  }
  if (matched.some((r) => r.outcome === 'possible')) {
    return {
      applicability: 'potentially-applicable',
      explanation: explain(['possible', 'uncertain']),
    };
  }
  // Nothing is missing, but no rule says the protection may apply. Matched
  // 'uncertain' rules say why (e.g. the deadline hasn't passed yet).
  return {
    applicability: 'not-confirmed',
    explanation: [...explain(['uncertain']), NO_MATCH_EXPLANATION],
  };
}

/** Deterministic action plan from catalog data and answers. No issue-specific logic. */
export const generateActionPlan: GenerateActionPlan = (
  issue,
  answers,
  today,
) => {
  const matched = issue.eligibilityRules.filter((rule) =>
    evaluateConditions(rule.conditions, answers, today),
  );
  const missingLabels = issue.questions
    .filter((q) => q.affectsEligibility && !isAnswered(answers, q.id))
    .map((q) => q.label);
  const unsure = issue.questions.some(
    (q) => q.affectsEligibility && answers[q.id] === UNSURE,
  );

  const { applicability, explanation } = decide(issue, matched, missingLabels);

  const steps = issue.actionSteps.filter((step) =>
    evaluateConditions(step.when ?? [], answers, today),
  );

  const plan: ActionPlan = {
    applicability,
    explanation,
    steps,
    evidenceChecklist: issue.evidenceChecklist,
    escalationResources: issue.escalationResources,
    sources: issue.sources,
  };
  if (
    issue.letterTemplate !== undefined &&
    wantsLetter(applicability, matched, missingLabels, unsure)
  ) {
    plan.letter = renderTemplate(
      issue.letterTemplate,
      answers,
      issue.questions,
      today,
    );
  }
  return plan;
};
