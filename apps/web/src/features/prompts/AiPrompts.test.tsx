import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  inPlace,
  LOCALES,
  tenantIssues,
  type TenantIssue,
} from '@tenantrage/shared';
import { App } from '../../App.tsx';
import { I18nProvider, MESSAGES } from '../../i18n/I18nProvider.tsx';
import { buildPreparePrompt, buildTimelinePrompt } from './buildPrompt.ts';
import { inLocale, todayLocal } from '../../lib/routing.ts';
import { at } from '../../testing.ts';

const t = MESSAGES.en.prompts;
const byId = (id: string) => tenantIssues.find((i) => i.id === id)!;

function show(
  issue: TenantIssue,
  step: 'issue' | 'plan' = 'issue',
  locale: (typeof LOCALES)[number] = 'en',
) {
  const { pathname, hash } = new URL(at(issue, step), 'https://x.test');
  window.history.replaceState(null, '', inLocale(pathname, locale) + hash);
  return render(
    <I18nProvider>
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

const textarea = (title = t.timelineTitle) =>
  screen.getByLabelText<HTMLTextAreaElement>(`${t.textLabel}: ${title}`);

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('AI prompts', () => {
  it('shows the warning without a tap, in every language', () => {
    for (const locale of LOCALES) {
      const m = MESSAGES[locale].prompts;
      const { unmount } = show(byId('rent-increase'), 'issue', locale);
      for (const warning of m.warnings)
        expect(screen.getByText(warning)).toBeVisible();
      expect(screen.getByRole('link', { name: m.urgentLink })).toHaveAttribute(
        'href',
        inLocale('/california/san-francisco/eviction-notice/', locale),
      );
      unmount();
    }
  });

  it('copies the English prompt', async () => {
    const writeText = vi.fn(async () => {});
    clipboard(writeText);
    show(byId('rent-increase'), 'issue', 'es');
    const es = MESSAGES.es.prompts;
    await act(async () =>
      fireEvent.click(
        screen.getByRole('button', { name: `${es.copy}: ${es.timelineTitle}` }),
      ),
    );
    expect(writeText).toHaveBeenCalledWith(
      buildTimelinePrompt(
        byId('rent-increase'),
        'es',
        inPlace(byId('eviction-notice'), 'SF').escalationResources,
      ),
    );
    expect(screen.getByText(es.copied)).toBeInTheDocument();
  });

  it('copies the meeting prompt for the place the page is for', async () => {
    const writeText = vi.fn(async () => {});
    clipboard(writeText);
    const guide = byId('ca-rent-cap');
    window.history.replaceState(
      null,
      '',
      '/california/san-francisco/rent-cap/',
    );
    render(
      <I18nProvider>
        <App />
      </I18nProvider>,
    );
    await act(async () =>
      fireEvent.click(
        screen.getByRole('button', {
          name: `${t.copy}: ${t.prepareTitle.counselor}`,
        }),
      ),
    );
    expect(writeText).toHaveBeenCalledWith(
      buildPreparePrompt(
        inPlace(guide, 'SF'),
        'en',
        todayLocal(),
        inPlace(byId('eviction-notice'), 'SF').escalationResources,
      ),
    );
    expect(screen.getAllByText(t.copied)).toHaveLength(1);
  });

  it('opens and selects the text when the browser refuses to copy', async () => {
    clipboard(() => Promise.reject(new Error('denied')));
    show(byId('rent-increase'));
    await act(async () =>
      fireEvent.click(
        screen.getByRole('button', { name: `${t.copy}: ${t.timelineTitle}` }),
      ),
    );
    expect(screen.getByText(t.copyFailed)).toBeInTheDocument();
    expect(textarea().closest('details')).toHaveAttribute('open');
    expect(textarea().selectionEnd).toBe(textarea().value.length);
  });

  it('is not on urgent or held-back guides, or a guided guide’s own page', () => {
    for (const id of ['eviction-notice', 'mold', 'deposit-not-returned']) {
      const { unmount } = show(byId(id));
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
    show(byId('deposit-not-returned'), 'plan');
    expect(screen.getByText(t.title)).toBeInTheDocument();
    expect(textarea().value).toBe(
      buildTimelinePrompt(
        byId('deposit-not-returned'),
        'en',
        inPlace(byId('eviction-notice'), 'SF').escalationResources,
      ),
    );
    for (const title of [t.timelineTitle, t.prepareTitle['small-claims']])
      expect(textarea(title).value).not.toMatch(/Quill|98765|2026-10-15/);
  });
});
