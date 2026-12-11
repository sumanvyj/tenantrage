import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  LOCALES,
  YEARLY_LIMITS,
  type Locale,
  type RentCheckInput,
} from '@tenantrage/shared';
import { App } from '../../App.tsx';
import { I18nProvider, MESSAGES } from '../../i18n/I18nProvider.tsx';
import { inLocale } from '../../lib/routing.ts';
import { go } from '../../testing.ts';
import { asPlainText, rentCheckText } from './rentCheckText.ts';

const CITY = '/california/san-francisco/rent-increase/';
const CITY_PAGES = [
  CITY,
  '/california/san-francisco/rent-cap/',
  '/california/san-francisco/rent-increase-notice/',
];
const STATE_PAGES = [
  '/california/rent-cap/',
  '/california/rent-increase-notice/',
];

const results = () =>
  document.querySelector('.rent-results')?.textContent ?? '';
const field = (id: string) =>
  document.getElementById(`q-${id}`) as HTMLInputElement;

interface Typed {
  rentNow?: string;
  rentAfter?: string;
  wasLower?: 'yes' | 'no' | 'unsure';
  lowestRent?: string;
  startDate?: string;
  noticeDate?: string;
  mailed?: boolean;
  covered?: 'yes' | 'no' | 'unsure';
}
const TYPED: Typed = {
  rentNow: '2000',
  rentAfter: '2100',
  wasLower: 'no',
  startDate: '2027-03-15',
};

function open(path: string, locale: Locale = 'en') {
  window.history.replaceState(null, '', inLocale(path, locale));
  return render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  );
}

function fill(typed: Typed) {
  const { wasLower, mailed, ...rest } = { ...TYPED, ...typed };
  const radio = (id: string, n: number) =>
    fireEvent.click(document.getElementsByName(`q-${id}`)[n]!);
  radio('wasLower', ['yes', 'no', 'unsure'].indexOf(wasLower!));
  if (mailed) radio('mailed', 0);
  for (const [id, value] of Object.entries(rest))
    fireEvent.change(field(id), { target: { value } });
}
const submit = () =>
  fireEvent.submit(document.querySelector('.rent-check form')!);

/** The results for what a tenant types, as text. */
function check(path: string, typed: Typed = {}, locale: Locale = 'en') {
  const { unmount } = open(path, locale);
  fill(typed);
  submit();
  const text = results();
  unmount();
  return text;
}

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('on a statewide guide', () => {
  it.each(LOCALES)('never gives San Francisco’s figures (%s)', (locale) => {
    for (const path of STATE_PAGES)
      for (const startDate of ['2027-02-01', '2027-03-15']) {
        const text = check(path, { startDate }, locale);
        expect(text).toContain(MESSAGES[locale].rentCheck.capTitle);
        expect(text).not.toMatch(/San Francisco|三藩市|Rent Board|415-/);
        for (const { percent } of YEARLY_LIMITS.SF)
          expect(text).not.toContain(`${percent}%`);
      }
  });

  it('doesn’t ask about San Francisco’s limits', () => {
    open(STATE_PAGES[0]!);
    expect(field('covered')).toBeNull();
    expect(screen.getByText('See the San Francisco version')).toBeVisible();
  });
});

describe('on San Francisco’s version', () => {
  it('shows the part that fits the tenant’s home', () => {
    const { capTitle, city } = MESSAGES.en.rentCheck;
    for (const path of CITY_PAGES) {
      const yes = check(path, { covered: 'yes' });
      expect(yes).toContain(city.SF.title);
      expect(yes).not.toContain(capTitle);
      const no = check(path, { covered: 'no' });
      expect(no).not.toContain(city.SF.title);
      expect(no).not.toContain('2.3%');
      expect(no).toContain(capTitle);
      const unsure = check(path, { covered: 'unsure' });
      expect(unsure).toContain(city.SF.ifCovered);
      expect(unsure).toContain(capTitle);
    }
  });

  it('puts the yearly figure beside the increase', () => {
    const text = check(CITY, { covered: 'yes' });
    expect(text).toContain(
      'For rent that starts on Mar 15, 2027, the yearly increase is 2.3%. On rent of $2,000.00, that is $46.00 a month.',
    );
    expect(text).toContain(
      'Your increase is $100.00 a month, $54.00 more than that.',
    );
    expect(check(CITY, { covered: 'yes', rentAfter: '2046' })).not.toContain(
      'more than that',
    );
  });

  it('has no figure for a date it doesn’t know', () => {
    const text = check(CITY, { covered: 'yes', startDate: '2028-03-01' });
    expect(text).toContain(MESSAGES.en.rentCheck.city.SF.noRate);
    expect(text).not.toContain('2.3%');
  });
});

