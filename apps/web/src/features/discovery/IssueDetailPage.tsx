import { Fragment, type ReactNode } from 'react';
import {
  CITIES,
  placeOf,
  type ActionStep,
  type Jurisdiction,
  type LegalSource,
  type Resource,
  type TenantIssue,
} from '@tenantrage/shared';
import { useHref, useI18n } from '../../i18n/I18nProvider.tsx';
import {
  titleWithPlace,
  type ContentStatus,
} from '../../i18n/localizeIssue.ts';
import { guideRoute } from '../../lib/routing.ts';
import { groupSources } from '../../lib/sources.ts';
import { IncidentLog } from '../log/IncidentLog.tsx';
import { ContentNotice, CheckedNotice } from './Layout.tsx';

export interface IssueDetailPageProps {
  issue: TenantIssue;
  onStart: () => void;
  /** Whether the issue text is translated; defaults to the English source. */
  contentStatus?: ContentStatus;
  /** Other published issues this one links to, already localized. */
  related?: TenantIssue[];
  /** Shown after the help list, which guided guides don't have here. */
  aiPrompts?: ReactNode;
  /** The guide's calculator. */
  tool?: ReactNode;
}

/**
 * Guided guides whose page lists every step, to read without answering
 * anything. Each of their steps has to say when it applies: a plan leaves out
 * the ones that don't fit. The older guided guides aren't worded that way.
 */
export const STEPS_ON_GUIDE: readonly string[] = [
  'deposit-unfair-deductions',
  'deposit-pre-move-out-inspection',
  'entry-without-notice',
];

/** lang attribute for catalog text shown in English inside another language. */
export const contentLang = (status: ContentStatus | undefined) =>
  status === 'english-fallback' ? 'en' : undefined;

