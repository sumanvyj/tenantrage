import type { LegalSource } from '@ratl/shared';
import type { Messages } from '../i18n/messages/en.ts';

export const METHODOLOGY_URL =
  'https://github.com/sumanvyj/rage-against-the-landlord/blob/main/docs/methodology.md';

/** Most recent checkedOn date across the given sources, if any. */
export function latestCheckedOn(sources: LegalSource[]): string | undefined {
  return sources
    .map((s) => s.checkedOn)
    .sort()
    .at(-1);
}

/** Sources older than this many days get an "may be out of date" warning. */
export const STALE_AFTER_DAYS = 90;

/** Oldest checkedOn date across the given sources: every source is at least this fresh. */
export function oldestCheckedOn(sources: LegalSource[]): string | undefined {
  return sources.map((s) => s.checkedOn).sort()[0];
}

export function disclaimerText(t: Messages, checkedOn?: string): string {
  return checkedOn
    ? `${t.layout.disclaimer} ${t.layout.disclaimerChecked(checkedOn)}`
    : t.layout.disclaimer;
}
