import type { TenantIssue } from '../../types.ts';

/** Translations for several issues, keyed by issue id. */
export type IssueTranslations = Record<
  string,
  NonNullable<TenantIssue['translations']>
>;
