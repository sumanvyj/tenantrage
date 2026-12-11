import { useEffect, useRef, useState } from 'react';
import {
  AI_CHAT_SOURCES,
  inPlace,
  placeFor,
  type Jurisdiction,
  type TenantIssue,
} from '@tenantrage/shared';
import { useHref, useI18n } from '../../i18n/I18nProvider.tsx';
import { guideRoute } from '../../lib/routing.ts';
import { copyText } from '../resolution/copy.ts';
import { buildTimelinePrompt } from './buildPrompt.ts';
import './prompts.css';

export interface AiPromptsProps {
  /** The English guide: prompts are always in English. */
  issue: TenantIssue;
  /** The eviction guide. */
  emergency: TenantIssue;
  place: Jurisdiction;
}

/**
 * Text a tenant can copy into an AI chat they already use. Copying is all
 * it does: nothing is sent, and no AI product is named or linked.
 */
export function AiPrompts({ issue, emergency, place }: AiPromptsProps) {
  const { t, locale } = useI18n();
  const href = useHref();
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [open, setOpen] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);

  // Not in the pages written at build time, so prompts aren't indexed.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // The browser refused to copy, so select the text (now showing) instead.
  useEffect(() => {
    if (status === 'failed') textRef.current?.select();
  }, [status]);

  if (!mounted) return null;

  const prompt = buildTimelinePrompt(
    issue,
    locale,
    // San Francisco's numbers too: the prompt says which those are.
    inPlace(emergency, 'SF').escalationResources,
  );

  const copy = async () => {
    const ok = await copyText(prompt);
    if (!ok) {
      setOpen(true);
      textRef.current?.select();
    }
    setStatus(ok ? 'copied' : 'failed');
  };

  return (
    <section className="prompts">
      <h2 className="section-title">{t.prompts.title}</h2>

      <div className="prompts-warning">
        <h3>{t.prompts.warningTitle}</h3>
        <ul className="bullets">
          <li>
            {t.prompts.urgent}{' '}
            <a href={href(guideRoute(emergency, placeFor(emergency, place)))}>
              {t.prompts.urgentLink}
            </a>
          </li>
          {t.prompts.warnings.map((warning) => (
            <li key={warning}>{warning}</li>
          ))}
        </ul>
        <p>
          {t.prompts.courts}{' '}
          <a
            href={AI_CHAT_SOURCES[0]!.url}
            target="_blank"
            rel="noreferrer"
            lang="en"
          >
            {AI_CHAT_SOURCES[0]!.title}
          </a>
        </p>
      </div>

      <div className="prompt-card">
        <h3>{t.prompts.timelineTitle}</h3>
        <p>{t.prompts.timelineText}</p>
        <p className="prompt-tells">{t.prompts.tellsTitle}</p>
        <ul className="bullets">
          {t.prompts.tells.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="help">
          {t.prompts.noInfo}
          {locale !== 'en' && ` ${t.prompts.englishNote}`}
        </p>
        <div className="actions">
          <button
            type="button"
            className="button button-primary"
            onClick={copy}
          >
            {t.prompts.copy}
          </button>
          <span className="copy-status" role="status">
            {status === 'copied' && t.prompts.copied}
            {status === 'failed' && t.prompts.copyFailed}
          </span>
        </div>
        <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary>{t.prompts.see}</summary>
          <textarea
            ref={textRef}
            aria-label={t.prompts.textLabel}
            readOnly
            value={prompt}
            rows={14}
            lang="en"
          />
        </details>
      </div>
    </section>
  );
}
