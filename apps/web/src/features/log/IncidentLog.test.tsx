import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LOCALES, tenantIssues } from '@tenantrage/shared';
import { App } from '../../App.tsx';
import { I18nProvider, MESSAGES } from '../../i18n/I18nProvider.tsx';
import { inLocale } from '../../lib/routing.ts';
import { at } from '../../testing.ts';
import { blankLog, LOG_GUIDES } from './IncidentLog.tsx';

const t = MESSAGES.en.log;
const byId = (id: string) => tenantIssues.find((i) => i.id === id)!;

function show(id: string, locale: (typeof LOCALES)[number] = 'en') {
  window.history.replaceState(null, '', inLocale(at(byId(id)), locale));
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

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('the log to copy', () => {
  it.each(LOG_GUIDES)('is on %s', (id) => {
    show(id);
    expect(screen.getByRole('heading', { name: t.title })).toBeVisible();
  });

  it('doesn’t ask what the tenant did, which could be used against them', () => {
    expect(blankLog(MESSAGES.en)).not.toMatch(/you did/i);
  });

  it('is not on the eviction guide, whose one job is help today', () => {
    show('eviction-notice');
    expect(screen.queryByRole('heading', { name: t.title })).toBeNull();
  });

  it.each(LOCALES)('copies a blank sheet in %s', async (locale) => {
    const m = MESSAGES[locale].log;
    const writeText = vi.fn(async (_: string) => {});
    clipboard(writeText);
    show('retaliation', locale);
    fireEvent.click(screen.getByRole('button', { name: m.copy }));
    expect(await screen.findByText(m.copied)).toBeVisible();

    const sheet = writeText.mock.calls[0]![0];
    expect(sheet).toBe(blankLog(MESSAGES[locale]));
    for (const [i, field] of m.fields.entries())
      expect(sheet).toContain(
        locale === 'en' ? `\n${field}:` : `\n${field} / ${t.fields[i]}:`,
      );
    expect(screen.getByText(m.only)).toBeVisible();
    expect(m.fields).toHaveLength(t.fields.length);
  });

  it('shows the sheet, selected, if the browser won’t copy it', async () => {
    clipboard(async () => {
      throw new Error('denied');
    });
    show('retaliation');
    fireEvent.click(screen.getByRole('button', { name: t.copy }));
    expect(await screen.findByText(t.copyFailed)).toBeVisible();
    const box = screen.getByLabelText<HTMLTextAreaElement>(t.textLabel);
    expect(box).toBeVisible();
    expect(box.selectionEnd - box.selectionStart).toBe(box.value.length);
  });
});
