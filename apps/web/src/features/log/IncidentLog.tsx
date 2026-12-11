import { useEffect, useRef, useState } from 'react';
import { MESSAGES, useI18n } from '../../i18n/I18nProvider.tsx';
import type { Messages } from '../../i18n/messages/en.ts';
import { copyText } from '../resolution/copy.ts';
import '../prompts/prompts.css';

/** Guides about things that keep happening, where a record matters most. */
export const LOG_GUIDES: readonly string[] = [
  'sf-landlord-harassment',
  'retaliation',
  'discrimination',
  'lockout-or-threats',
  'entry-without-notice',
];

const ENTRIES = 5;

/** The sheet as plain text, with English beside each heading. */
export function blankLog(t: Messages): string {
  const en = MESSAGES.en.log;
  const both = (text: string, english: string) =>
    text === english ? text : `${text} / ${english}`;
  const fields = t.log.fields.map(
    (field, i) => `${both(field, en.fields[i]!)}:`,
  );
  return [
    both(t.log.sheetTitle, en.sheetTitle),
    ...Array.from({ length: ENTRIES }, (_, i) =>
      [`${i + 1}.`, ...fields].join('\n'),
    ),
  ].join('\n\n');
}

/**
 * A blank log to copy and keep somewhere else. Not a log on this site, on
 * purpose: browsers delete what sites store, and the device may be shared
 * with the person being logged.
 */
export function IncidentLog({ guideId }: { guideId: string }) {
  const { t } = useI18n();
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [open, setOpen] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);

  // The browser refused to copy, so select the text (now showing) instead.
  useEffect(() => {
    if (status === 'failed') textRef.current?.select();
  }, [status]);

  if (!LOG_GUIDES.includes(guideId)) return null;

  const sheet = blankLog(t);

  const copy = async () => {
    const ok = await copyText(sheet);
    if (!ok) {
      setOpen(true);
      textRef.current?.select();
    }
    setStatus(ok ? 'copied' : 'failed');
  };

  return (
    <section className="prompts">
      <h2 className="section-title">{t.log.title}</h2>
      <div className="prompt-card">
        <p className="prompt-tells">{t.log.intro}</p>
        <ul className="bullets">
          {t.log.fields.map((field) => (
            <li key={field}>{field}</li>
          ))}
        </ul>
        <p>{t.log.only}</p>
        <p>{t.log.keep}</p>
        <div className="actions">
          <button
            type="button"
            className="button button-primary"
            onClick={copy}
          >
            {t.log.copy}
          </button>
          <span className="copy-status" role="status">
            {status === 'copied' && t.log.copied}
            {status === 'failed' && t.log.copyFailed}
          </span>
        </div>
        <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary>{t.log.see}</summary>
          <textarea
            ref={textRef}
            aria-label={t.log.textLabel}
            readOnly
            value={sheet}
            rows={14}
          />
        </details>
      </div>
    </section>
  );
}
