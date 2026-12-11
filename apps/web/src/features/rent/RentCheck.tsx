import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  daysBetween,
  placeOf,
  UNSURE,
  type Answer,
  type Answers,
  type Question,
  type RentCheckInput,
  type TenantIssue,
} from '@tenantrage/shared';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import type { Messages } from '../../i18n/messages/en.ts';
import { copyText } from '../resolution/copy.ts';
import { Field, fieldId, MIN_DATE } from '../resolution/IntakePage.tsx';
import { asPlainText, rentCheckText } from './rentCheckText.ts';
import './rent.css';

/** When the current text of Civ. Code § 1947.12 took effect. */
const FIRST_START = '2024-04-01';

/**
 * Arithmetic on a rent increase. What's typed stays in this component: it is
 * never saved, sent, or put in the address. A city's figures show only on
 * that city's page.
 */
export function RentCheck({ issue }: { issue: TenantIssue }) {
  const { t, locale } = useI18n();
  const m = t.rentCheck;
  const place = placeOf(issue);
  const city = place === 'CA' ? undefined : place;

  const [answers, setAnswers] = useState<Answers>({});
  const [showErrors, setShowErrors] = useState(false);
  const [done, setDone] = useState(false);
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  // Bumped on each submit; focus waits for what the submit shows.
  const [submits, setSubmits] = useState(0);
  const results = useRef<HTMLHeadingElement>(null);

  const questions = questionsFor(t, city, answers);
  const errors = new Map(
    questions.flatMap((q): [string, string][] => {
      const error = errorFor(t, q, answers);
      return error ? [[q.id, error]] : [];
    }),
  );
  const firstInvalid = questions.find((q) => errors.has(q.id));

  useEffect(() => {
    if (submits === 0) return;
    if (firstInvalid) document.getElementById(fieldId(firstInvalid))?.focus();
    else results.current?.focus();
    // Only after a submit, not as the tenant types.
  }, [submits]);

  // Not in the pages written at build time, where it couldn't work.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const setAnswer = (id: string, value: Answer | undefined) => {
    setAnswers((prev) => {
      const next = { ...prev };
      if (value === undefined) delete next[id];
      else next[id] = value;
      return next;
    });
    // Results must never be about numbers that have changed.
    setDone(false);
    setStatus('idle');
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setShowErrors(true);
    setDone(!firstInvalid);
    setSubmits((n) => n + 1);
  };

  const blocks =
    done && !firstInvalid
      ? rentCheckText(
          t,
          locale,
          toInput(answers),
          city && {
            id: city,
            covered: answers.covered as 'yes' | 'no' | 'unsure',
          },
        )
      : undefined;

  return (
    <section className="rent-check">
      <h2>{m.title}</h2>
      <p>{m.intro}</p>
      <form onSubmit={submit} noValidate autoComplete="off">
        {questions.map((q) => (
          <Field
            key={q.id}
            question={q}
            value={answers[q.id]}
            onChange={(v) => setAnswer(q.id, v)}
            error={showErrors ? errors.get(q.id) : undefined}
          />
        ))}
        {showErrors && firstInvalid && (
          <p className="form-error" role="alert">
            {t.intake.formError}
          </p>
        )}
        <button type="submit" className="button button-primary">
          {m.submit}
        </button>
      </form>

      {blocks && (
        <div className="rent-results">
          <h3 ref={results} tabIndex={-1}>
            {m.resultsTitle}
          </h3>
          {blocks.map((block, i) => (
            <div key={i}>
              {block.title && <h4>{block.title}</h4>}
              {block.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {block.link && (
                <p>
                  <a
                    href={block.link.url}
                    target="_blank"
                    rel="noreferrer"
                    lang="en"
                  >
                    {block.link.title}
                  </a>
                </p>
              )}
            </div>
          ))}
          <div className="actions">
            <button
              type="button"
              className="button"
              onClick={async () =>
                setStatus(
                  (await copyText(asPlainText(m.resultsTitle, blocks)))
                    ? 'copied'
                    : 'failed',
                )
              }
            >
              {m.copy}
            </button>
            <span className="copy-status" role="status">
              {status === 'copied' && t.plan.copied}
              {status === 'failed' && t.plan.copyPlanFailed}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

/** Only what's needed, given the answers so far. */
function questionsFor(
  t: Messages,
  city: 'SF' | undefined,
  answers: Answers,
): Question[] {
  const m = t.rentCheck;
  const c = city && m.city[city];
  const required = true;
  const questions: Question[] = [
    {
      id: 'rentNow',
      type: 'number',
      label: m.rentNow,
      helpText: c?.rentNowHelp ?? m.rentNowHelp,
      required,
    },
    {
      id: 'rentAfter',
      type: 'number',
      label: m.rentAfter,
      helpText: m.rentAfterHelp,
      required,
    },
    {
      id: 'wasLower',
      type: 'boolean',
      label: m.wasLower,
      helpText: m.wasLowerHelp,
      required,
      allowUnsure: true,
    },
  ];
  if (answers.wasLower === true)
    questions.push({
      id: 'lowestRent',
      type: 'number',
      label: m.lowestRent,
      required,
    });
  questions.push(
    { id: 'startDate', type: 'date', label: m.startDate, required },
    {
      id: 'noticeDate',
      type: 'date',
      label: m.noticeDate,
      helpText: m.noticeDateHelp,
    },
    { id: 'mailed', type: 'boolean', label: m.mailed },
  );
  if (c)
    questions.push({
      id: 'covered',
      type: 'select',
      label: c.ask,
      helpText: c.askHelp,
      options: [
        { value: 'yes', label: c.yes },
        { value: 'no', label: c.no },
      ],
      required,
      allowUnsure: true,
    });
  return questions;
}

function errorFor(
  t: Messages,
  q: Question,
  answers: Answers,
): string | undefined {
  const m = t.rentCheck;
  const value = answers[q.id];
  if (value === undefined)
    return q.required ? t.intake.fieldRequired : undefined;
  if (typeof value === 'number') {
    const now = answers.rentNow;
    if (Math.round(value * 100) <= 0) return m.amountError;
    if (typeof now !== 'number') return undefined;
    const more = Math.round(value * 100) - Math.round(now * 100);
    if (q.id === 'rentAfter' && more <= 0) return m.higherError;
    if (q.id === 'lowestRent' && more >= 0) return m.lowestError;
  }
  if (q.type === 'date' && typeof value === 'string') {
    if (daysBetween(value, value) === undefined || value < MIN_DATE)
      return t.intake.invalidDate;
    if (q.id === 'startDate' && value < FIRST_START) return m.startError;
  }
  return undefined;
}

/** Only once nothing is missing. */
function toInput(answers: Answers): RentCheckInput {
  const { rentNow, rentAfter, wasLower, lowestRent, startDate, noticeDate } =
    answers;
  return {
    rentNow: Number(rentNow),
    rentAfter: Number(rentAfter),
    lowestRent:
      wasLower === UNSURE
        ? undefined
        : Number(wasLower === true ? lowestRent : rentNow),
    startDate: String(startDate),
    noticeDate: noticeDate === undefined ? undefined : String(noticeDate),
    mailed: typeof answers.mailed === 'boolean' ? answers.mailed : undefined,
  };
}
