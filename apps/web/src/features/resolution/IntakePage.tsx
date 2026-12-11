import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  daysBetween,
  UNSURE,
  type Answer,
  type Answers,
  type Question,
  type TenantIssue,
} from '@tenantrage/shared';
import { findAnswers, type Found } from '../reader/findAnswers.ts';
import { formatAnswer } from '../reader/format.ts';
import { PhotoReader } from '../reader/PhotoReader.tsx';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import type { Messages } from '../../i18n/messages/en.ts';
import { todayLocal } from '../../lib/routing.ts';
import type { ContentStatus } from '../../i18n/localizeIssue.ts';
import { ContentNotice, CheckedNotice } from '../discovery/Layout.tsx';
import { contentLang, UrgentHelp } from '../discovery/IssueDetailPage.tsx';
import './resolution.css';

export interface IntakePageProps {
  issue: TenantIssue;
  initialAnswers: Answers;
  /** Question ids already answered by the tenant's letter. */
  initialFromLetter?: string[];
  /** Answers found in the tenant's words, to confirm before they're used. */
  initialCandidates?: Found[];
  /** Letters are in English, so they are matched to the English labels. */
  englishQuestions?: Question[];
  onBack: () => void;
  /** Called as the tenant types, so a refresh loses nothing. */
  onChange?: (answers: Answers, fromLetter: string[]) => void;
  onSubmit: (answers: Answers) => void;
  /** Whether the question text is translated; defaults to the English source. */
  contentStatus?: ContentStatus;
}

