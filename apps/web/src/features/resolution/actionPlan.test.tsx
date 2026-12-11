import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  generateActionPlan,
  inPlace,
  LOCALES,
  tenantIssues,
} from '@tenantrage/shared';
import { en } from '../../i18n/messages/en.ts';
import { I18nProvider, MESSAGES } from '../../i18n/I18nProvider.tsx';
import { localizeIssue } from '../../i18n/localizeIssue.ts';
import { IssueDetailPage } from '../discovery/IssueDetailPage.tsx';
import { ActionPlanPage, planAsText } from './ActionPlanPage.tsx';
import { at } from '../../testing.ts';

const DEPOSIT = tenantIssues.find((i) => i.id === 'deposit-not-returned')!;

describe('action plan check date', () => {
  // Real catalog sources, with one checked earlier than the rest.
  const sources = DEPOSIT.sources.map((s, i) =>
    i === 0 ? { ...s, checkedOn: '2026-01-02' } : s,
  );
  const issue = { ...DEPOSIT, sources };
  const plan = {
    ...generateActionPlan(issue, {}, '2026-12-08'),
    letter: 'Dear landlord',
    sources,
  };

  it('matches the guide’s oldest check date, not the newest', () => {
    render(
      <ActionPlanPage
        issue={issue}
        plan={plan}
        onBack={() => {}}
        onRestart={() => {}}
      />,
    );
    expect(
      screen.getByText(/Sources checked on 2026-01-02\./),
    ).toBeInTheDocument();
    expect(planAsText(en, issue, plan, 'Dear landlord')).toContain(
      'Sources checked on 2026-01-02.',
    );
  });
});

describe('a guide with a San Francisco section', () => {
  it.each(LOCALES)('shows it on the guide, the plan and the copy (%s)', (l) => {
    const mold = tenantIssues.find((i) => i.id === 'mold')!;
    const issue = inPlace(localizeIssue(mold, l).issue, 'SF');
    const plan = generateActionPlan(issue, {}, '2026-12-10');
    const heading = MESSAGES[l].places.inCity.SF;
    const [step] = issue.local!.steps;
    const props = { issue, onStart() {}, onBack() {}, onRestart() {} };
    for (const page of [
      <IssueDetailPage {...props} />,
      <ActionPlanPage {...props} plan={plan} />,
    ]) {
      const { unmount } = render(
        <I18nProvider initialLocale={l}>{page}</I18nProvider>,
      );
      expect(screen.getByRole('heading', { name: heading })).toBeVisible();
      expect(screen.getByText(step!.description)).toBeVisible();
      // San Francisco's help, then the state's.
      const links = screen
        .getAllByRole('link')
        .map((a) => a.getAttribute('href')!);
      const at = (part: string) => links.findIndex((u) => u.includes(part));
      expect(at('sf.gov')).toBeGreaterThan(-1);
      expect(at('sf.gov')).toBeLessThan(at('lawhelpca'));
      unmount();
    }
    const text = planAsText(MESSAGES[l], issue, plan, '');
    expect(text).toContain(heading.toUpperCase());
    expect(text).toContain(`1. ${step!.title}: ${step!.description}`);
  });
});
