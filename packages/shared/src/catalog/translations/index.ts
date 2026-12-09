import type { TenantIssue } from '../../types.ts';
import { translations as commonProblems } from './common-problems.ts';
import { translations as deposits } from './deposits.ts';
import { translations as rentEntryHarassment } from './rent-entry-harassment.ts';
import { translations as repairsServices } from './repairs-services.ts';
import type { IssueTranslations } from './types.ts';

const all: IssueTranslations = {
  ...deposits,
  ...repairsServices,
  ...rentEntryHarassment,
  ...commonProblems,
};

/** Ids in the translation files that match no issue (caught by a test). */
export const orphanTranslationIds = (issues: TenantIssue[]) => {
  const ids = new Set(issues.map((i) => i.id));
  return Object.keys(all).filter((id) => !ids.has(id));
};

/** Lays each issue's translations, if any, onto the issue. */
export const withTranslations = (issues: TenantIssue[]): TenantIssue[] =>
  issues.map((issue) => {
    const tr = all[issue.id];
    return tr
      ? { ...issue, translations: { ...issue.translations, ...tr } }
      : issue;
  });