export function IntakePage({
  issue,
  initialAnswers,
  initialFromLetter = [],
  initialCandidates = [],
  englishQuestions = issue.questions,
  onBack,
  onChange,
  onSubmit,
  contentStatus = 'source',
}: IntakePageProps) {
  const { t, locale } = useI18n();
  const lang = contentLang(contentStatus);
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [fromLetter, setFromLetter] = useState(initialFromLetter);
  const [candidates, setCandidates] = useState(() =>
    initialCandidates.filter((c) => initialAnswers[c.questionId] === undefined),
  );
  const [showErrors, setShowErrors] = useState(false);
  // Bumped on each failed submit; focus waits for the render that shows errors.
  const [focusRequest, setFocusRequest] = useState(0);
  // The photo reader answers asynchronously, so it reads these from here.
  const latest = useRef({ answers, candidates });
  useEffect(() => {
    latest.current = { answers, candidates };
  }, [answers, candidates]);
  const today = todayLocal();

  useEffect(() => {
    onChange?.(answers, fromLetter);
    // Only the tenant's own changes matter, not a new callback.
  }, [answers, fromLetter]);

  const setAnswer = (id: string, value: Answer | undefined) => {
    // The tenant's own answer settles it.
    setCandidates((prev) => prev.filter((c) => c.questionId !== id));
    setAnswers((prev) => {
      const next = { ...prev };
      if (value === undefined) delete next[id];
      else next[id] = value;
      return next;
    });
  };

  /** Offers what a letter says, for the tenant to confirm. */
  const offerAnswers = (text: string): string => {
    const now = latest.current;
    const found = findAnswers(text, englishQuestions).filter(
      (f) =>
        now.answers[f.questionId] === undefined &&
        !now.candidates.some(
          (c) => c.questionId === f.questionId && c.value === f.value,
        ),
    );
    if (found.length === 0) return t.reader.noAnswersFound;
    setCandidates((prev) => [...prev, ...found]);
    return t.reader.foundAnswers;
  };

  const checkRef = useRef<HTMLDivElement>(null);
  const [accepted, setAccepted] = useState(0);
  // The tapped button is gone, so move on to the next thing to check. Not to
  // its button: a second press must not accept something unread.
  useEffect(() => {
    if (accepted === 0) return;
    const next =
      checkRef.current?.querySelector<HTMLElement>('.reader-candidates li') ??
      checkRef.current?.querySelector('h2');
    next?.focus();
  }, [accepted]);

  const acceptCandidate = ({ questionId, value }: Found) => {
    setAnswer(questionId, value);
    setFromLetter((prev) => [...new Set([...prev, questionId])]);
    setAccepted((n) => n + 1);
  };
  const rejectCandidate = (candidate: Found, question: Question) => {
    setCandidates((prev) => prev.filter((c) => c !== candidate));
    focusField(question);
  };

  const errors = new Map<string, FieldError>();
  for (const q of issue.questions) {
    const error = fieldError(q, answers[q.id], today);
    if (error) errors.set(q.id, error);
  }
  const missing = issue.questions.filter(
    (q) => errors.get(q.id) === 'required',
  );
  const firstInvalid = issue.questions.find((q) => errors.has(q.id));

  useEffect(() => {
    if (focusRequest === 0 || !firstInvalid) return;
    focusField(firstInvalid);
    // Only after a submit, not as the tenant fixes answers.
  }, [focusRequest]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (firstInvalid) {
      setShowErrors(true);
      setFocusRequest((n) => n + 1);
      return;
    }
    onSubmit(answers);
  };

  const letterQuestions = issue.questions.filter((q) =>
    fromLetter.includes(q.id),
  );
  const otherQuestions = issue.questions.filter(
    (q) => !fromLetter.includes(q.id),
  );
  const renderField = (q: Question) => {
    const error = showErrors ? errors.get(q.id) : undefined;
    return (
      <Field
        key={q.id}
        question={q}
        value={answers[q.id]}
        onChange={(v) => setAnswer(q.id, v)}
        error={error && t.intake[ERROR_TEXT[error]]}
        maxDate={today}
        lang={lang}
      />
    );
  };

  return (
    <form className="intake" onSubmit={handleSubmit} noValidate>
      <button type="button" className="link-button" onClick={onBack}>
        {t.intake.back}
      </button>
      <h1 className="page-title" tabIndex={-1}>
        {t.intake.title}
      </h1>
      <p className="lede" lang={lang}>
        {issue.title}
      </p>
      {issue.urgent && <UrgentHelp issue={issue} lang={lang} />}
      <p className="notice">{t.intake.privacy}</p>
      <ContentNotice status={contentStatus} />
      <CheckedNotice issue={issue} />

      <div ref={checkRef}>
        {candidates.length > 0 && (
          <section className="reader">
            <h2>{t.reader.checkTitle}</h2>
            <p>{t.reader.checkText}</p>
            <ul className="reader-candidates">
              {candidates.map((c, i) => {
                const q = issue.questions.find((q) => q.id === c.questionId);
                if (!q) return null;
                const id = `found-${i}`;
                return (
                  <li key={`${q.id}-${String(c.value)}`} tabIndex={-1}>
                    <p id={id}>
                      <span lang={lang}>{q.label}</span>:{' '}
                      <mark>{formatAnswer(q, c.value, locale, t.intake)}</mark>
                      {c.assumedYear !== undefined &&
                        ` (${t.reader.yearAssumed(c.assumedYear)})`}
                    </p>
                    <blockquote>“{c.excerpt}”</blockquote>
                    <div className="reader-choices">
                      <button
                        type="button"
                        className="button"
                        aria-describedby={id}
                        onClick={(e) => {
                          // The next one moves up under a double click.
                          if (e.detail < 2) acceptCandidate(c);
                        }}
                      >
                        {t.reader.useThis}
                      </button>
                      <button
                        type="button"
                        className="button"
                        aria-describedby={id}
                        onClick={() => rejectCandidate(c, q)}
                      >
                        {t.reader.notRight}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {letterQuestions.length > 0 && (
          <section className="reader">
            <h2 tabIndex={-1}>{t.reader.fromLetterTitle}</h2>
            <ul>
              {letterQuestions.map((q) => {
                const value = answers[q.id];
                return (
                  <li key={q.id}>
                    {q.label}:{' '}
                    <mark>
                      {value === undefined
                        ? t.reader.missing
                        : formatAnswer(q, value, locale, t.intake)}
                    </mark>
                  </li>
                );
              })}
            </ul>
            <details open={showErrors || undefined}>
              <summary>{t.reader.changeAnswer}</summary>
              {letterQuestions.map(renderField)}
            </details>
          </section>
        )}
      </div>

      <PhotoReader title={t.reader.photoTitle} onText={offerAnswers} />

      {letterQuestions.length > 0 && otherQuestions.length > 0 && (
        <h2 className="section-title">
          {t.reader.questionsLeft(otherQuestions.length)}
        </h2>
      )}
      {otherQuestions.map(renderField)}

      {showErrors && missing.length > 0 && (
        <p className="form-error" role="alert">
          {t.intake.formError}
        </p>
      )}

      <div className="actions">
        <button type="submit" className="button button-primary">
          {t.intake.submit}
        </button>
      </div>
    </form>
  );
}

export const fieldId = (q: Question) => `q-${q.id}`;

function focusField(q: Question) {
  const field = document.getElementById(fieldId(q));
  // A field from the letter may sit inside a closed "Change an answer".
  const details = field?.closest('details');
  if (details) details.open = true;
  field?.focus();
}

type FieldError = 'required' | 'negativeAmount' | 'invalidDate' | 'futureDate';

/** Message key for each field error. */
const ERROR_TEXT: Record<FieldError, keyof Messages['intake']> = {
  required: 'fieldRequired',
  negativeAmount: 'negativeAmount',
  invalidDate: 'invalidDate',
  futureDate: 'futureDate',
};

/** Earliest year a date answer can plausibly have. */
export const MIN_DATE = '1900-01-01';

/**
 * Why an answer can't be used, if it can't. Every date question in the
 * catalog asks when something already happened (moved out, deposit paid,
 * service lost), so dates after today are rejected too. The form has
 * `noValidate`, so `min` and `max` on the inputs don't enforce anything.
 */
export function fieldError(
  q: Question,
  value: Answer | undefined,
  today: string,
): FieldError | undefined {
  if (value === undefined) return q.required ? 'required' : undefined;
  if (value === UNSURE) return undefined;
  if (q.type === 'number' && typeof value === 'number' && value < 0)
    return 'negativeAmount';
  if (q.type === 'date' && typeof value === 'string') {
    // daysBetween is undefined for anything that isn't a real YYYY-MM-DD.
    if (daysBetween(value, value) === undefined || value < MIN_DATE)
      return 'invalidDate';
    if (value > today) return 'futureDate';
  }
  return undefined;
}

interface FieldProps {
  question: Question;
  value: Answer | undefined;
  onChange: (value: Answer | undefined) => void;
  error?: string;
  /** Latest date to offer, as YYYY-MM-DD. */
  maxDate?: string;
  /** Set to 'en' when question text is shown untranslated. */
  lang?: string;
}

export function Field({
  question: q,
  value,
  onChange,
  error,
  maxDate,
  lang,
}: FieldProps) {
  const { t } = useI18n();
  const id = fieldId(q);
  const helpId = q.helpText ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined;
  const label = (
    <>
      <span lang={lang}>{q.label}</span>
      {q.required && <span className="required"> {t.intake.required}</span>}
    </>
  );
  const help = q.helpText && (
    <p id={helpId} className="help" lang={lang}>
      {q.helpText}
    </p>
  );
  const errorText = error && (
    <p id={errorId} className="field-error">
      {error}
    </p>
  );
  const a11y = {
    'aria-describedby': describedBy,
    'aria-invalid': error ? true : undefined,
    'aria-required': q.required || undefined,
  };

  if (q.type === 'boolean') {
    const choices: { label: string; value: Answer }[] = [
      { label: t.intake.yes, value: true },
      { label: t.intake.no, value: false },
    ];
    if (q.allowUnsure) choices.push({ label: t.intake.unsure, value: UNSURE });
    return (
      <fieldset className={`field${error ? ' has-error' : ''}`}>
        <legend id={`${id}-label`}>{label}</legend>
        {help}
        <div
          className="choices"
          role="radiogroup"
          aria-labelledby={`${id}-label`}
          {...a11y}
        >
          {choices.map((c, i) => (
            <label key={String(c.value)} className="choice">
              <input
                type="radio"
                id={i === 0 ? id : undefined}
                name={id}
                checked={value === c.value}
                onChange={() => onChange(c.value)}
              />
              {c.label}
            </label>
          ))}
        </div>
        {errorText}
      </fieldset>
    );
  }

  const common = { id, ...a11y };

  let input;
  if (q.type === 'select') {
    input = (
      <select
        {...common}
        value={value === undefined ? '' : String(value)}
        onChange={(e) => onChange(e.target.value || undefined)}
      >
        <option value="">{t.intake.choose}</option>
        {q.options?.map((o) => (
          <option key={o.value} value={o.value} lang={lang}>
            {o.label}
          </option>
        ))}
        {q.allowUnsure && <option value={UNSURE}>{t.intake.unsure}</option>}
      </select>
    );
  } else if (q.type === 'number') {
    input = (
      <input
        {...common}
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        value={typeof value === 'number' ? value : ''}
        onChange={(e) => {
          const n = e.target.valueAsNumber;
          onChange(Number.isNaN(n) ? undefined : n);
        }}
      />
    );
  } else {
    input = (
      <input
        {...common}
        type={q.type === 'date' ? 'date' : 'text'}
        {...(q.type === 'date' && { min: MIN_DATE, max: maxDate })}
        value={typeof value === 'string' && value !== UNSURE ? value : ''}
        onChange={(e) =>
          onChange(e.target.value.trim() ? e.target.value : undefined)
        }
      />
    );
  }

  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {help}
      {input}
      {q.allowUnsure && q.type !== 'select' && (
        <label className="choice">
          <input
            type="checkbox"
            checked={value === UNSURE}
            onChange={(e) => onChange(e.target.checked ? UNSURE : undefined)}
          />
          {t.intake.unsure}
        </label>
      )}
      {errorText}
    </div>
  );
}
