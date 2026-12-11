import { useEffect, useState } from 'react';
import {
  placeFor,
  type Jurisdiction,
  type TenantIssue,
} from '@tenantrage/shared';
import { useHref, useI18n } from '../../i18n/I18nProvider.tsx';
import { guideRoute } from '../../lib/routing.ts';
import { findAnswers, type Found } from './findAnswers.ts';
import { PhotoButton } from './PhotoReader.tsx';
import { sortComplaint } from './sortComplaint.ts';

export interface ComplaintBoxProps {
  issues: TenantIssue[];
  /** The place this page is for, if it's for one. */
  place?: Jurisdiction;
  /** Kept by the app, so it survives opening a guide. */
  text: string;
  setText: (change: (prev: string) => string) => void;
  onChoose: (issue: TenantIssue, found: Found[]) => void;
  /** Title to show for an issue in the reader's language. */
  titleOf?: (issue: TenantIssue) => string;
}

/** The help that can't wait, linked whether or not anything matched. */
const URGENT = [
  { id: 'eviction-notice', label: 'gotPapers' },
  { id: 'lockout-or-threats', label: 'lockedOut' },
] as const;

/** Say it all in one go; it's sorted by problem as you type. */
export function ComplaintBox({
  issues,
  place,
  text,
  setText,
  onChoose,
  titleOf = (issue) => issue.title,
}: ComplaintBoxProps) {
  const { t, locale } = useI18n();
  const href = useHref();
  const sorted = sortComplaint(text, issues);
  const unsorted = text.trim().length > 20 && sorted.length === 0;

  // A short summary for screen readers, once typing pauses, instead of
  // announcing the whole list on every keystroke.
  const summary = unsorted
    ? t.reader.unsorted
    : sorted.length > 0
      ? t.reader.matched(sorted.map((s) => t.categories[s.category]))
      : '';
  const [status, setStatus] = useState(summary);
  useEffect(() => {
    const timer = setTimeout(() => setStatus(summary), 1000);
    return () => clearTimeout(timer);
  }, [summary]);

  return (
    <section className="complaint">
      <label className="search-label" htmlFor="complaint">
        {t.discovery.searchLabel}
      </label>
      <textarea
        id="complaint"
        rows={5}
        value={text}
        placeholder={t.reader.complaintPlaceholder}
        onChange={(e) => setText(() => e.target.value)}
      />
      <PhotoButton
        label={t.reader.addLetterPhoto}
        onText={(letter) => {
          if (!/[a-z]{3,} [a-z]{2,} [a-z]{2,}/i.test(letter))
            return `${t.reader.unreadablePhoto} ${t.reader.copyTip}`;
          setText((prev) => [prev.trim(), letter.trim()].join('\n\n').trim());
          return undefined;
        }}
      />
      {/* Always here, whatever was typed or read: finding this help must never
          depend on our matching. */}
      <ul className="complaint-urgent">
        {URGENT.flatMap(({ id, label }) => {
          const issue = issues.find((i) => i.id === id);
          if (!issue) return [];
          return (
            <li key={id}>
              <a href={href(guideRoute(issue, placeFor(issue, place ?? 'CA')))}>
                {t.reader[label]}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="help">{t.reader.privacy}</p>
      {locale !== 'en' && (
        <p className="help">
          {t.reader.ownLanguage} {t.reader.englishOnly}
        </p>
      )}
      <p role="status" className="visually-hidden">
        {status}
      </p>
      <div>
        {unsorted && <p>{t.reader.unsorted}</p>}
        {sorted.map(({ category, said, issues: matches }) => (
          <section key={category} className="reader">
            <h2>{t.categories[category]}</h2>
            {said.map((s) => (
              <blockquote key={s}>{s}</blockquote>
            ))}
            <div className="reader-choices">
              {matches.map((issue) => (
                <button
                  key={issue.id}
                  type="button"
                  className="button button-primary"
                  onClick={() =>
                    onChoose(issue, findAnswers(text, issue.questions))
                  }
                >
                  {titleOf(issue)} →
                </button>
              ))}
            </div>
            {matches.length === 0 && (
              <p>
                {t.reader.noGuide}{' '}
                <a
                  href="https://www.lawhelpca.org/"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.reader.legalAidLink}
                </a>
                {place !== 'CA' && (
                  <>
                    {' · '}
                    {t.places.inCity.SF}:{' '}
                    <a
                      href="https://www.sf.gov/speak-rent-board-counselor"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t.reader.counselorLink}
                    </a>
                  </>
                )}
              </p>
            )}
          </section>
        ))}
      </div>
    </section>
  );
}