export function IssueDetailPage({
  issue,
  onStart,
  contentStatus = 'source',
  related = [],
  aiPrompts,
  tool,
}: IssueDetailPageProps) {
  const { t } = useI18n();
  const href = useHref();
  const { urgent } = issue;
  const place = placeOf(issue);
  const guided = issue.workflow === 'guided';
  const allSteps = STEPS_ON_GUIDE.includes(issue.id);
  const lang = contentLang(contentStatus);

  return (
    <article className="detail">
      <a className="link-button" href={href({ name: 'place', place })}>
        {t.detail.back}
      </a>

      <ContentNotice status={contentStatus} />
      <CheckedNotice issue={issue} />

      <header className="detail-header">
        <PlaceBadges issue={issue} />
        <h1 className="detail-title" lang={lang}>
          {issue.title}
        </h1>
        <p className="detail-summary" lang={lang}>
          {issue.summary}
        </p>
      </header>

      {urgent && <UrgentHelp issue={issue} lang={lang} />}

      <CityNote issue={issue} />

      {tool}

      {guided && (
        <section className="callout">
          <h2>{t.detail.buildTitle}</h2>
          <p>{t.detail.buildText}</p>
          <button
            type="button"
            className="button button-primary"
            onClick={onStart}
          >
            {t.detail.buildButton}
          </button>
        </section>
      )}

      <div className="detail-columns">
        {issue.eligibility.length > 0 && (
          <section>
            <h2 className="section-title">{t.detail.eligibilityTitle}</h2>
            <ul className="bullets" lang={lang}>
              {issue.eligibility.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
        )}
        {issue.exceptions.length > 0 && (
          <section>
            <h2 className="section-title">{t.detail.exceptionsTitle}</h2>
            <ul className="bullets" lang={lang}>
              {issue.exceptions.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {(!guided || urgent || allSteps) && (
        <>
          <section>
            <h2 className="section-title">{t.detail.stepsTitle}</h2>
            {allSteps && <p>{t.detail.planSteps}</p>}
            <StepList
              // Steps with conditions depend on the tenant's answers.
              steps={issue.actionSteps.filter(
                (step) => allSteps || !step.when?.length,
              )}
              lang={lang}
            />
          </section>
          <InYourCity issue={issue} lang={lang} />
          <IncidentLog guideId={issue.id} />
          {issue.evidenceChecklist.length > 0 && (
            <section>
              <h2 className="section-title">{t.detail.evidenceTitle}</h2>
              <ul className="bullets" lang={lang}>
                {issue.evidenceChecklist.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </section>
          )}
          {!urgent && (
            <section>
              <h2 className="section-title">{t.detail.helpTitle}</h2>
              <ResourceList resources={issue.escalationResources} />
            </section>
          )}
          {/* A guided guide's are on its plan. */}
          {!guided && aiPrompts}
        </>
      )}

      <RelatedGuides related={related} />

      <section>
        <h2 className="section-title">{t.detail.lawTitle}</h2>
        <SourceList sources={issue.sources} />
      </section>
    </article>
  );
}

/** Other guides worth reading with this one. */
export function RelatedGuides({ related }: { related: TenantIssue[] }) {
  const { t } = useI18n();
  const href = useHref();
  if (related.length === 0) return null;
  return (
    <section>
      <h2 className="section-title">{t.detail.relatedTitle}</h2>
      <ul className="bullets">
        {related.map((r) => (
          <li key={r.id}>
            <a href={href(guideRoute(r))}>{titleWithPlace(r, t)}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Whose law a guide rests on: the state's, a city's, or both. */
export function PlaceBadges({ issue }: { issue: TenantIssue }) {
  const places = [...new Set([issue.jurisdiction, placeOf(issue)])];
  return places.map((place) => <PlaceBadge key={place} place={place} />);
}

export function PlaceBadge({ place }: { place: Jurisdiction }) {
  const { t } = useI18n();
  return (
    <span className={`badge badge-${place}`}>{t.jurisdiction[place]}</span>
  );
}

/** On a statewide guide: that cities can add to it, and the one that does. */
function CityNote({ issue }: { issue: TenantIssue }) {
  const { t } = useI18n();
  const href = useHref();
  if (placeOf(issue) !== 'CA') return null;
  return (
    <p className="city-note">
      {t.places.cityNote}
      {CITIES.filter((city) => issue.cities?.[city]).map((city) => (
        <Fragment key={city}>
          {' '}
          <a href={href(guideRoute(issue, city))}>{t.places.cityLink[city]}</a>
        </Fragment>
      ))}
    </p>
  );
}

/** What the tenant's city adds to the steps above it. */
export function InYourCity({
  issue,
  lang,
}: {
  issue: TenantIssue;
  lang?: string;
}) {
  const { t } = useI18n();
  const { local } = issue;
  if (!local || (local.notes.length === 0 && local.steps.length === 0))
    return null;
  return (
    <section>
      <h2 className="section-title">{t.places.inCity[local.city]}</h2>
      {local.notes.length > 0 && (
        <ul className="bullets" lang={lang}>
          {local.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
      {local.steps.length > 0 && <StepList steps={local.steps} lang={lang} />}
    </section>
  );
}

export function StepList({
  steps,
  lang,
}: {
  steps: ActionStep[];
  lang?: string;
}) {
  return (
    <ol className="steps" lang={lang}>
      {steps.map((step) => (
        <li key={step.title}>
          <strong>{step.title}</strong>
          <p>{step.description}</p>
        </li>
      ))}
    </ol>
  );
}

/** Free help, above everything else the guide has to say. */
export function UrgentHelp({
  issue,
  lang,
}: {
  issue: TenantIssue;
  lang?: string;
}) {
  const { t } = useI18n();
  return (
    <section className="callout callout-urgent">
      <h2>{t.detail.urgentTitle}</h2>
      <p>{t.detail.urgentText}</p>
      <ResourceList resources={issue.escalationResources} />
      <CityHelp issue={issue} lang={lang} />
    </section>
  );
}

/**
 * On a statewide guide, each city's own help, so nobody has to find their
 * city's version first. On a city's version it is already in the list.
 */
export function CityHelp({
  issue,
  lang,
}: {
  issue: TenantIssue;
  lang?: string;
}) {
  const { t } = useI18n();
  return CITIES.map((city) => {
    const section = issue.cities?.[city];
    if (!section) return null;
    const listed = issue.escalationResources.map((r) => r.url);
    return (
      <div key={city} className="city-help">
        <h3>{t.places.inCity[city]}</h3>
        {section.firstStep && (
          <p lang={lang}>{section.firstStep.description}</p>
        )}
        <ResourceList
          resources={section.resources.filter((r) => !listed.includes(r.url))}
        />
      </div>
    );
  });
}

/** Resources and citations are official English-language material. */
export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className="resources" lang="en">
      {resources.map((r) => (
        <li key={r.url}>
          <a href={r.url} target="_blank" rel="noreferrer">
            {r.title}
          </a>
          <span>{r.description}</span>
        </li>
      ))}
    </ul>
  );
}

export function SourceList({ sources }: { sources: LegalSource[] }) {
  const { t } = useI18n();
  return (
    <ul className="sources">
      {groupSources(sources).map((page) => (
        <li key={`${page.url} ${page.citation}`}>
          <a href={page.url} target="_blank" rel="noreferrer" lang="en">
            {page.citation}
          </a>{' '}
          — <span lang="en">{page.title}</span>{' '}
          <span className="muted">({t.detail.checked(page.checkedOn)})</span>
          <details>
            <summary>{t.detail.quotes(page.quotes.length)}</summary>
            {page.quotes.map((q) => (
              <blockquote key={q} lang="en">
                {q}
              </blockquote>
            ))}
          </details>
        </li>
      ))}
    </ul>
  );
}