describe('the notice', () => {
  const PATH = STATE_PAGES[0]!;
  const en = MESSAGES.en.rentCheck;

  it('points out fewer days than the minimum, and never says enough', () => {
    const text = check(PATH, { noticeDate: '2027-02-15' });
    expect(text).toContain('the notice came 28 days before');
    expect(text).toContain('28 is fewer than 30.');
    expect(check(PATH, { noticeDate: '2027-02-13' })).not.toContain('is fewer');
  });

  it('counts mail days', () => {
    const typed: Typed = { noticeDate: '2027-02-11', mailed: true };
    expect(check(PATH, typed)).toContain('32 is fewer than 35.');
    expect(check(PATH, { ...typed, mailed: false })).not.toContain('is fewer');
  });

  it('counts earlier increases', () => {
    const typed: Typed = {
      rentNow: '2100',
      rentAfter: '2220',
      noticeDate: '2027-01-15',
    };
    open(PATH);
    fill(typed);
    fireEvent.click(document.getElementsByName('q-wasLower')[0]!);
    fireEvent.change(field('lowestRent'), { target: { value: '2000' } });
    submit();
    expect(results()).toContain(en.change12('$2,000.00', '11%'));
    expect(results()).toContain('59 is fewer than 90.');
    expect(results()).toContain(en.capOverTen);
  });

  it('can’t pick a minimum without the rent history', () => {
    const text = check(PATH, { wasLower: 'unsure', noticeDate: '2027-03-10' });
    expect(text).toContain(en.unknown12);
    expect(text).toContain(en.minimumUnknown);
    // At least 30 days either way.
    expect(text).toContain('5 is fewer than 30.');
    expect(
      check(PATH, {
        wasLower: 'unsure',
        noticeDate: '2027-02-11',
        mailed: true,
      }),
    ).toContain('32 is fewer than 35.');
  });

  it('shows the mailed total, but flags nothing on it, if mail is unknown', () => {
    const text = check(PATH, { noticeDate: '2027-02-11' });
    expect(text).toContain(en.mailedMinimum(35));
    expect(text).not.toContain('is fewer');
  });

  it('asks for a written notice, and about discounts and mail', () => {
    const text = check(PATH, {});
    expect(text).toContain('A call, text or email is not enough.');
    expect(text).toContain('If you had a rent discount');
    expect(text).toContain('10 more from another state');
    expect(text).not.toContain('passthrough');
  });

  it('warns on San Francisco’s version about passthroughs', () => {
    for (const covered of ['yes', 'no', 'unsure'] as const)
      expect(check(CITY, { covered })).toContain(en.city.SF.passthrough);
  });

  it('warns that an earlier increase can change San Francisco’s figure', () => {
    const { recent } = en.city.SF;
    expect(check(CITY, { covered: 'yes' })).not.toContain(recent);
    expect(check(CITY, { covered: 'yes', wasLower: 'unsure' })).toContain(
      recent,
    );
    open(CITY);
    fill({ covered: 'yes', wasLower: 'yes' });
    fireEvent.change(field('lowestRent'), { target: { value: '1900' } });
    submit();
    expect(results()).toContain(recent);
  });

  it('asks about dates the wrong way round', () => {
    const text = check(PATH, { noticeDate: '2027-04-01' });
    expect(text).toContain(en.noticeLate);
    expect(text).not.toContain('is fewer');
  });

  it('drops the state cap once it ends', () => {
    const text = check(PATH, { startDate: '2030-01-01' });
    expect(text).toContain(en.capEnds);
    expect(text).not.toContain(en.capRule);
  });
});

