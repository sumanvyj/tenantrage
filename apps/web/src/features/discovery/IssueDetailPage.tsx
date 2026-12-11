import type { ReactNode } from 'react';
import {
  placeOf,
  type ActionStep,
  type LegalSource,
  type Resource,
  type TenantIssue,
} from '@tenantrage/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import type { ContentStatus } from '../../i18n/localizeIssue.ts';
import { hrefFor } from '../../lib/routing.ts';
import { groupSources } from '../../lib/sources.ts';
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
}

/** lang attribute for catalog text shown in English inside another language. */
export const contentLang = (status: ContentStatus | undefined) =>
  status === 'english-fallback' ? 'en' : undefined;

export function IssueDetailPage({
  issue,
  onStart,
  contentStatus = 'source',
  related = [],
  aiPrompts,
}: IssueDetailPageProps) {
  const { t } = useI18n();
  const { urgent } = issue;
  const guided = issue.workflow === 'guided';
  const lang = contentLang(contentStatus);

  return (
    <article className="detail">
      <a className="link-button" href={hrefFor({ name: 'home' })}>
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

      {urgent && <UrgentHelp resources={issue.escalationResources} />}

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

      {(!guided || urgent) && (
        <>
          <section>
            <h2 className="section-title">{t.detail.stepsTitle}</h2>
            <StepList
              // Steps with conditions depend on the tenant's answers.
              steps={issue.actionSteps.filter((step) => !step.when?.length)}
              lang={lang}
            />
          </section>
          <InYourCity issue={issue} lang={lang} />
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
          {aiPrompts}
        </>
      )}

      {related.length > 0 && (
        <section>
          <h2 className="section-title">{t.detail.relatedTitle}</h2>
          <ul className="bullets">
            {related.map((r) => (
              <li key={r.id}>
                <a href={hrefFor({ name: 'issue', id: r.id })}>{r.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="section-title">{t.detail.lawTitle}</h2>
        <SourceList sources={issue.sources} />
      </section>
    </article>
  );
}

/** Whose law a guide rests on: the state's, a city's, or both. */
export function PlaceBadges({ issue }: { issue: TenantIssue }) {
  const { t } = useI18n();
  const places = [...new Set([issue.jurisdiction, placeOf(issue)])];
  return places.map((place) => (
    <span key={place} className={`badge badge-${place}`}>
      {t.jurisdiction[place]}
    </span>
  ));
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
export function UrgentHelp({ resources }: { resources: Resource[] }) {
  const { t } = useI18n();
  return (
    <section className="callout callout-urgent">
      <h2>{t.detail.urgentTitle}</h2>
      <p>{t.detail.urgentText}</p>
      <ResourceList resources={resources} />
    </section>
  );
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
