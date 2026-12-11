import { useRef, useState, type ReactNode } from 'react';
import type {
  ActionPlan,
  ActionStep,
  Applicability,
  TenantIssue,
} from '@tenantrage/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import type { ContentStatus } from '../../i18n/localizeIssue.ts';
import type { Messages } from '../../i18n/messages/en.ts';
import { disclaimerText, oldestCheckedOn } from '../../lib/disclaimer.ts';
import { groupSources } from '../../lib/sources.ts';
import {
  contentLang,
  InYourCity,
  RelatedGuides,
  ResourceList,
  SourceList,
  StepList,
} from '../discovery/IssueDetailPage.tsx';
import { ContentNotice, CheckedNotice } from '../discovery/Layout.tsx';
import { IncidentLog } from '../log/IncidentLog.tsx';
import { copyText } from './copy.ts';
import './resolution.css';

export interface ActionPlanPageProps {
  issue: TenantIssue;
  /** Plan text in the reader's language; `plan.letter` is always English. */
  plan: ActionPlan;
  onBack: () => void;
  onRestart: () => void;
  timeline?: ReactNode;
  /** Other guides this one links to, already localized. */
  related?: TenantIssue[];
  /** Shown after the help list. */
  aiPrompts?: ReactNode;
  /** Read-only translated copy of the letter, when one exists. */
  letterTranslation?: string;
  /** Whether the issue text is translated; defaults to the English source. */
  contentStatus?: ContentStatus;
}

const TONE: Record<Applicability, string> = {
  'potentially-applicable': 'positive',
  'exception-identified': 'caution',
  'needs-more-information': 'neutral',
  'not-confirmed': 'neutral',
  'seek-legal-help': 'urgent',
};

type CopyStatus = 'idle' | 'copied' | 'failed';

