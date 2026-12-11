import { buildTimeline, type TenantIssue } from '@tenantrage/shared';
import { useHref, useI18n } from '../../i18n/I18nProvider.tsx';
import { navigate } from '../../lib/routing.ts';
import { PlaceBadge } from '../discovery/IssueDetailPage.tsx';
import { deadlineText } from '../reader/CaseTimeline.tsx';
import { formatDate } from '../reader/format.ts';
import { calendarLink } from './calendar.ts';
import {
  caseRoute,
  issueIdOf,
  placeOfCase,
  type useSaved,
} from './useSaved.ts';
import './saved.css';

type Store = ReturnType<typeof useSaved>;

function AddCase({ store }: { store: Store }) {
  const t = useI18n().t.saved;
  return (
    <button
      type="button"
      className="button"
      onClick={() => {
        store.nextComplaint();
        navigate({ name: 'home' });
        // After the homepage has opened and scrolled to its top.
        setTimeout(() => document.getElementById('complaint')?.focus(), 100);
      }}
    >
      + {t.addCase}
    </button>
  );
}

/** The way back to every case, on all pages but the homepage. */
export function CaseNav({ store }: { store: Store }) {
  const t = useI18n().t.saved;
  const href = useHref();
  const count = Object.keys(store.saved.answers).length;
  if (count === 0) return null;
  return (
    <nav className="actions case-nav">
      <a className="button" href={href({ name: 'home' })}>
        {t.myCases} ({count})
      </a>
      <AddCase store={store} />
    </nav>
  );
}

/** Every case with its own deadline, first thing on the homepage. */
export function SavedCases({
  issues,
  store,
  today,
}: {
  issues: TenantIssue[];
  store: Store;
  today: string;
}) {
  const { t: messages, locale } = useI18n();
  const t = messages.saved;
  const href = useHref();
  const { answers, started } = store.saved;
  const cases = Object.keys(answers).flatMap((id) => {
    const issue = issues.find((i) => i.id === issueIdOf(id));
    return issue?.workflow === 'guided' ? [{ id, issue }] : [];
  });
  if (cases.length === 0) return null;

  return (
    <section className="saved-cases">
      <h2 className="section-title">
        {t.myCases} ({cases.length})
      </h2>
      {cases.map(({ id, issue }) => {
        const timeline = buildTimeline(issue, answers[id]!, today);
        const deadline = timeline?.events.at(-1);
        return (
          <article key={id} className="saved-case">
            {issue.cities && (
              <PlaceBadge place={placeOfCase(store.saved, id, issue)} />
            )}
            <h3>{issue.title}</h3>
            {started[id] && <p className="saved-words">{started[id]}</p>}
            {timeline && deadline && (
              <p>
                <strong>{deadlineText(messages, timeline)}</strong>{' '}
                {deadline.label}: {formatDate(deadline.date, locale)}.
                {!timeline.confirmed && ` ${t.unconfirmed}`}
              </p>
            )}
            <div className="actions">
              <a
                className="button button-primary"
                href={href(
                  caseRoute(
                    'plan',
                    id,
                    issue,
                    placeOfCase(store.saved, id, issue),
                  ),
                )}
              >
                {t.openPlan}
              </a>
              {timeline && deadline && timeline.daysLate < 0 && (
                <a
                  className="button"
                  href={calendarLink(deadline.date, deadline.label)}
                  download="deadline.ics"
                >
                  {t.addToCalendar}
                </a>
              )}
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  if (window.confirm(t.confirmCase)) store.removeCase(id);
                }}
              >
                {t.deleteCase}
              </button>
            </div>
          </article>
        );
      })}
      <AddCase store={store} />
    </section>
  );
}
