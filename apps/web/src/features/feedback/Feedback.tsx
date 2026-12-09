import { useEffect, useId, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import {
  collectDebugInfo,
  FEEDBACK_SERVICE,
  feedbackIssueUrl,
  FeedbackError,
  formatDebugInfo,
  recordError,
  sendFeedback,
  type DebugInfo,
  type FeedbackService,
} from './feedback.ts';
import { loadTurnstile, TURNSTILE_LANGUAGE } from './turnstile.ts';
import './feedback.css';

type Status =
  | { name: 'editing' }
  | { name: 'sending' }
  | { name: 'sent'; url: string }
  | { name: 'failed'; code: string };

export interface FeedbackProps {
  /** Where to send reports. Without one, the form links to GitHub. */
  service?: FeedbackService;
}

/**
 * A small button in the corner that opens a feedback form. With the feedback
 * service set up, the form files the report itself, so readers don't need a
 * GitHub account; otherwise it opens a prefilled GitHub issue in a new tab.
 * Either way, nothing leaves the page until the reader sends it.
 */
export function Feedback({ service = FEEDBACK_SERVICE }: FeedbackProps) {
  const direct = Boolean(service);
  const siteKey = service?.siteKey;
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [includeInfo, setIncludeInfo] = useState(true);
  const [debug, setDebug] = useState<DebugInfo>();
  const [status, setStatus] = useState<Status>({ name: 'editing' });
  const [token, setToken] = useState<string>();
  const toggle = useRef<HTMLButtonElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const checkBox = useRef<HTMLDivElement>(null);
  const widget = useRef<string>(undefined);
  const titleId = useId();

  // Errors outside React's render (event handlers, promises) for the report.
  useEffect(() => {
    const onError = (e: ErrorEvent) => recordError(e.error ?? e.message);
    const onRejection = (e: PromiseRejectionEvent) => recordError(e.reason);
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  useEffect(() => {
    if (open) textarea.current?.focus();
  }, [open]);

  // The spam check runs while the reader writes. It is usually invisible and
  // only asks for a click when Cloudflare isn't sure.
  useEffect(() => {
    if (!open || !siteKey) return;
    let cancelled = false;
    loadTurnstile().then(
      (turnstile) => {
        if (cancelled || !checkBox.current) return;
        widget.current = turnstile.render(checkBox.current, {
          sitekey: siteKey,
          callback: setToken,
          'expired-callback': () => setToken(undefined),
          'error-callback': () => setToken(undefined),
          appearance: 'interaction-only',
          size: 'flexible',
          language: TURNSTILE_LANGUAGE[locale] ?? 'auto',
          'refresh-expired': 'auto',
        });
      },
      () => {
        if (!cancelled) setStatus({ name: 'failed', code: 'check-blocked' });
      },
    );
    return () => {
      cancelled = true;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = undefined;
      setToken(undefined);
    };
  }, [siteKey, open, locale]);

  const close = () => {
    setOpen(false);
    if (status.name !== 'sending') setStatus({ name: 'editing' });
    toggle.current?.focus();
  };

  const show = () => {
    // Read the page as it is now, not when the site loaded.
    setDebug(collectDebugInfo(locale));
    setStatus({ name: 'editing' });
    setOpen(true);
  };

  const info = includeInfo ? debug : undefined;
  const githubUrl = feedbackIssueUrl(message, info);

  const send = async () => {
    if (!service || !token || !message.trim()) return;
    setStatus({ name: 'sending' });
    try {
      const url = await sendFeedback(service.url, message.trim(), info, token);
      setStatus({ name: 'sent', url });
      setMessage('');
    } catch (error) {
      const code = error instanceof FeedbackError ? error.code : 'unavailable';
      setStatus({ name: 'failed', code });
    } finally {
      // Each check passes once; get a fresh one for another report.
      setToken(undefined);
      if (widget.current) window.turnstile?.reset(widget.current);
    }
  };

  const sentPanel = status.name === 'sent' && (
    <div role="status">
      <p className="feedback-thanks">{t.feedback.thanks}</p>
      <p>
        <a href={status.url} target="_blank" rel="noopener noreferrer">
          {t.feedback.seeIssue}
        </a>
      </p>
      <button type="button" className="button" onClick={close}>
        {t.feedback.close}
      </button>
    </div>
  );

  const form = status.name !== 'sent' && (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void send();
      }}
    >
      <label className="feedback-field">
        <span>{t.feedback.label}</span>
        <textarea
          ref={textarea}
          rows={4}
          maxLength={5000}
          value={message}
          placeholder={t.feedback.placeholder}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <p className="feedback-privacy">
        {direct ? t.feedback.privacy : t.feedback.privacyGitHub}
      </p>
      <label className="feedback-check">
        <input
          type="checkbox"
          checked={includeInfo}
          onChange={(e) => setIncludeInfo(e.target.checked)}
        />
        <span>{t.feedback.includeInfo}</span>
      </label>
      {info && (
        <details className="feedback-info">
          <summary>{t.feedback.showInfo}</summary>
          <pre lang="en">{formatDebugInfo(info)}</pre>
        </details>
      )}
      {direct && <div ref={checkBox} className="feedback-check-widget" />}
      {status.name === 'failed' && (
        <p className="feedback-error" role="alert">
          {status.code === 'too-many' ? t.feedback.tooMany : t.feedback.failed}{' '}
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            {t.feedback.useGitHub}
          </a>
        </p>
      )}
      {direct ? (
        <button
          type="submit"
          className="button button-primary feedback-send"
          disabled={!message.trim() || !token || status.name === 'sending'}
        >
          {status.name === 'sending'
            ? t.feedback.sending
            : token || !message.trim()
              ? t.feedback.send
              : t.feedback.checking}
        </button>
      ) : (
        // A real link, so popup blockers leave it alone.
        <a
          className="button button-primary feedback-send"
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            setMessage('');
            close();
          }}
        >
          {t.feedback.submit}
        </a>
      )}
    </form>
  );

  return (
    <div className="feedback">
      {open && (
        <div
          className="feedback-panel"
          role="dialog"
          aria-labelledby={titleId}
          onKeyDown={(e) => {
            if (e.key === 'Escape') close();
          }}
        >
          <div className="feedback-head">
            <h2 id={titleId} className="feedback-title">
              {t.feedback.title}
            </h2>
            <button
              type="button"
              className="feedback-close"
              aria-label={t.feedback.close}
              onClick={close}
            >
              ×
            </button>
          </div>
          {sentPanel}
          {form}
        </div>
      )}
      <button
        ref={toggle}
        type="button"
        className="feedback-toggle"
        aria-expanded={open}
        aria-label={t.feedback.button}
        title={t.feedback.button}
        onClick={() => (open ? close() : show())}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M4 4h16v12H9l-5 4z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
