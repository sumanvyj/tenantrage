import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildTimeline,
  fixtureGuidedIssue,
  fixtureGuidedServicesIssue,
  fixtureIssues,
  tenantIssues,
  type TenantIssue,
} from '@tenantrage/shared';
import { App } from '../App.tsx';
import { normalize, searchIssues } from '../features/discovery/categories.ts';
import { detectLocale, I18nProvider, MESSAGES } from './I18nProvider.tsx';
import { localizeIssue } from './localizeIssue.ts';
import { at, go } from '../testing.ts';

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('detectLocale', () => {
  it('prefers a saved choice, then the browser, then English', () => {
    expect(detectLocale('vi', ['es-MX'])).toBe('vi');
    expect(detectLocale(null, ['es-MX', 'en'])).toBe('es');
    expect(detectLocale(null, ['zh-CN'])).toBe('zh-Hant');
    expect(detectLocale(null, ['tl-PH'])).toBe('fil');
    expect(detectLocale('klingon', ['de-DE'])).toBe('en');
  });
});

describe('messages', () => {
  it('every language has every key', () => {
    const keys = (o: object, prefix = ''): string[] =>
      Object.entries(o).flatMap(([k, v]) =>
        v && typeof v === 'object'
          ? keys(v as object, `${prefix}${k}.`)
          : [`${prefix}${k}`],
      );
    const english = keys(MESSAGES.en).sort();
    for (const messages of Object.values(MESSAGES))
      expect(keys(messages).sort()).toEqual(english);
  });
});

describe('localizeIssue', () => {
  it('uses English for English', () => {
    expect(localizeIssue(fixtureGuidedIssue, 'en').status).toBe('source');
  });

  it('falls back to English when there is no translation', () => {
    const result = localizeIssue(fixtureGuidedServicesIssue, 'es');
    expect(result.status).toBe('english-fallback');
    expect(result.issue).toBe(fixtureGuidedServicesIssue);
  });

  it('shows unreviewed translations, marked as such', () => {
    const shown = localizeIssue(fixtureGuidedIssue, 'es');
    expect(shown.status).toBe('unreviewed');
    expect(shown.issue.title).toContain('depósito');
  });

  it('shows reviewed translations, field by field over English', () => {
    const reviewed: TenantIssue = {
      ...fixtureGuidedIssue,
      translations: {
        'zh-Hant': { reviewedBy: 'human', title: '標題' },
      },
    };
    const { issue, status } = localizeIssue(reviewed, 'zh-Hant');
    expect(status).toBe('translated');
    expect(issue.title).toBe('標題');
    expect(issue.summary).toBe(fixtureGuidedIssue.summary);
    expect(issue.eligibilityRules[0]!.conditions).toBe(
      fixtureGuidedIssue.eligibilityRules[0]!.conditions,
    );
  });
});

describe('localizeIssue deadlines', () => {
  it('translates the deadline label shown on the timeline', () => {
    const issue = tenantIssues.find((i) => i.id === 'deposit-not-returned')!;
    const es = localizeIssue(issue, 'es').issue;
    const timeline = buildTimeline(
      es,
      {
        inCalifornia: true,
        moveOutDate: '2026-12-01',
        receivedSoFar: 'nothing',
      },
      '2026-12-08',
    );
    expect(timeline?.events[1]?.label).toBe('Plazo para devolver su depósito');
    // Rules without a deadline stay without one.
    expect(es.eligibilityRules[0]).not.toHaveProperty('landlordDeadline');
  });
});

describe('search', () => {
  it('ignores accents and matches both languages', () => {
    expect(normalize('Tiền đặt cọc')).toBe('tien dat coc');
    const es = localizeIssue(fixtureGuidedIssue, 'es').issue;
    expect(searchIssues([es], 'deposito')).toHaveLength(1);
    expect(searchIssues([es], 'deposit')).toHaveLength(1);
    const zh = localizeIssue(fixtureGuidedIssue, 'zh-Hant').issue;
    expect(searchIssues([zh], '押金')).toHaveLength(1);
  });
});

