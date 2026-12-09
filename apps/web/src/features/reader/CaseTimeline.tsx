import type { Timeline } from '@tenantrage/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import type { Messages } from '../../i18n/messages/en.ts';
import { formatDate } from './format.ts';
import './reader.css';

/**
 * The deadline in a few words. While answers that could change the result
 * are missing, it's worded as "if this deadline applies", never as settled.
 */
export function deadlineText(
  t: Messages,
  { daysLate, confirmed }: Pick<Timeline, 'daysLate' | 'confirmed'>,
): string {
  if (daysLate > 0)
    return confirmed ? t.timeline.late(daysLate) : t.timeline.passed(daysLate);
  if (daysLate === 0)
    return confirmed ? t.timeline.dueToday : t.timeline.ifDueToday;
  return confirmed ? t.timeline.left(-daysLate) : t.timeline.ifLeft(-daysLate);
}

export function CaseTimeline({
  timeline: { daysLate, confirmed, events },
  today,
}: {
  timeline: Timeline;
  today: string;
}) {
  const { t, locale } = useI18n();
  return (
    <section className="timeline">
      <h2>{deadlineText(t, { daysLate, confirmed })}</h2>
      <ol>
        {[...events, { date: today, label: t.timeline.today }]
          .sort((a, b) => a.date.localeCompare(b.date))
          .map((e) => (
            <li key={e.label}>
              <time dateTime={e.date}>{formatDate(e.date, locale)}</time>{' '}
              {e.label}
            </li>
          ))}
      </ol>
    </section>
  );
}
