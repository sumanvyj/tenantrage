import { useEffect, useMemo, useRef, useState } from 'react';
import {
  buildTimeline,
  generateActionPlan,
  inCity,
  tenantIssues,
  type Answers,
  type TenantIssue,
} from '@tenantrage/shared';
import { ErrorBoundary } from './ErrorBoundary.tsx';
import { DiscoveryPage } from './features/discovery/DiscoveryPage.tsx';
import { IssueDetailPage } from './features/discovery/IssueDetailPage.tsx';
import { contentLang } from './features/discovery/IssueDetailPage.tsx';
import { Feedback } from './features/feedback/Feedback.tsx';
import { ContentNotice, Layout } from './features/discovery/Layout.tsx';
import { CaseTimeline } from './features/reader/CaseTimeline.tsx';
import { ComplaintBox } from './features/reader/ComplaintBox.tsx';
import type { Found } from './features/reader/findAnswers.ts';
import {
  MissingQuestions,
  oneTapQuestions,
} from './features/reader/MissingQuestions.tsx';
import { AiPrompts } from './features/prompts/AiPrompts.tsx';
import { hasPrompt } from './features/prompts/buildPrompt.ts';
import { ActionPlanPage } from './features/resolution/ActionPlanPage.tsx';
import { IntakePage } from './features/resolution/IntakePage.tsx';
import { SavedBar } from './features/saved/SavedBar.tsx';
import { SavePrompt } from './features/saved/SavePrompt.tsx';
import { CaseNav, SavedCases } from './features/saved/SavedCases.tsx';
import {
  issueIdOf,
  newCaseId,
  sameCase,
  useSaved,
  type Saved,
} from './features/saved/useSaved.ts';
import { useI18n } from './i18n/I18nProvider.tsx';
import {
  localizeExplanation,
  localizeIssue,
  type LocalizedIssue,
} from './i18n/localizeIssue.ts';
import { applyHead, headFor } from './lib/head.ts';
import {
  hrefFor,
  navigate,
  todayLocal,
  useRoute,
  type Route,
} from './lib/routing.ts';

const ISSUES: TenantIssue[] = tenantIssues;

/** A case being started from the complaint box. Not a case yet: see onChoose. */
interface Draft {
  caseId: string;
  found: Found[];
  complaint: string;
}

export interface AppProps {
  issues?: TenantIssue[];
  /** The page to render when there is no browser (build-time pages). */
  url?: string;
}

export function App(props: AppProps) {
  return (
    <>
      <ErrorBoundary>
        <AppRoutes {...props} />
      </ErrorBoundary>
      {/* Outside the boundary, so it is still there when a page crashes. */}
      <Feedback />
    </>
  );
}

