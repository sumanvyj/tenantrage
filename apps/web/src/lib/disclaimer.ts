import type { LegalSource } from '@ratl/shared';
import type { Messages } from '../i18n/messages/en.ts';
import status from './source-check-status.json' with { type: 'json' };

export const METHODOLOGY_URL =
  'https://github.com/sumanvyj/rage-against-the-landlord/blob/main/docs/methodology.md';

/** Sources older than this many days get an "may be out of date" warning. */
export const STALE_AFTER_DAYS = 90;

/** Oldest checkedOn date across the given sources: every source is at least this fresh. */
export function oldestCheckedOn(sources: LegalSource[]): string | undefined {
  return sources.map((s) => s.checkedOn).sort()[0];
}

/**
 * The last day the weekly source check passed for the whole catalog, or null
 * if it hasn't passed since this file was added. The workflow
 * (.github/workflows/check-sources.yml) writes it and redeploys.
 */
export const LAST_PASSED: string | null = status.lastPassed;

/**
 * The date a guide's freshness counts from: its oldest AI check, or the last
 * weekly pass if that is newer. A pass covers every source in the catalog at
 * the time, and any source added later carries its own newer checkedOn.
 */
export function freshAsOf(
  checkedOn: string,
  lastPassed: string | null = LAST_PASSED,
): string {
  return lastPassed && lastPassed > checkedOn ? lastPassed : checkedOn;
}

export function disclaimerText(t: Messages, checkedOn?: string): string {
  return checkedOn
    ? `${t.layout.disclaimer} ${t.layout.disclaimerChecked(checkedOn)}`
    : t.layout.disclaimer;
}
