import type { RatePeriod } from './catalog/rentCheck.ts';
import { daysBetween } from './engine/dates.ts';

export interface RentCheckInput {
  /** Dollars a month. */
  rentNow: number;
  rentAfter: number;
  /**
   * The lowest rent in the 12 months before the new rent starts; undefined if
   * the tenant doesn't know. The notice rule and the state cap count from it.
   */
  lowestRent?: number;
  /** 'YYYY-MM-DD' */
  startDate: string;
  /** When the notice was handed over or mailed. */
  noticeDate?: string;
  /** Undefined if the tenant doesn't know. */
  mailed?: boolean;
}

export interface RentCheck {
  increase: number;
  /** On the rent now. */
  percent: number;
  /** On the lowest rent. */
  percent12?: number;
  /** Over 10%, counted from the lowest rent; undefined if we can't tell. */
  overTen?: boolean;
  /** Days of notice Civ. Code § 827 starts from; at least 30 if we can't tell. */
  minimumDays: 30 | 90;
  /** `minimumDays` and the 5 that in-state mail adds, unless it wasn't mailed. */
  mailedMinimumDays?: number;
  /** Negative if the notice came after the new rent starts. */
  noticeDays?: number;
  /** Whether the new rent starts after the state cap's repeal. */
  capEnded: boolean;
}

/** Civ. Code § 1947.12(o). */
const CAP_REPEALED = '2030-01-01';
/** Code Civ. Proc. § 1013(a), for mail inside California. */
const MAIL_DAYS = 5;

const cents = (dollars: number) => Math.round(dollars * 100);
const moreThanTen = (from: number, to: number) => (to - from) * 10 > from;

/** To 0.01%, but never 10% for something over it. */
function percentUp(from: number, to: number): number {
  const percent = Math.round(((to - from) / from) * 10_000) / 100;
  return percent === 10 && moreThanTen(from, to) ? 10.01 : percent;
}

/** Arithmetic only: says nothing about whether an increase is allowed. */
export function checkRentIncrease(input: RentCheckInput): RentCheck {
  const now = cents(input.rentNow);
  const after = cents(input.rentAfter);
  const lowest =
    input.lowestRent === undefined ? undefined : cents(input.lowestRent);
  // Over 10% of today's rent is over 10% of any lower one too.
  const overTen =
    moreThanTen(now, after) ||
    (lowest === undefined ? undefined : moreThanTen(lowest, after));
  const minimumDays = overTen ? 90 : 30;
  return {
    increase: (after - now) / 100,
    percent: percentUp(now, after),
    percent12: lowest === undefined ? undefined : percentUp(lowest, after),
    overTen,
    minimumDays,
    mailedMinimumDays:
      input.mailed === false ? undefined : minimumDays + MAIL_DAYS,
    noticeDays:
      input.noticeDate === undefined
        ? undefined
        : daysBetween(input.noticeDate, input.startDate),
    capEnded: input.startDate >= CAP_REPEALED,
  };
}

/**
 * A city's yearly limit on this rent, if its figure for that date is known;
 * never one year's figure for another's.
 */
export function yearlyLimit(
  table: RatePeriod[],
  { rentNow, rentAfter, startDate }: RentCheckInput,
): { percent: number; amount: number; over: number } | undefined {
  const row = table.find((r) => r.from <= startDate && startDate <= r.to);
  if (!row) return undefined;
  const limit = Math.round((cents(rentNow) * row.percent) / 100);
  return {
    percent: row.percent,
    amount: limit / 100,
    over: Math.max(0, cents(rentAfter) - cents(rentNow) - limit) / 100,
  };
}
