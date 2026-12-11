// Combines every catalog file.
// Every issue must pass validateIssues() (see catalog.test.ts).

import type { TenantIssue } from '../types.ts';
import { sanFrancisco } from './cities/san-francisco.ts';
import { commonProblemIssues } from './common-problems.ts';
import { depositIssues } from './deposits.ts';
import { entryLockoutIssues } from './entry-lockout.ts';
import { harassmentIssues } from './harassment.ts';
import { housingServicesIssues } from './housingServices.ts';
import { rentIssues } from './rent.ts';
import { withTranslations } from './translations/index.ts';
import { repairsIssues } from './repairs.ts';
import { repairsRentIssues } from './repairs-rent.ts';

export {
  rentCheckSources,
  YEARLY_LIMITS,
  type RatePeriod,
} from './rentCheck.ts';
export { AI_CHAT_SOURCES } from './ai-chat-sources.ts';

/** Lays each city's sections onto the statewide guides. */
const withCities = (issues: TenantIssue[]): TenantIssue[] =>
  issues.map((issue) => {
    const SF = sanFrancisco[issue.id];
    return SF ? { ...issue, cities: { SF } } : issue;
  });

export const tenantIssues: TenantIssue[] = withCities(
  withTranslations([
    ...depositIssues,
    ...housingServicesIssues,
    ...repairsRentIssues,
    ...rentIssues,
    ...repairsIssues,
    ...entryLockoutIssues,
    ...harassmentIssues,
    ...commonProblemIssues,
  ]),
);

/** City sections written for a guide that isn't there (caught by a test). */
export const orphanSectionIds = Object.keys(sanFrancisco).filter(
  (id) => !tenantIssues.some((i) => i.id === id),
);
