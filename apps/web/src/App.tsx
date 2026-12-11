import { useEffect, useMemo, useRef, useState } from 'react';
import {
  buildTimeline,
  generateActionPlan,
  CITIES,
  inPlace,
  isIn,
  placeFor,
  PLACES,
  slugOf,
  tenantIssues,
  type Answers,
  type Jurisdiction,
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
import { PlaceQuestion } from './features/resolution/PlaceQuestion.tsx';
import { RentCheck } from './features/rent/RentCheck.tsx';
import { SavedBar } from './features/saved/SavedBar.tsx';
import { SavePrompt } from './features/saved/SavePrompt.tsx';
import { CaseNav, SavedCases } from './features/saved/SavedCases.tsx';
import {
  caseIdFor,
  caseRoute,
  issueIdOf,
  newCaseId,
  placeOfCase,
  sameCase,
  useSaved,
  type Saved,
} from './features/saved/useSaved.ts';
import { useHref, useI18n } from './i18n/I18nProvider.tsx';
import {
  localizeExplanation,
  localizeIssue,
  titleWithPlace,
  type LocalizedIssue,
} from './i18n/localizeIssue.ts';
import { applyHead, headFor } from './lib/head.ts';
import {
  guideRoute,
  hrefFor,
  navigate,
  todayLocal,
  useRoute,
  type Route,
} from './lib/routing.ts';

const ISSUES: TenantIssue[] = tenantIssues;

/** A plan being started from the complaint box. Not saved yet: see onChoose. */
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
    () => new Map(issues.map((i) => [i.id, localizeIssue(i, locale)])),
    [issues, locale],
  );
  /** A guide in the reader's language, as a place's tenants read it. */
  const shown = (i: TenantIssue, place: Jurisdiction) =>
    inPlace(localized.get(i.id)?.issue ?? i, placeFor(i, place));

  const relatedTo = (i: TenantIssue, place: Jurisdiction) =>
    (i.relatedIssueIds ?? []).flatMap((id) => {
      const related = issues.find((r) => r.id === id);
      return related ? [shown(related, place)] : [];
    });

  const step = 'slug' in route ? route : undefined;
  const place = 'place' in route ? route.place : undefined;
  const issue =
    step && issues.find((i) => slugOf(i) === step.slug && isIn(i, step.place));
  // What the tenant's answers are kept under. See Saved.
  const caseId = issue ? caseIdFor(issue.id, step?.n) : '';
  const answers = issue ? answersByIssue[caseId] : undefined;

  const redirect = redirectFor(route, issue, caseId, store.saved);
  const redirectHref = redirect && hrefFor(redirect);
  useEffect(() => {
    if (redirect) navigate(redirect, { replace: true });
    // Re-run only when the target changes, not on every new route object.
  }, [redirectHref]);

  // With only its homepage text translated, a guide stays in English.
  const local = issue && localized.get(issue.id);
  const view = useMemo((): LocalizedIssue | undefined => {
    if (!issue || !local || !place) return;
    return local.translation && !local.translation.summary
      ? { issue: inPlace(issue, place), status: 'english-fallback' }
      : { ...local, issue: inPlace(local.issue, place) };
  }, [issue, local, place]);

  // On a statewide guide that a city adds to, where the tenant lives comes
  // first: their plan should be their city's.
  const [elsewhere, setElsewhere] = useState<string>();
  const askCity =
    route.name === 'intake' &&
    place === 'CA' &&
    !answers &&
    elsewhere !== caseId
      ? CITIES.find((city) => issue?.cities?.[city])
      : undefined;

  // Each page's title, description, canonical URL and whether it may be
  // indexed. Guide pages are also written with these at build time.
  const head = redirect ? undefined : headFor(t, route, view?.issue, locale);
  useEffect(() => {
    if (head) applyHead(head);
  }, [head?.title, head?.description, head?.url, head?.noindex, locale]);

  // Screen readers get no signal when the app moves, so once each new page
  // (after any redirect) has rendered, move focus to its heading.
  const routeKey = [route.name, hrefFor(route), askCity].join(' ');
  // Once the tenant leaves the questions, its id may go to another plan.
  // An urgent guide's own page comes before its questions.
  useEffect(() => {
    if (
      draft &&
      !(route.name === 'intake' && caseId === draft.caseId) &&
      !(route.name === 'issue' && issue?.id === issueIdOf(draft.caseId))
    )
      setDraft(undefined);
  }, [draft, route.name, caseId, issue]);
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
  const aiPrompts = issue && place && emergency && hasPrompt(issue) && (
    <AiPrompts
      key={`${hrefFor(guideRoute(issue, place))} ${locale}`}
      issue={inPlace(issue, place)}
      emergency={emergency}
      place={place}
    />
  );

  const isList = route.name === 'home' || route.name === 'place';
  let page;
  if (redirect) {
    page = null;
  } else if (isList) {
    const listed = listedIn(issues, place);
    const shownHere = listed.map((i) => shown(i, place ?? 'CA'));
    page = (
      <DiscoveryPage
        key={place ?? ''}
        issues={shownHere}
        place={place}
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
              issues={listed}
              place={place}
              text={complaint}
              setText={(change) => store.setPart('complaint', change)}
              titleOf={(i) => titleWithPlace(shown(i, place ?? 'CA'), t)}
              onChoose={(chosen, found) => {
                const { id, workflow, urgent } = chosen;
                const here = placeFor(chosen, place ?? 'CA');
                if (workflow !== 'guided')
                  return navigate(guideRoute(chosen, here));
                const existing = sameCase(id, store.saved);
                if (existing)
                  return navigate(
                    caseRoute(
                      'plan',
                      existing,
                      chosen,
                      placeOfCase(store.saved, existing, chosen),
                    ),
                  );
                // Found answers are only guesses, so they aren't saved: the
                // tenant confirms each one on the questions page first.
                const next = newCaseId(id, store.saved);
                setDraft({ caseId: next, found, complaint });
                // Nobody skips the help on an urgent guide.
                navigate(
                  urgent
                    ? guideRoute(chosen, here)
                    : caseRoute('intake', next, chosen, here),
                );
              }}
            />
            {!store.isEmpty && <SavedBar store={store} />}
          </>
        }
      />
    );
  } else if (!issue || !view || !place) {
    page = <NotFound />;
  } else if (route.name === 'issue') {
    page = (
      <IssueDetailPage
        issue={view.issue}
        contentStatus={view.status}
        related={relatedTo(issue, place)}
        aiPrompts={aiPrompts}
        tool={
          issue.tool && (
            <RentCheck key={`${place} ${issue.id}`} issue={view.issue} />
          )
        }
        onStart={() =>
          navigate(
            caseRoute('intake', newCaseId(issue.id, store.saved), issue, place),
          )
        }
      />
    );
  } else if (route.name === 'intake' && askCity) {
    page = (
      <PlaceQuestion
        issue={view.issue}
        city={askCity}
        contentStatus={view.status}
        onAnswer={(inCity) => {
          if (inCity)
            navigate(caseRoute('intake', caseId, issue, askCity), {
              replace: true,
            });
          else setElsewhere(caseId);
        }}
      />
    );
  } else if (route.name === 'intake') {
    const started = draft?.caseId === caseId ? draft : undefined;
    const saveAnswers = (next: Answers) => {
      setAnswersByIssue((prev) => ({ ...prev, [caseId]: next }));
      if (!answers)
        store.setPart('places', (prev) => ({ ...prev, [caseId]: place }));
      if (!answers && started)
        store.setPart('started', (prev) => ({
          ...prev,
          [caseId]: started.complaint,
        }));
    };
    page = (
      <IntakePage
        key={`${place} ${caseId}`}
        issue={view.issue}
        contentStatus={view.status}
        initialAnswers={answers ?? {}}
        initialFromLetter={fromLetter[caseId]}
        initialCandidates={started?.found}
        englishQuestions={issue.questions}
        onBack={() => navigate(guideRoute(issue, place))}
        onChange={(next, letter) => {
          // Until something is answered there is no plan to keep.
          if (!answers && Object.keys(next).length === 0) return;
          saveAnswers(next);
          setFromLetter((prev) => ({ ...prev, [caseId]: letter }));
        }}
        onSubmit={(next) => {
          saveAnswers(next);
          navigate(caseRoute('plan', caseId, issue, place));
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
        // Court papers or a 3-day notice: they should be calling for help.
        aiPrompts={answers.endReason !== 'three-day' && aiPrompts}
        related={relatedTo(issue, place)}
        issue={view.issue}
        plan={ready ? plan.plan : { ...plan.plan, letter: undefined }}
        letterTranslation={plan.translatedLetter}
        contentStatus={view.status}
        onBack={() => navigate(caseRoute('intake', caseId, issue, place))}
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
    <Layout place={place}>
      {!isList && <CaseNav store={store} />}
      {page}
      {plan && !redirect && <SavePrompt store={store} />}
      {!isList && <SavedBar store={store} />}
    </Layout>
  );
}

/**
 * The guides a page lists: every one on the front page; on a place's own, the
 * ones that apply there, its own versions first.
 */
function listedIn(issues: TenantIssue[], place: Jurisdiction | undefined) {
  if (!place) return issues;
  const parent = PLACES[place].parent;
  return [
    ...issues.filter((i) => isIn(i, place)),
    ...(parent ? issues.filter((i) => isIn(i, parent) && !isIn(i, place)) : []),
  ];
}

/**
 * Intake and plan routes exist only for guided issues, and a plan needs its
 * required answers, so send the user back a step. A plan is for the place its
 * answers were given for, whichever place's page it was opened from.
 */
function redirectFor(
  route: Route,
  issue: TenantIssue | undefined,
  caseId: string,
  saved: Saved,
): Route | undefined {
  if (!issue || (route.name !== 'intake' && route.name !== 'plan')) return;
  const answers = saved.answers[caseId];
  const guide = guideRoute(issue, route.place);
  if (issue.workflow !== 'guided') return guide;
  if (!answers) return route.name === 'plan' ? guide : undefined;
  const place = placeOfCase(saved, caseId, issue);
  const complete = issue.questions.every(
    (q) => !q.required || answers[q.id] !== undefined,
  );
  if (route.name === 'plan' && !complete)
    return caseRoute('intake', caseId, issue, place);
  return place === route.place ? undefined : { ...route, place };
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
  const href = useHref();
  return (
    <div>
      <h1 className="page-title" tabIndex={-1}>
        {t.notFound.title}
      </h1>
      <p>{t.notFound.text}</p>
      <a className="button" href={href({ name: 'home' })}>
        {t.notFound.link}
      </a>
    </div>
  );
}
