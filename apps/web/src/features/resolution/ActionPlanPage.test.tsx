import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { fixtureGuidedIssue, fixturePlans, LOCALES } from '@tenantrage/shared';
import { I18nProvider, MESSAGES } from '../../i18n/I18nProvider.tsx';
import { ActionPlanPage } from './ActionPlanPage.tsx';

describe('ActionPlanPage applicability heading', () => {
  it('does not ask for more information when nothing is missing', () => {
    for (const locale of LOCALES) {
      const t = MESSAGES[locale].plan.applicability;
      const { unmount } = render(
        <I18nProvider initialLocale={locale}>
          <ActionPlanPage
            issue={fixtureGuidedIssue}
            plan={fixturePlans['not-confirmed']}
            onBack={() => {}}
            onRestart={() => {}}
          />
        </I18nProvider>,
      );
      expect(
        screen.getByRole('heading', { name: t['not-confirmed'] }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole('heading', { name: t['needs-more-information'] }),
      ).toBeNull();
      unmount();
    }
  });
});
