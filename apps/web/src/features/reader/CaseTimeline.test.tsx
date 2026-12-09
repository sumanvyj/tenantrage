import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LOCALES, type Timeline } from '@tenantrage/shared';
import { I18nProvider, MESSAGES } from '../../i18n/I18nProvider.tsx';
import { CaseTimeline } from './CaseTimeline.tsx';

const TODAY = '2026-12-08';
const timeline = (daysLate: number, confirmed: boolean): Timeline => ({
  daysLate,
  confirmed,
  events: [
    { date: '2026-11-17', label: 'Moved out' },
    { date: '2026-12-08', label: 'Deadline' },
  ],
});
const heading = (t: Timeline, locale: (typeof LOCALES)[number] = 'en') => {
  const { unmount } = render(
    <I18nProvider initialLocale={locale}>
      <CaseTimeline timeline={t} today={TODAY} />
    </I18nProvider>,
  );
  const text = screen.getByRole('heading', { level: 2 }).textContent;
  unmount();
  return text;
};

describe('CaseTimeline', () => {
  it('states a confirmed deadline plainly', () => {
    const t = MESSAGES.en.timeline;
    expect(heading(timeline(-3, true))).toBe(t.left(3));
    expect(heading(timeline(0, true))).toBe(t.dueToday);
    expect(heading(timeline(4, true))).toBe(t.late(4));
  });

  it('never states a provisional deadline as settled, in any language', () => {
    for (const locale of LOCALES) {
      const t = MESSAGES[locale].timeline;
      const settled = [t.left(3), t.dueToday, t.late(4)];
      const shown = [
        heading(timeline(-3, false), locale),
        heading(timeline(0, false), locale),
        heading(timeline(4, false), locale),
      ];
      expect(shown).toEqual([t.ifLeft(3), t.ifDueToday, t.passed(4)]);
      for (const text of shown) expect(settled).not.toContain(text);
    }
  });
});
