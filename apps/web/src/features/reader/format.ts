import {
  daysBetween,
  UNSURE,
  type Answer,
  type Question,
} from '@tenantrage/shared';

/**
 * Formats a YYYY-MM-DD date in the reader's language; `locale` is a BCP 47
 * tag like 'es'. Anything that isn't a real calendar date (say 2026-02-29) is
 * shown as entered rather than silently rolled over to another day.
 */
export const formatDate = (iso: string, locale = 'en-US') =>
  daysBetween(iso, iso) === undefined
    ? iso
    : new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, {
        timeZone: 'UTC',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

/** Words for answers that aren't free text, in the reader's language. */
export interface AnswerLabels {
  yes: string;
  no: string;
  unsure: string;
}

export function formatAnswer(
  question: Question,
  value: Answer,
  locale: string,
  labels: AnswerLabels,
): string {
  if (value === UNSURE) return labels.unsure;
  if (typeof value === 'boolean') return value ? labels.yes : labels.no;
  if (question.type === 'date') return formatDate(String(value), locale);
  if (question.type === 'number' && typeof value === 'number')
    return value.toLocaleString(locale, {
      style: 'currency',
      currency: 'USD',
    });
  if (question.type === 'select')
    return (
      question.options?.find((o) => o.value === value)?.label ?? String(value)
    );
  return String(value);
}
