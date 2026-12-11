// Combines every catalog file.
// Every issue must pass validateIssues() (see catalog.test.ts).

import type { TenantIssue } from '../types.ts';
import { commonProblemIssues } from './common-problems.ts';
import { depositIssues } from './deposits.ts';
import { entryLockoutIssues } from './entry-lockout.ts';
import { harassmentIssues } from './harassment.ts';
import { housingServicesIssues } from './housingServices.ts';
import { rentIssues } from './rent.ts';
import { withTranslations } from './translations/index.ts';
import { repairsIssues } from './repairs.ts';
import { repairsRentIssues } from './repairs-rent.ts';

export { AI_CHAT_SOURCES } from './ai-chat-sources.ts';

export const tenantIssues: TenantIssue[] = withTranslations([
  ...depositIssues,
  ...housingServicesIssues,
  ...repairsRentIssues,
  ...rentIssues,
  ...repairsIssues,
  ...entryLockoutIssues,
  ...harassmentIssues,
  ...commonProblemIssues,
]);