it.each(LOCALES)('gives no verdict (%s)', (locale) => {
  const base = { rentNow: 2000, rentAfter: 2100, startDate: '2027-03-15' };
  const scenarios: RentCheckInput[] = [
    { ...base, lowestRent: 2000, noticeDate: '2027-01-01', mailed: true },
    { ...base, lowestRent: 1900, rentAfter: 2500, noticeDate: '2027-03-01' },
    { ...base, rentAfter: 2040, noticeDate: '2026-12-01' },
    { ...base, startDate: '2030-01-01', noticeDate: '2030-02-01' },
  ];
  for (const input of scenarios)
    for (const covered of ['yes', 'no', 'unsure'] as const) {
      const t = MESSAGES[locale];
      const text = asPlainText(
        t.rentCheck.resultsTitle,
        rentCheckText(t, locale, input, { id: 'SF', covered }),
      );
      expect(text).toContain(MESSAGES[locale].rentCheck.foot);
      expect(text).not.toMatch(/undefined|NaN/);
      expect(text).not.toMatch(
        /legal\b|unlawful|invalid|not valid|long enough|within the limit|do(n't| not) have to pay|válido|suficiente|permitido|違法|合法(?!律)|無效|(?<!不)足夠|labag|may bisa|(?<!hindi )sapat|pinapayagan|bất hợp pháp|hợp lệ|vô hiệu|được phép/i,
      );
    }
});

describe('the form', () => {
  it('points to what’s wrong, and shows nothing until it’s fixed', () => {
    open(CITY);
    submit();
    expect(field('rentNow')).toHaveFocus();
    expect(field('rentNow')).toHaveAccessibleDescription(
      /answer this question/,
    );
    fill({ rentAfter: '2000', startDate: '2024-03-31', covered: 'yes' });
    submit();
    const { higherError, startError, lowestError } = MESSAGES.en.rentCheck;
    expect(screen.getByText(higherError)).toBeVisible();
    expect(screen.getByText(startError)).toBeVisible();
    expect(results()).toBe('');
    fill({ wasLower: 'yes', covered: 'yes' });
    fireEvent.change(field('lowestRent'), { target: { value: '2000' } });
    expect(screen.getByText(lowestError)).toBeVisible();
    fireEvent.change(field('lowestRent'), { target: { value: '1900' } });
    submit();
    expect(screen.getByText('Your numbers')).toHaveFocus();
    // Changing a number takes the old results away.
    fireEvent.change(field('rentAfter'), { target: { value: '2200' } });
    expect(results()).toBe('');
  });

  it('saves nothing, and forgets on leaving', async () => {
    open(CITY);
    const before = [window.location.href, window.history.length];
    fill({ covered: 'yes' });
    submit();
    expect([window.location.href, window.history.length]).toEqual(before);
    expect(
      JSON.stringify([{ ...sessionStorage }, { ...localStorage }]),
    ).not.toMatch(/2000|2100|2027/);
    expect(document.querySelector('.rent-check form')).toHaveAttribute(
      'autocomplete',
      'off',
    );
    await go('/california/');
    await go(CITY);
    expect(field('rentNow')).toHaveValue(null);
  });

  it('copies the numbers', async () => {
    const writeText = vi.fn(async (_: string) => {});
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    open(CITY);
    fill({ covered: 'yes' });
    submit();
    await act(async () =>
      fireEvent.click(
        screen.getByRole('button', { name: 'Copy these numbers' }),
      ),
    );
    const text = writeText.mock.calls[0]![0];
    expect(text).toContain('an increase of 5%');
    expect(text).toContain('https://www.sf.gov/');
    expect(text).toContain(MESSAGES.en.rentCheck.foot);
    expect(screen.getByText('Copied.')).toHaveAttribute('role', 'status');
  });
});
