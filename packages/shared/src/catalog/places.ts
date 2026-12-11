import type {
  City,
  Jurisdiction,
  LegalSource,
  Resource,
  TenantIssue,
} from '../types.ts';

/** Where a guide is for: a city's version, or the place whose law it rests on. */
export const placeOf = (issue: TenantIssue): Jurisdiction =>
  issue.local?.city ?? issue.jurisdiction;

/**
 * A statewide guide as a city's tenants should read it: the city's help first,
 * its own notes and steps in `local`, and both sets of sources. Returns the
 * guide unchanged if the city adds nothing. Translate the guide first
 * (localizeIssue); this joins whatever language it is given.
 */
export function inCity(issue: TenantIssue, city: City): TenantIssue {
  const section = issue.cities?.[city];
  if (!section) return issue;
  const { cities: _, ...state } = issue;
  return {
    ...state,
    actionSteps: section.firstStep
      ? [section.firstStep, ...issue.actionSteps.slice(1)]
      : issue.actionSteps,
    escalationResources: uniqueBy(
      [...section.resources, ...issue.escalationResources],
      (r: Resource) => r.url,
    ),
    sources: uniqueBy(
      [...section.sources, ...issue.sources],
      (s: LegalSource) => s.id,
    ),
    local: { city, notes: section.notes, steps: section.steps },
  };
}

const uniqueBy = <T>(items: T[], key: (item: T) => string): T[] =>
  [
    ...new Map(items.toReversed().map((i) => [key(i), i])).values(),
  ].toReversed();