export function ActionPlanPage({
  issue,
  plan,
  onBack,
  onRestart,
  timeline,
  related = [],
  aiPrompts,
  letterTranslation,
  contentStatus = 'source',
}: ActionPlanPageProps) {
  const { t, locale } = useI18n();
  const lang = contentLang(contentStatus);
  const urgent = plan.applicability === 'seek-legal-help';
  const [edited, setLetter] = useState<string>();
  const letter = edited ?? plan.letter ?? '';
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [letterStatus, setLetterStatus] = useState<CopyStatus>('idle');
  const [planStatus, setPlanStatus] = useState<CopyStatus>('idle');
  const letterRef = useRef<HTMLTextAreaElement>(null);

  const copyLetter = async () => {
    const ok = await copyText(letter);
    setLetterStatus(ok ? 'copied' : 'failed');
    if (!ok) letterRef.current?.select();
  };

  const copyPlan = async () => {
    const ok = await copyText(planAsText(t, issue, plan, letter));
    setPlanStatus(ok ? 'copied' : 'failed');
  };

  const toggle = (item: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });

  return (
    <article className="plan">
      <button type="button" className="link-button" onClick={onBack}>
        {t.plan.back}
      </button>
      <h1 className="page-title" tabIndex={-1}>
        {t.plan.title}
      </h1>
      <p className="lede" lang={lang}>
        {issue.title}
      </p>
      <ContentNotice status={contentStatus} />
      <CheckedNotice issue={issue} />

      {timeline}

      <section className={`status status-${TONE[plan.applicability]}`}>
        <h2>{t.plan.applicability[plan.applicability]}</h2>
        <ul lang={lang}>
          {plan.explanation.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
        {urgent && <ResourceList resources={plan.escalationResources} />}
      </section>

      {plan.steps.length > 0 && (
        <section>
          <h2 className="section-title">{t.plan.stepsTitle}</h2>
          <StepList steps={plan.steps} lang={lang} />
        </section>
      )}

      <InYourCity issue={issue} lang={lang} />

      <IncidentLog guideId={issue.id} />

      {plan.evidenceChecklist.length > 0 && (
        <section>
          <h2 className="section-title">{t.plan.evidenceTitle}</h2>
          <ul className="checklist" lang={lang}>
            {plan.evidenceChecklist.map((item) => (
              <li key={item}>
                <label>
                  <input
                    type="checkbox"
                    checked={checked.has(item)}
                    onChange={() => toggle(item)}
                  />
                  {item}
                </label>
              </li>
            ))}
          </ul>
        </section>
      )}

      {plan.letter !== undefined && (
        <section className="letter">
          <h2 className="section-title">{t.plan.letterTitle}</h2>
          <p className="disclaimer">
            {disclaimerText(t, oldestCheckedOn(plan.sources))}
          </p>
          {locale !== 'en' && (
            <p className="help">{t.plan.letterEnglishNote}</p>
          )}
          <p className="help">{t.plan.letterHelp}</p>
          <label htmlFor="letter" className="visually-hidden">
            {t.plan.letterLabel}
          </label>
          <textarea
            id="letter"
            ref={letterRef}
            value={letter}
            rows={14}
            lang="en"
            onChange={(e) => {
              setLetter(e.target.value);
              setLetterStatus('idle');
            }}
          />
          <div className="actions">
            <button
              type="button"
              className="button button-primary"
              onClick={copyLetter}
            >
              {t.plan.copyLetter}
            </button>
            <span className="copy-status" role="status">
              {letterStatus === 'copied' && t.plan.copied}
              {letterStatus === 'failed' && t.plan.copyLetterFailed}
            </span>
          </div>

          {letterTranslation !== undefined && (
            <div className="letter-translation">
              <h3>{t.plan.translationTitle}</h3>
              <p className="help">{t.plan.translationNote}</p>
              <pre>{letterTranslation}</pre>
            </div>
          )}
        </section>
      )}

      {!urgent && (
        <section>
          <h2 className="section-title">{t.plan.helpTitle}</h2>
          <ResourceList resources={plan.escalationResources} />
        </section>
      )}

      {aiPrompts}

      <RelatedGuides related={related} />

      <section>
        <h2 className="section-title">{t.plan.lawTitle}</h2>
        <SourceList sources={plan.sources} />
      </section>

      <div className="actions">
        <button type="button" className="button" onClick={copyPlan}>
          {t.plan.copyPlan}
        </button>
        <button type="button" className="button" onClick={onBack}>
          {t.plan.editAnswers}
        </button>
        <button type="button" className="button" onClick={onRestart}>
          {t.plan.startOver}
        </button>
        <span className="copy-status" role="status">
          {planStatus === 'copied' && t.plan.planCopied}
          {planStatus === 'failed' && t.plan.copyPlanFailed}
        </span>
      </div>
    </article>
  );
}

/** Plain-text version of the plan in the reader's language; letter in English. */
export function planAsText(
  t: Messages,
  issue: TenantIssue,
  plan: ActionPlan,
  letter: string,
): string {
  const urgent = plan.applicability === 'seek-legal-help';
  const help = [
    '',
    t.plan.textHelp,
    ...plan.escalationResources.map((r) => `- ${r.title}: ${r.url}`),
  ];
  const numbered = (steps: ActionStep[]) =>
    steps.map((s, i) => `${i + 1}. ${s.title}: ${s.description}`);
  const { local } = issue;
  const inYourCity =
    local && local.notes.length + local.steps.length > 0
      ? [
          '',
          t.places.inCity[local.city].toUpperCase(),
          ...local.notes.map((note) => `- ${note}`),
          ...numbered(local.steps),
        ]
      : [];
  const lines = [
    t.plan.textHeading(issue.title),
    '',
    t.plan.applicability[plan.applicability],
    ...plan.explanation.map((e) => `- ${e}`),
    ...(urgent ? help : []),
    '',
    t.plan.textSteps,
    ...numbered(plan.steps),
    ...inYourCity,
    '',
    t.plan.textEvidence,
    ...plan.evidenceChecklist.map((e) => `- ${e}`),
    ...(urgent ? [] : help),
    '',
    t.plan.textSources,
    ...groupSources(plan.sources).map((s) => `- ${s.citation}: ${s.url}`),
  ];
  if (plan.letter !== undefined) lines.push('', t.plan.textLetter, letter);
  lines.push('', disclaimerText(t, oldestCheckedOn(plan.sources)));
  return lines.join('\n');
}
