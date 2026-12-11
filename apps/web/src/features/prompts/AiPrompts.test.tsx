import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { inCity, LOCALES, tenantIssues } from '@tenantrage/shared';
import { App } from '../../App.tsx';
import { I18nProvider, MESSAGES } from '../../i18n/I18nProvider.tsx';
import { buildTimelinePrompt } from './buildPrompt.ts';

const t = MESSAGES.en.prompts;
const byId = (id: string) => tenantIssues.find((i) => i.id === id)!;

function show(hash: string, locale: (typeof LOCALES)[number] = 'en') {
  window.location.hash = hash;
  return render(
    <I18nProvider initialLocale={locale}>
      <App />
    </I18nProvider>,
  );
}

function clipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  });
}

const textarea = () => screen.getByLabelText<HTMLTextAreaElement>(t.textLabel);

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('AI prompts', () => {
  it('shows the warning without a tap, in every language', () => {
    for (const locale of LOCALES) {
      const m = MESSAGES[locale].prompts;
      const { unmount } = show('#/issues/rent-increase', locale);
      for (const warning of m.warnings)
        expect(screen.getByText(warning)).toBeVisible();
      expect(screen.getByRole('link', { name: m.urgentLink })).toHaveAttribute(
        'href',
        '/issues/eviction-notice/',
      );
      unmount();
    }
  });

  it('copies the English prompt', async () => {
    const writeText = vi.fn(async () => {});
    clipboard(writeText);
    show('#/issues/rent-increase', 'es');
    const es = MESSAGES.es.prompts;
    await act(async () =>
      fireEvent.click(screen.getByRole('button', { name: es.copy })),
    );
    expect(writeText).toHaveBeenCalledWith(
      buildTimelinePrompt(
        byId('rent-increase'),
        'es',
        inCity(byId('eviction-notice'), 'SF').escalationResources,
      ),
    );
    expect(screen.getByText(es.copied)).toBeInTheDocument();
  });

  it('opens and selects the text when the browser refuses to copy', async () => {
    clipboard(() => Promise.reject(new Error('denied')));
    show('#/issues/rent-increase');
    await act(async () =>
      fireEvent.click(screen.getByRole('button', { name: t.copy })),
    );
    expect(screen.getByText(t.copyFailed)).toBeInTheDocument();
    expect(textarea().closest('details')).toHaveAttribute('open');
    expect(textarea().selectionEnd).toBe(textarea().value.length);
  });

  it('is not on urgent or held-back guides, or a guided guide’s own page', () => {
    for (const id of ['eviction-notice', 'mold', 'deposit-not-returned']) {
      const { unmount } = show(`#/issues/${id}`);
      expect(screen.queryByText(t.title)).toBeNull();
      unmount();
    }
  });

  it('is on a guided guide’s plan, with none of the tenant’s answers', () => {
    window.sessionStorage.setItem(
      'tenantrage-case',
      JSON.stringify({
        complaint: '',
        fromLetter: {},
        answers: {
          'deposit-not-returned': {
            tenantName: 'Zelda Quill',
            unitAddress: '9 Quill Lane',
            moveOutDate: '2026-10-15',
            depositAmount: 98765,
          },
        },
      }),
    );
    show('#/issues/deposit-not-returned/plan');
    expect(screen.getByText(t.title)).toBeInTheDocument();
    expect(textarea().value).toBe(
      buildTimelinePrompt(
        byId('deposit-not-returned'),
        'en',
        inCity(byId('eviction-notice'), 'SF').escalationResources,
      ),
    );
    expect(textarea().value).not.toMatch(/Quill|98765|2026-10-15/);
  });
});