function AppRoutes({ issues = ISSUES, url }: AppProps) {
  const route = useRoute(url);
  // Kept on the tenant's device only. See useSaved.
  const store = useSaved();
  const { answers: answersByIssue, fromLetter, complaint } = store.saved;
  type Change<T> = (prev: T) => T;
  const setAnswersByIssue = (change: Change<Saved['answers']>) =>
    store.setPart('answers', change);
  const setFromLetter = (change: Change<Saved['fromLetter']>) =>
    store.setPart('fromLetter', change);
  const [draft, setDraft] = useState<Draft>();
  const { t, locale } = useI18n();
  const localized = useMemo(
    () =>
      new Map(
        issues.map((i) => {
          const view = localizeIssue(i, locale);
          return [i.id, { ...view, issue: inCity(view.issue, 'SF') }];
        }),
      ),
    [issues, locale],
  );

  // On the question and plan pages, the route's id is a case id. A guide's
  // own page needs its exact id, so /issues/foo~2/ is not a copy of foo.
  const caseId = 'id' in route ? route.id : '';
  const issueId = route.name === 'issue' ? caseId : issueIdOf(caseId);
  const issue = issues.find((i) => i.id === issueId);
  const answers = issue ? answersByIssue[caseId] : undefined;

  const redirect = redirectFor(route, issue, answers);
  const redirectHref = redirect && hrefFor(redirect);
  useEffect(() => {
    if (redirect) navigate(redirect, { replace: true });
    // Re-run only when the target changes, not on every new route object.
  }, [redirectHref]);

  // With only its homepage text translated, a guide stays in English.
  const local = issue && localized.get(issue.id);
  const view: LocalizedIssue | undefined =
    issue && local?.translation && !local.translation.summary
      ? { issue: inCity(issue, 'SF'), status: 'english-fallback' }
      : local;

  // Each page's title, description, canonical URL and whether it may be
  // indexed. Guide pages are also written with these at build time.
  const head = redirect ? undefined : headFor(t, route, view?.issue);
  useEffect(() => {
    if (head) applyHead(head);
  }, [head?.title, head?.description, head?.url, head?.noindex]);

  // Screen readers get no signal from a hash change, so once each new page
  // (after any redirect) has rendered, move focus to its heading.
  const routeKey = 'id' in route ? `${route.name}/${route.id}` : route.name;
  // Once the tenant leaves the questions, its case id may go to another case.
  // An urgent guide's own page comes before its questions.
  useEffect(() => {
    if (
      draft &&
      routeKey !== `intake/${draft.caseId}` &&
      routeKey !== `issue/${issueIdOf(draft.caseId)}`
    )
      setDraft(undefined);
  }, [draft, routeKey]);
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

  // Built from the English guide only: no answers go in.
  const emergency = issues.find((i) => i.id === 'eviction-notice');
  const aiPrompts = issue && emergency && hasPrompt(issue) && (
    <AiPrompts
      key={`${issue.id} ${locale}`}
      issue={inCity(issue, 'SF')}
      emergencyHelp={inCity(emergency, 'SF').escalationResources}
    />
  );

  let page;
  if (redirect) {
    page = null;
  } else if (route.name === 'home') {
    page = (
      <DiscoveryPage
        issues={issues.map((i) => localized.get(i.id)?.issue ?? i)}
        start={
          <>
            {[...localized.values()].some((l) => l.status === 'unreviewed') && (
              <ContentNotice status="unreviewed" />
            )}
            <SavedCases
              issues={issues.map((i) => localized.get(i.id)?.issue ?? i)}
              store={store}
              today={todayLocal()}
            />
            {store.isEmpty && <SavedBar store={store} />}
            <ComplaintBox
              issues={issues}
              text={complaint}
              setText={(change) => store.setPart('complaint', change)}
              titleOf={(i) => localized.get(i.id)?.issue.title ?? i.title}
              onChoose={({ id, workflow, urgent }, found) => {
                if (workflow !== 'guided')
                  return navigate({ name: 'issue', id });
                const existing = sameCase(id, store.saved);
                if (existing) return navigate({ name: 'plan', id: existing });
                // Found answers are only guesses, so they aren't saved: the
                // tenant confirms each one on the questions page first.
                const next = newCaseId(id, store.saved);
                setDraft({ caseId: next, found, complaint });
                // Nobody skips the help on an urgent guide.
                navigate(
                  urgent ? { name: 'issue', id } : { name: 'intake', id: next },
                );
              }}
            />
            {!store.isEmpty && <SavedBar store={store} />}
          </>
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
        aiPrompts={aiPrompts}
        onStart={() =>
          navigate({ name: 'intake', id: newCaseId(issue.id, store.saved) })
        }
      />
    );
  } else if (route.name === 'intake') {
    const started = draft?.caseId === caseId ? draft : undefined;
    const saveAnswers = (next: Answers) => {
      setAnswersByIssue((prev) => ({ ...prev, [caseId]: next }));
      if (!answers && started)
        store.setPart('started', (prev) => ({
          ...prev,
          [caseId]: started.complaint,
        }));
    };
    page = (
      <IntakePage
        key={caseId}
        issue={view.issue}
        contentStatus={view.status}
        initialAnswers={answers ?? {}}
        initialFromLetter={fromLetter[caseId]}
        initialCandidates={started?.found}
        englishQuestions={issue.questions}
        onBack={() => navigate({ name: 'issue', id: issue.id })}
        onChange={(next, letter) => {
          // Until something is answered there is no case to keep.
          if (!answers && Object.keys(next).length === 0) return;
          saveAnswers(next);
          setFromLetter((prev) => ({ ...prev, [caseId]: letter }));
        }}
        onSubmit={(next) => {
          saveAnswers(next);
          navigate({ name: 'plan', id: caseId });
        }}
      />
    );
  } else if (plan && answers) {
    const timeline = buildTimeline(view.issue, answers, todayLocal());
    const missing =
      plan.plan.applicability === 'needs-more-information'
        ? oneTapQuestions(view.issue.questions, answers)
        : [];
    // The letter states facts the tenant hasn't confirmed until these are answered.
    const ready = missing.length === 0;
    page = (
      <ActionPlanPage
        key={caseId}
        timeline={
          <>
            {timeline && (
              <CaseTimeline timeline={timeline} today={todayLocal()} />
            )}
            <MissingQuestions
              questions={missing}
              lang={contentLang(view.status)}
              onAnswer={(id, value) =>
                setAnswersByIssue((prev) => ({
                  ...prev,
                  [caseId]: { ...prev[caseId], [id]: value },
                }))
              }
            />
          </>
        }
        aiPrompts={aiPrompts}
        issue={view.issue}
        plan={ready ? plan.plan : { ...plan.plan, letter: undefined }}
        letterTranslation={plan.translatedLetter}
        contentStatus={view.status}
        onBack={() => navigate({ name: 'intake', id: caseId })}
        onRestart={() => {
          if (!window.confirm(t.saved.confirmCase)) return;
          store.removeCase(caseId);
          // Replace: the plan must not redirect to its questions first.
          navigate({ name: 'home' }, { replace: true });
        }}
      />
    );
  } else {
    page = null;
  }

  return (
    <Layout>
      {route.name !== 'home' && <CaseNav store={store} />}
      {page}
      {plan && !redirect && <SavePrompt store={store} />}
      {route.name !== 'home' && <SavedBar store={store} />}
    </Layout>
  );
}

/**
 * Intake and plan routes exist only for guided issues, and a plan needs its
 * required answers, so send the user back a step.
 */
function redirectFor(
  route: Route,
  issue: TenantIssue | undefined,
  answers: Answers | undefined,
): Route | undefined {
  if (!issue || (route.name !== 'intake' && route.name !== 'plan')) return;
  if (issue.workflow !== 'guided') return { name: 'issue', id: issue.id };
  const complete =
    answers &&
    issue.questions.every((q) => !q.required || answers[q.id] !== undefined);
  if (route.name === 'plan' && !complete)
    return { name: 'intake', id: route.id };
  return;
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
      <a className="button" href={hrefFor({ name: 'home' })}>
        {t.notFound.link}
      </a>
    </div>
  );
}
