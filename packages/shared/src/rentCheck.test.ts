import { describe, expect, it } from 'vitest';
import {
  rentCheckSources,
  tenantIssues,
  YEARLY_LIMITS,
} from './catalog/index.ts';
import { inPlace } from './places.ts';
import {
  checkRentIncrease,
  yearlyLimit,
  type RentCheckInput,
} from './rentCheck.ts';

const input: RentCheckInput = {
  rentNow: 2000,
  rentAfter: 2100,
  lowestRent: 2000,
  startDate: '2027-03-15',
};
const check = (more: Partial<RentCheckInput>) =>
  checkRentIncrease({ ...input, ...more });
const sf = (more: Partial<RentCheckInput>) =>
  yearlyLimit(YEARLY_LIMITS.SF, { ...input, ...more });

describe('checkRentIncrease', () => {
  it('does the arithmetic', () => {
    expect(check({})).toMatchObject({
      increase: 100,
      percent: 5,
      percent12: 5,
      overTen: false,
      minimumDays: 30,
      capEnded: false,
    });
    expect(check({ rentNow: 2000.1, rentAfter: 2000.3 }).increase).toBe(0.2);
  });

  it('counts from the lowest rent in 12 months', () => {
    expect(
      check({ rentNow: 2100, rentAfter: 2220, lowestRent: 2000 }),
    ).toMatchObject({ percent: 5.71, percent12: 11, minimumDays: 90 });
  });

  it('treats exactly 10% as not over it, and a cent more as over', () => {
    expect(check({ rentAfter: 2200 })).toMatchObject({
      percent12: 10,
      minimumDays: 30,
    });
    expect(check({ rentAfter: 2200.01 })).toMatchObject({
      percent12: 10.01,
      minimumDays: 90,
    });
  });

  it('without rent history, says only what is certain', () => {
    const unknown = check({ lowestRent: undefined });
    expect(unknown.percent12).toBeUndefined();
    expect(unknown.minimumDays).toBeUndefined();
    expect(unknown.overTen).toBeUndefined();
    // Over 10% of the rent now is over 10% of anything lower.
    expect(check({ lowestRent: undefined, rentAfter: 2300 })).toMatchObject({
      overTen: true,
      minimumDays: 90,
    });
  });

  it('counts the days of notice', () => {
    const days = (noticeDate: string, startDate: string) =>
      check({ noticeDate, startDate }).noticeDays;
    expect(days('2027-02-13', '2027-03-15')).toBe(30);
    expect(days('2028-02-15', '2028-03-15')).toBe(29);
    expect(days('2027-03-20', '2027-03-15')).toBe(-5);
    expect(check({}).noticeDays).toBeUndefined();
  });

  it('adds 5 days for mail', () => {
    expect(check({ mailed: true }).mailedMinimumDays).toBe(35);
    expect(check({ mailed: true, rentAfter: 2300 }).mailedMinimumDays).toBe(95);
    expect(
      check({ mailed: true, lowestRent: undefined }).mailedMinimumDays,
    ).toBeUndefined();
  });

  it('knows when the state cap ends', () => {
    expect(check({ startDate: '2029-12-31' }).capEnded).toBe(false);
    expect(check({ startDate: '2030-01-01' }).capEnded).toBe(true);
  });
});

describe('yearlyLimit', () => {
  it('uses the figure for the day the rent starts', () => {
    expect(sf({ startDate: '2027-02-28' })?.percent).toBe(1.6);
    expect(sf({ startDate: '2027-03-01' })).toEqual({
      percent: 2.3,
      amount: 46,
      over: 54,
    });
    expect(sf({ startDate: '2028-02-29' })?.percent).toBe(2.3);
  });

  it('has none for a date outside the table', () => {
    expect(sf({ startDate: '2026-02-28' })).toBeUndefined();
    expect(sf({ startDate: '2028-03-01' })).toBeUndefined();
  });

  it('compares to the cent', () => {
    expect(sf({ rentAfter: 2046 })?.over).toBe(0);
    expect(sf({ rentAfter: 2046.01 })?.over).toBe(0.01);
  });
});

describe('the calculator’s sources', () => {
  const month = (iso: string) =>
    new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
      timeZone: 'UTC',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

  it('quote each yearly figure and its dates', () => {
    for (const row of YEARLY_LIMITS.SF) {
      const { quote } = rentCheckSources.SF.find((s) => s.id === row.sourceId)!;
      for (const part of [month(row.from), month(row.to), ` ${row.percent}%`])
        expect(quote).toContain(part);
    }
  });

  it('are on every page with it, and no city’s on a statewide one', () => {
    const guides = tenantIssues.filter((i) => i.tool === 'rent-check');
    expect(guides.map((i) => i.id).sort()).toEqual([
      'ca-rent-cap',
      'rent-increase',
      'rent-increase-notice',
    ]);
    const ids = (sources: { id: string }[]) => sources.map((s) => s.id);
    for (const guide of guides) {
      expect(ids(inPlace(guide, 'SF').sources)).toEqual(
        expect.arrayContaining(
          ids([...rentCheckSources.CA, ...rentCheckSources.SF]),
        ),
      );
      if (guide.jurisdiction !== 'CA') continue;
      expect(ids(guide.sources)).toEqual(
        expect.arrayContaining(ids(rentCheckSources.CA)),
      );
      expect(guide.sources.every((s) => s.jurisdiction === 'CA')).toBe(true);
    }
  });
});
