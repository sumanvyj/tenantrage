import { useEffect, useMemo, useRef, useState } from 'react';
import {
  buildTimeline,
  generateActionPlan,
  tenantIssues,
  type Answers,
  type TenantIssue,
} from '@ratl/shared';
import { ErrorBoundary } from './ErrorBoundary.tsx';
import { DiscoveryPage } from './features/discovery/DiscoveryPage.tsx';
import { IssueDetailPage } from './features/discovery/IssueDetailPage.tsx';
import { Layout } from './features/discovery/Layout.tsx';
import { CaseTimeline } from './features/reader/CaseTimeline.tsx';
import { ComplaintBox } from './features/reader/ComplaintBox.tsx';
import { ActionPlanPage } from './features/resolution/ActionPlanPage.tsx';
import { IntakePage } from './features/resolution/IntakePage.tsx';
import { useI18n } from './i18n/I18nProvider.tsx';
import type { Messages } from './i18n/messages/en.ts';
import { localizeExplanation, localizeIssue } from './i18n/localizeIssue.ts';
import {
  hrefFor,
  navigate,
  todayLocal,
  useRoute,
  type Route,
} from './lib/routing.ts';

const ISSUES: TenantIssue[] = tenantIssues;

export interface AppProps {
  issues?: TenantIssue[];
}

export function App(props: AppProps) {
  return (
    <ErrorBoundary>
      <AppRoutes {...props} />
    </ErrorBoundary>
  );
}

function AppRoutes({ issues = ISSUES }: AppProps) {
  const route = useRoute();
  const { t, locale } = useI18n();
  const localized = useMemo(
    () => new Map(issues.map((i) => [i.id, localizeIssue(i, locale)])),
    [issues, locale],
  );
  // Answers live only in memory, keyed by issue id. Never persisted.
  const [answersByIssue, setAnswersByIssue] = useState<Record<string, Answers>>(
    {},
  );

  const [fromLetter, setFromLetter] = useState<Record<string, string[]>>({});
  // What the tenant typed or read from a photo on the home page, and answers
  // found in it that they haven't confirmed yet. Memory only, never in the URL.
  const [complaint, setComplaint] = useState('');
  const [unconfirmed, setUnconfirmed] = useState<Record<string, Answers>>({});

  const issue =
    'id' in route ? issues.find((i) => i.id === route.id) : undefined;
  const answers = issue ? answersByIssue[issue.id] : undefined;

  const redirect = redirectFor(route, issue, answers);
  const redirectHref = redirect && hrefFor(redirect);
  useEffect(() => {
    if (redirect) navigate(redirect, { replace: true });
    // Re-run only when the target changes, not on every new route object.
  }, [redirectHref]);

  const view = issue ? localized.get(issue.id) : undefined;

  const title = redirect ? undefined : titleFor(t, route, view?.issue.title);
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  // Screen readers get no signal from a hash change, so once each new page
  // (after any redirect) has rendered, move focus to its heading.
  const routeKey = 'id' in route ? `${route.name}/${route.id}` : route.name;
  // undefined before the first page; null while a redirect replaces the page.
  const shownRoute = useRef<string | null | undefined>(undefined);
  useEffect(() => {
    if (redirect) {
      shownRoute.current = null;
      return;
    }
    const previous = shownRoute.current;
    shownRoute.current = routeKey;
    // Not on first load: the browser already starts at the top of the page.
    if (previous === undefined || previous === routeKey) return;
    focusPage();
  }, [routeKey, redirectHref]);

  // The letter to send is always rendered from the English issue; everything
  // else (and the letter's translated copy) from the localized one.
  const plan = useMemo(() => {
    if (route.name !== 'plan' || !issue || !view || !answers) return;
    const today = todayLocal();
    const english = generateActionPlan(issue, answers, today);
    const shown = generateActionPlan(view.issue, answers, today);
    const translatedLetter =
      view.status !== 'source' && view.translation?.letterTemplate
        ? shown.letter
        : undefined;
    return {
      plan: {
        ...shown,
        explanation: shown.explanation.map((line) =>
          localizeExplanation(line, view.issue, answers, t),
        ),
        letter: english.letter,
      },
      translatedLetter,
    };
  }, [route.name, issue, view, answers, t]);

  let page;
  if (redirect) {
    page = null;
  } else if (route.name === 'home') {
    page = (
      <DiscoveryPage
        issues={issues.map((i) => localized.get(i.id)?.issue ?? i)}
        onSelectIssue={(id) => navigate({ name: 'issue', id })}
        start={
          <ComplaintBox
            issues={issues}
            text={complaint}
            onTextChange={setComplaint}
            titleOf={(i) => localized.get(i.id)?.issue.title ?? i.title}
            onChoose={({ id, workflow }, found) => {
              if (workflow !== 'guided') return navigate({ name: 'issue', id });
              // Found answers are only guesses: the tenant confirms them on the
              // intake page before any plan or deadline is shown.
              setUnconfirmed((prev) => ({ ...prev, [id]: found }));
              setFromLetter((prev) => ({ ...prev, [id]: Object.keys(found) }));
              navigate({ name: 'intake', id });
            }}
          />
        }
      />
    );
  } else if (!issue || !view) {
    page = <NotFound />;
  } else if (route.name === 'issue') {
    page = (
      <IssueDetailPage
        issue={view.issue}
        contentStatus={view.status}
        related={(issue.relatedIssueIds ?? []).flatMap((id) => {
          const related = localized.get(id)?.issue;
          return related ? [related] : [];
        })}
        onBack={() => navigate({ name: 'home' })}
        onStart={() => navigate({ name: 'intake', id: issue.id })}
      />
    );
  } else if (route.name === 'intake') {
    page = (
      <IntakePage
        key={issue.id}
        issue={view.issue}
        contentStatus={view.status}
        initialAnswers={{ ...answers, ...unconfirmed[issue.id] }}
        initialFromLetter={fromLetter[issue.id]}
        englishQuestions={issue.questions}
        onBack={() => navigate({ name: 'issue', id: issue.id })}
        onSubmit={(next) => {
          setAnswersByIssue((prev) => ({ ...prev, [issue.id]: next }));
          setUnconfirmed(({ [issue.id]: _, ...rest }) => rest);
          navigate({ name: 'plan', id: issue.id });
        }}
      />
    );
  } else if (plan && answers) {
    const timeline = buildTimeline(view.issue, answers, todayLocal());
    page = (
      <ActionPlanPage
        key={issue.id}
        timeline={
          timeline && <CaseTimeline timeline={timeline} today={todayLocal()} />
        }
        issue={view.issue}
        plan={plan.plan}
        letterTranslation={plan.translatedLetter}
        contentStatus={view.status}
        onBack={() => navigate({ name: 'intake', id: issue.id })}
        onRestart={() => {
          setAnswersByIssue((prev) => {
            const next = { ...prev };
            delete next[issue.id];
            return next;
          });
          setFromLetter((prev) => ({ ...prev, [issue.id]: [] }));
          navigate({ name: 'home' });
        }}
      />
    );
  } else {
    page = null;
  }

  return <Layout>{page}</Layout>;
}

