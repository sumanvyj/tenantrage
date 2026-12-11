import {
  checkRentIncrease,
  rentCheckSources,
  yearlyLimit,
  YEARLY_LIMITS,
  type City,
  type RentCheckInput,
} from '@tenantrage/shared';
import type { Messages } from '../../i18n/messages/en.ts';
import { formatDate } from '../reader/format.ts';

export interface RentBlock {
  title?: string;
  lines: string[];
  /** An official page, named in English. */
  link?: { title: string; url: string };
}

/** Amounts look as they do on the notice, in every language. */
const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const percent = (n: number) => `${n.toLocaleString('en-US')}%`;

const page = (place: 'CA' | City, id: string) =>
  rentCheckSources[place].find((s) => s.id === id)!;

/**
 * The arithmetic in words. It never says an increase or a notice is, or
 * isn't, allowed. `city` is the place the page is for, if it's a city:
 * without one, no city's figures are given, because the reader could live
 * anywhere.
 */
export function rentCheckText(
  t: Messages,
  locale: string,
  input: RentCheckInput,
  city?: { id: City; covered: 'yes' | 'no' | 'unsure' },
): RentBlock[] {
  const m = t.rentCheck;
  const check = checkRentIncrease(input);
  const { noticeDays, minimumDays, mailedMinimumDays } = check;

  const summary = [
    m.change(
      money(input.rentNow),
      money(input.rentAfter),
      money(check.increase),
      percent(check.percent),
    ),
  ];
  if (input.lowestRent === undefined || check.percent12 === undefined)
    summary.push(m.unknown12);
  else if (input.lowestRent < input.rentNow)
    summary.push(m.change12(money(input.lowestRent), percent(check.percent12)));

  const notice: string[] = [];
  if (noticeDays !== undefined && noticeDays < 0) notice.push(m.noticeLate);
  else if (noticeDays !== undefined) notice.push(m.noticeDays(noticeDays));
  notice.push(
    m.noticeRule,
    check.overTen === undefined ? m.minimumUnknown : m.minimum[minimumDays],
  );
  // Fewer is worth asking about. Enough is never said: other things count too.
  const short = [
    minimumDays,
    input.mailed ? mailedMinimumDays : undefined,
  ].find((d) => d !== undefined && noticeDays !== undefined && noticeDays < d);
  const mail =
    mailedMinimumDays &&
    `${m.noticeMailed} ${m.mailedMinimum(mailedMinimumDays)}`;
  if (mail && input.mailed) notice.push(mail);
  if (short !== undefined && noticeDays !== undefined && noticeDays >= 0)
    notice.push(m.fewer(noticeDays, short));
  if (mail && !input.mailed) notice.push(mail);
  if (city) notice.push(m.city[city.id].passthrough);
  notice.push(m.noticeOther);

  const blocks: RentBlock[] = [
    { lines: summary },
    { title: m.noticeTitle, lines: notice },
  ];

  if (city && city.covered !== 'no') {
    const c = m.city[city.id];
    const limit = yearlyLimit(YEARLY_LIMITS[city.id], input);
    const lines = city.covered === 'unsure' ? [c.ifCovered] : [];
    if (limit) {
      lines.push(
        c.rate(
          formatDate(input.startDate, locale),
          percent(limit.percent),
          money(input.rentNow),
          money(limit.amount),
        ),
      );
      if (input.lowestRent === undefined || input.lowestRent < input.rentNow)
        lines.push(c.recent);
      if (limit.over > 0)
        lines.push(c.over(money(check.increase), money(limit.over)));
    }
    lines.push(c.above, c.once);
    if (!limit) lines.push(c.noRate);
    blocks.push({
      title: c.title,
      lines,
      link: page(city.id, 'sf-allowed-increase'),
    });
  }

  if (city?.covered !== 'yes') {
    const lines = check.capEnded ? [m.capEnds] : [m.capRule];
    if (!check.capEnded) {
      if (check.percent12 !== undefined)
        lines.push(m.capYours(percent(check.percent12)));
      if (check.overTen) lines.push(m.capOverTen);
    }
    lines.push(m.capLocal);
    if (!check.capEnded) lines.push(m.capLink);
    blocks.push({
      title: m.capTitle,
      lines,
      link: check.capEnded ? undefined : page('CA', 'oag-rentcaps'),
    });
  }

  return [...blocks, { lines: [m.foot] }];
}

export const asPlainText = (title: string, blocks: RentBlock[]): string =>
  [
    title,
    ...blocks.map((b) =>
      [
        ...(b.title ? [b.title] : []),
        ...b.lines,
        ...(b.link ? [b.link.url] : []),
      ].join('\n'),
    ),
  ].join('\n\n');
