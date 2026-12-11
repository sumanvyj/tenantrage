import type { City, TenantIssue } from '@tenantrage/shared';
import { useHref, useI18n } from '../../i18n/I18nProvider.tsx';
import type { ContentStatus } from '../../i18n/localizeIssue.ts';
import { guideRoute } from '../../lib/routing.ts';
import { contentLang, UrgentHelp } from '../discovery/IssueDetailPage.tsx';
import './resolution.css';

/** Asked before a statewide guide's questions, if a city adds to the guide. */
export function PlaceQuestion({
  issue,
  city,
  onAnswer,
  contentStatus,
}: {
  issue: TenantIssue;
  city: City;
  onAnswer: (inCity: boolean) => void;
  contentStatus?: ContentStatus;
}) {
  const { t } = useI18n();
  const href = useHref();
  const lang = contentLang(contentStatus);
  return (
    <div className="intake">
      <a className="link-button" href={href(guideRoute(issue))}>
        {t.intake.back}
      </a>
      <h1 className="page-title" tabIndex={-1}>
        {t.intake.title}
      </h1>
      <p className="lede" lang={lang}>
        {issue.title}
      </p>
      {issue.urgent && <UrgentHelp issue={issue} lang={lang} />}
      <h2 className="section-title">{t.places.ask[city]}</h2>
      <p>{t.places.askText[city]}</p>
      <div className="actions">
        <button
          type="button"
          className="button button-primary"
          onClick={() => onAnswer(true)}
        >
          {t.intake.yes}
        </button>
        <button
          type="button"
          className="button"
          onClick={() => onAnswer(false)}
        >
          {t.intake.no}
        </button>
      </div>
    </div>
  );
}