/**
 * Intake and plan routes exist only for guided issues, and a plan needs
 * answers (they're lost on refresh), so send the user back a step.
 */
function redirectFor(
  route: Route,
  issue: TenantIssue | undefined,
  answers: Answers | undefined,
): Route | undefined {
  if (!issue || (route.name !== 'intake' && route.name !== 'plan')) return;
  if (issue.workflow !== 'guided') return { name: 'issue', id: issue.id };
  if (route.name === 'plan' && !answers)
    return { name: 'intake', id: issue.id };
  return;
}

/** The browser tab title for each page, so it's announced and findable. */
function titleFor(
  t: Messages,
  route: Route,
  issueTitle: string | undefined,
): string {
  if (route.name === 'home') return t.meta.documentTitle;
  if (issueTitle === undefined) return t.meta.pageTitle(t.notFound.title);
  if (route.name === 'intake')
    return t.meta.pageTitle(t.meta.intakeTitle(issueTitle));
  if (route.name === 'plan')
    return t.meta.pageTitle(t.meta.planTitle(issueTitle));
  return t.meta.pageTitle(issueTitle);
}

/** Focuses the page's main heading, or the main landmark if it has none. */
function focusPage() {
  const main = document.getElementById('main');
  const heading = main?.querySelector('h1');
  if (heading && !heading.hasAttribute('tabindex'))
    heading.setAttribute('tabindex', '-1');
  (heading ?? main)?.focus({ preventScroll: true });
}

function NotFound() {
  const { t } = useI18n();
  return (
    <div>
      <h1 className="page-title" tabIndex={-1}>
        {t.notFound.title}
      </h1>
      <p>{t.notFound.text}</p>
      <a className="button" href="#/">
        {t.notFound.link}
      </a>
    </div>
  );
}
