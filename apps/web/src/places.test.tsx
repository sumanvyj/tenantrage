import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LOCALES, tenantIssues, type Locale } from '@tenantrage/shared';
import { App } from './App.tsx';
import { KEY, type Saved } from './features/saved/useSaved.ts';
import { I18nProvider, MESSAGES } from './i18n/I18nProvider.tsx';
import { hrefFor, inLocale } from './lib/routing.ts';
import { go, here } from './testing.ts';

const MOLD = tenantIssues.find((i) => i.id === 'mold')!;
const CA = '/california/mold/';
const SF = '/california/san-francisco/mold/';
const ANSWERS = {
  tenantName: 'Pat',
  unitAddress: '1 Main St',
  problemDescription: 'Mold in the bathroom.',
};
const DBI = 'Report it to the Department of Building Inspection';

const saved = () => JSON.parse(sessionStorage.getItem(KEY)!) as Saved;
const save = (more: Partial<Saved> = {}) =>
  sessionStorage.setItem(
    KEY,
    JSON.stringify({
      complaint: '',
      answers: { mold: ANSWERS },
      fromLetter: {},
      started: {},
      ...more,
    }),
  );
const open = () =>
  render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  );
const click = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));
const answer = () => {
  for (const q of MOLD.questions)
    if (q.id in ANSWERS)
      fireEvent.change(
        screen.getByLabelText((l) => l.startsWith(q.label)),
        {
          target: { value: ANSWERS[q.id as keyof typeof ANSWERS] },
        },
      );
  click('Get my action plan');
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('starting from a statewide guide', () => {
  it('moves someone in San Francisco to its version', async () => {
    open();
    await go(CA);
    expect(screen.queryByText(DBI)).toBeNull();
    click('Make your plan');
    expect(screen.getByText('Is your home in San Francisco?')).toBeVisible();
    // Help comes first, San Francisco's included.
    expect(screen.getByText('LawHelpCA: Find free legal aid')).toBeVisible();
    expect(screen.getByText('SF Rent Board counseling')).toBeVisible();

    click('Yes');
    expect(here()).toBe(`${SF}#questions`);
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
    answer();
    expect(here()).toBe(`${SF}#plan`);
    expect(saved().places).toEqual({ mold: 'SF' });
    expect(screen.getByText('In San Francisco')).toBeVisible();
    expect(screen.getByText(DBI)).toBeVisible();
  });

  it('keeps everyone else on it, with no San Francisco steps', async () => {
    open();
    await go(CA);
    click('Make your plan');
    click('No');
    expect(here()).toBe(`${CA}#questions`);
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
    answer();
    expect(here()).toBe(`${CA}#plan`);
    expect(saved().places).toEqual({ mold: 'CA' });
    expect(screen.queryByText(DBI)).toBeNull();

    // Saved for California, so that is where it opens.
    await go(`${SF}#plan`);
    expect(here()).toBe(`${CA}#plan`);
    click('Edit answers');
    expect(here()).toBe(`${CA}#questions`);
    expect(screen.queryByText('Is your home in San Francisco?')).toBeNull();
  });

  it('asks nothing when the city adds nothing', async () => {
    open();
    await go('/california/deposit-not-returned/#questions');
    expect(screen.queryByText('Is your home in San Francisco?')).toBeNull();
    expect(screen.getByLabelText(/Your full name/)).toBeVisible();
  });
});

describe('answers saved before there were places', () => {
  it('open from the home page, in San Francisco', async () => {
    save({ answers: { mold: ANSWERS, 'mold~2': ANSWERS } });
    open();
    const links = screen
      .getAllByText('Open my plan')
      .map((a) => a.getAttribute('href'));
    expect(links).toEqual([`${SF}#plan`, `${SF}#plan-2`]);
    fireEvent.click(screen.getAllByText('Open my plan')[1]!);
    expect(here()).toBe(`${SF}#plan-2`);
    expect(screen.getByText(DBI)).toBeVisible();

    // Another one gets its own number, wherever it's for.
    await go(CA);
    click('Make your plan');
    expect(here()).toBe(`${CA}#questions-3`);
  });

  it('open for every guide there were questions on', () => {
    const guided = tenantIssues.filter((i) => i.workflow === 'guided');
    const ids = guided.map((i) => i.id);
    save({ answers: Object.fromEntries(ids.map((id) => [id, ANSWERS])) });
    open();
    expect(screen.getAllByText('Open my plan')).toHaveLength(guided.length);
  });

  it('survive a place that is not one', () => {
    save({ places: { mold: 'LA' as never } });
    open();
    expect(screen.getByText('Open my plan')).toHaveAttribute(
      'href',
      `${CA}#plan`,
    );
  });
});

describe('languages', () => {
  const pick = (locale: Locale) =>
    fireEvent.change(
      document.querySelector<HTMLSelectElement>('.language select')!,
      { target: { value: locale } },
    );

  it.each(LOCALES)('keeps the plan open when switching to %s', async (l) => {
    save();
    open();
    await go(`/vi${SF}#plan`);
    vi.mocked(window.scrollTo).mockClear();
    pick(l);
    expect(here()).toBe(`${inLocale(SF, l)}#plan`);
    expect(document.documentElement.lang).toBe(l);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      MESSAGES[l].plan.title,
    );
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('follows the address, back included, and stays in it', async () => {
    localStorage.setItem('tenantrage.locale', 'es');
    open();
    // A link's own language wins over the saved one.
    await go(CA);
    expect(document.documentElement.lang).toBe('en');
    pick('fil');
    expect(localStorage.getItem('tenantrage.locale')).toBe('fil');
    for (const link of document.querySelectorAll('a[href^="/"]'))
      expect(link.getAttribute('href')).toMatch(/^\/fil\//);
    click(MESSAGES.fil.detail.buildButton);
    expect(here()).toBe(`/fil${CA}#questions`);
    click(MESSAGES.fil.intake.yes);
    expect(here()).toBe(`/fil${SF}#questions`);

    await act(async () => {
      window.history.back();
      await new Promise((done) => setTimeout(done, 50));
    });
    expect(here()).toBe(`/fil${CA}`);
    await act(async () => {
      window.history.back();
      await new Promise((done) => setTimeout(done, 50));
    });
    expect(here()).toBe(CA);
    expect(document.documentElement.lang).toBe('en');
  });
});

describe('place pages', () => {
  it('list what applies there, San Francisco’s own first', async () => {
    open();
    await go(hrefFor({ name: 'place', place: 'SF' }));
    const links = () =>
      [...document.querySelectorAll('.issue-card')].map((a) =>
        a.getAttribute('href')!,
      );
    expect(links()).toHaveLength(tenantIssues.length);
    const city = links().map((l) => l.includes('/san-francisco/'));
    expect(city).toEqual(city.toSorted((a, b) => Number(b) - Number(a)));
    expect(links()).toContain(SF);
    expect(links()).toContain('/california/deposit-not-returned/');

    await go(hrefFor({ name: 'place', place: 'CA' }));
    expect(links()).toHaveLength(
      tenantIssues.filter((i) => i.jurisdiction === 'CA').length,
    );
    expect(links().join()).not.toContain('san-francisco');
  });

  it('have no guide for a city that adds nothing to it', async () => {
    open();
    await go('/california/san-francisco/deposit-not-returned/');
    expect(screen.getByText('Page not found')).toBeVisible();
    await go('/california/no-heat/');
    expect(screen.getByText('Page not found')).toBeVisible();
    await go('/california/sf-no-heat/');
    expect(screen.getByText('Page not found')).toBeVisible();
  });
});
