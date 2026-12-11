import { LOCALES } from './types.ts';
import type {
  City,
  Jurisdiction,
  LegalSource,
  Resource,
  TenantIssue,
} from './types.ts';

/**
 * Where guides are for, and each place's name in addresses. A city's page is
 * under its state's. To add a city: an entry here, its sections
 * (catalog/cities/), and its name in each language's messages.
 */
export const PLACES: Record<
  Jurisdiction,
  { slug: string; parent?: Jurisdiction }
> = {
  CA: { slug: 'california' },
  SF: { slug: 'san-francisco', parent: 'CA' },
};

export const PLACE_IDS = Object.keys(PLACES) as Jurisdiction[];
export const CITIES = PLACE_IDS.filter((id): id is City => id !== 'CA');

/** The guide's name in its address. */
export const slugOf = (issue: TenantIssue): string => issue.slug ?? issue.id;

/** Where a guide is for: a city's version, or the place whose law it rests on. */
export const placeOf = (issue: TenantIssue): Jurisdiction =>
  issue.local?.city ?? issue.jurisdiction;

/** Whether a place has its own page for this guide. */
export const isIn = (issue: TenantIssue, place: Jurisdiction): boolean =>
  place === issue.jurisdiction || (place !== 'CA' && !!issue.cities?.[place]);

/** The place whose page of this guide to show someone in `place`. */
export const placeFor = (
  issue: TenantIssue,
  place: Jurisdiction,
): Jurisdiction => (isIn(issue, place) ? place : issue.jurisdiction);

/**
 * A guide as a place's tenants should read it. For a city with a section on a
 * statewide guide, that's the city's help first, its own notes and steps in
 * `local`, and both sets of sources. Anything else comes back unchanged.
 * Translate the guide first (localizeIssue); this joins whatever language it
 * is given.
 */
export function inPlace(issue: TenantIssue, place: Jurisdiction): TenantIssue {
  const section = place === 'CA' ? undefined : issue.cities?.[place];
  if (!section || place === 'CA') return issue;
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
    local: { city: place, notes: section.notes, steps: section.steps },
  };
}

/** First parts of addresses that can't name a place or a guide. */
const RESERVED = ['sf', 'issues', 'case', 'api', 'assets', 'ocr', 'index'];

/** Addresses that would be ambiguous, or not work. */
export function slugErrors(
  issues: TenantIssue[],
  places: Record<string, { slug: string; parent?: string }> = PLACES,
): string[] {
  const reserved = new Set([
    ...Object.values(places).map((p) => p.slug),
    ...LOCALES.map((l) => l.toLowerCase()),
    ...RESERVED,
  ]);
  const taken = new Set<string>();
  const errors: string[] = [];
  for (const issue of issues) {
    const slug = slugOf(issue);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
      errors.push(`issue "${issue.id}": "${slug}" can't be an address`);
    // Unique within a state and its cities, so a name in an address means one
    // guide there. Another state can use the same name for its own guide.
    const state = places[issue.jurisdiction]?.parent ?? issue.jurisdiction;
    if (reserved.has(slug) || taken.has(`${state}/${slug}`))
      errors.push(`issue "${issue.id}": address "${slug}" is taken`);
    taken.add(`${state}/${slug}`);
  }
  return errors;
}

const uniqueBy = <T>(items: T[], key: (item: T) => string): T[] =>
  [
    ...new Map(items.toReversed().map((i) => [key(i), i])).values(),
  ].toReversed();
