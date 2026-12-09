import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { generateActionPlan, tenantIssues } from '@tenantrage/shared';
import { en } from '../../i18n/messages/en.ts';
import { ActionPlanPage, planAsText } from './ActionPlanPage.tsx';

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
