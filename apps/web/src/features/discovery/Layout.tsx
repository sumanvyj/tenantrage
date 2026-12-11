import type { ReactNode } from 'react';
import {
  daysBetween,
  LOCALES,
  type Jurisdiction,
  type Locale,
  type TenantIssue,
} from '@tenantrage/shared';
import { LOCALE_NAMES, useHref, useI18n } from '../../i18n/I18nProvider.tsx';
import {
  disclaimerText,
  freshAsOf,
  LAST_PASSED,
  METHODOLOGY_URL,
  oldestCheckedOn,
  STALE_AFTER_DAYS,
} from '../../lib/disclaimer.ts';
import { todayLocal } from '../../lib/routing.ts';
import './discovery.css';

export interface LayoutProps {
  children: ReactNode;
  /** The place this page is for, if it's for one. */
  place?: Jurisdiction;
}

export function Layout({ children, place = 'CA' }: LayoutProps) {
  const { t, locale, setLocale } = useI18n();
  const href = useHref();
  return (
    <div className="site">
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          // On a plan, the hash says which step this is, so don't change it.
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        {t.layout.skipLink}
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand" href={href({ name: 'home' })}>
            <span className="brand-name" lang="en">
              Tenant Rage
            </span>
            <span className="brand-tag">{t.places.name[place]}</span>
          </a>
          <label className="language">
            <span className="visually-hidden">{t.language.label}</span>
            <span aria-hidden="true" className="language-icon">
              文A
            </span>
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
            >
              {LOCALES.map((l) => (
                <option key={l} value={l} lang={l}>
                  {LOCALE_NAMES[l]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>
      <main id="main" className="site-main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <p>{disclaimerText(t)}</p>
        <p>
          <a href={METHODOLOGY_URL} target="_blank" rel="noreferrer">
            {t.layout.methodologyLink}
          </a>
        </p>
      </footer>
    </div>
  );
}

/** Notice shown above legal content that isn't in the reader's language. */
export function ContentNotice({
  status,
}: {
  status: 'source' | 'translated' | 'unreviewed' | 'english-fallback';
}) {
  const { t } = useI18n();
  if (status === 'english-fallback')
    return <p className="notice">{t.content.englishOnly}</p>;
  if (status === 'unreviewed')
    return <p className="notice notice-warning">{t.content.unreviewed}</p>;
  return null;
}

/**
 * Says how and when an issue's sources were checked. The warning counts from
 * the newer of the oldest AI check and the last passing weekly quote check.
 */
export function CheckedNotice({
  issue,
  today = todayLocal(),
  lastPassed = LAST_PASSED,
}: {
  issue: TenantIssue;
  today?: string;
  lastPassed?: string | null;
}) {
  const { t } = useI18n();
  const checkedOn = oldestCheckedOn(issue.sources);
  if (!checkedOn) return null;
  const asOf = freshAsOf(checkedOn, lastPassed);
  const age = daysBetween(asOf, today) ?? 0;
  if (age > STALE_AFTER_DAYS)
    return <p className="notice notice-warning">{t.content.stale(asOf)}</p>;
  return (
    <p className="notice">
      {asOf === checkedOn
        ? t.content.aiChecked(checkedOn)
        : t.content.aiCheckedAndConfirmed(checkedOn, asOf)}
    </p>
  );
}