describe('App in Spanish', () => {
  it('translates the UI and switches language from the header', () => {
    window.history.replaceState(null, '', '/es/');
    render(
      <I18nProvider>
        <App issues={fixtureIssues} />
      </I18nProvider>,
    );
    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('searchbox')).toHaveAttribute(
      'placeholder',
      MESSAGES.es.discovery.searchPlaceholder,
    );

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'vi' },
    });
    expect(document.documentElement.lang).toBe('vi');
    expect(window.localStorage.getItem('tenantrage.locale')).toBe('vi');
  });

  it('keeps the letter in English and shows a translated copy', async () => {
    window.history.replaceState(null, '', '/es/');
    render(
      <I18nProvider>
        <App issues={fixtureIssues} />
      </I18nProvider>,
    );
    await go(`/es${at(fixtureGuidedIssue, 'intake')}`);
    const t = MESSAGES.es;

    fireEvent.change(screen.getByLabelText(/Su nombre/), {
      target: { value: 'Pat' },
    });
    fireEvent.change(screen.getByLabelText(/Dirección de la unidad/), {
      target: { value: '1 Main St' },
    });
    fireEvent.change(screen.getByLabelText(/Fecha en que se mudó/), {
      target: { value: '2020-01-01' },
    });
    fireEvent.change(screen.getByLabelText(/Monto del depósito/), {
      target: { value: '1000' },
    });
    fireEvent.click(screen.getByRole('radio', { name: t.intake.no }));
    fireEvent.change(screen.getByLabelText(/Aceptó por escrito/), {
      target: { value: 'no' },
    });
    fireEvent.click(screen.getByRole('button', { name: t.intake.submit }));

    expect(
      screen.getByText(t.plan.applicability['potentially-applicable']),
    ).toBeInTheDocument();
    const letter = screen.getByLabelText<HTMLTextAreaElement>(
      t.plan.letterLabel,
    );
    expect(letter.value).toContain('Dear [Landlord name],');
    expect(screen.getByText(t.plan.translationTitle)).toBeInTheDocument();
    expect(
      screen.getByText(/Estimado\/a \[Nombre del arrendador\]/),
    ).toBeInTheDocument();
  });
});

describe('an issue with only its homepage text translated', () => {
  it('is translated on the homepage, with a warning, and opens in English', async () => {
    const issue: TenantIssue = {
      ...fixtureGuidedIssue,
      translations: { vi: { reviewedBy: 'ai-only', title: 'Tiền đặt cọc' } },
    };
    window.history.replaceState(null, '', '/vi/');
    render(
      <I18nProvider>
        <App issues={[issue]} />
      </I18nProvider>,
    );
    const { content } = MESSAGES.vi;
    expect(screen.getByText('Tiền đặt cọc', { selector: '.issue-title' }));
    expect(screen.getByText(content.unreviewed)).toBeInTheDocument();

    await go(`/vi${at(issue)}`);
    expect(screen.getByText(issue.title)).toHaveAttribute('lang', 'en');
    expect(screen.getByText(content.englishOnly)).toBeInTheDocument();
  });
});

describe('reader and timeline in Spanish', () => {
  it('translates the complaint box and says which languages it reads', () => {
    window.history.replaceState(null, '', '/es/');
    render(
      <I18nProvider>
        <App issues={fixtureIssues} />
      </I18nProvider>,
    );
    const t = MESSAGES.es;
    expect(
      screen.getByPlaceholderText(t.reader.complaintPlaceholder),
    ).toBeInTheDocument();
    expect(
      screen.getByText(`${t.reader.ownLanguage} ${t.reader.englishOnly}`),
    ).toBeInTheDocument();
    expect(screen.getByText(t.reader.addLetterPhoto)).toBeInTheDocument();

    fireEvent.change(
      screen.getByPlaceholderText(t.reader.complaintPlaceholder),
      {
        target: { value: 'They still have my deposit.' },
      },
    );
    // Sorting reads English; the button shows the Spanish title.
    expect(
      screen.getByRole('button', { name: /se quedó con mi depósito.*→/ }),
    ).toBeInTheDocument();
  });
});
