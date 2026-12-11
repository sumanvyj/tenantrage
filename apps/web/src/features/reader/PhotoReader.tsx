import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import type { Messages } from '../../i18n/messages/en.ts';
import { readLetter, type PageResult, type Progress } from './readLetter.ts';
import './reader.css';

export interface PhotoButtonProps {
  label: string;
  /** Use the letter's text. May return something to tell the tenant. */
  onText: (text: string) => string | undefined;
}

/** What to tell the tenant about the pages that weren't simply read. */
function problems(
  pages: PageResult[],
  stopped: boolean,
  t: Messages,
): string[] {
  /** Their names, with page numbers for a PDF: "notice.pdf (p. 2, 4–6)". */
  const named = (status: PageResult['status']): string => {
    const files = new Map<string, number[]>();
    for (const p of pages) {
      if (p.status !== status) continue;
      const numbers = files.get(p.file) ?? [];
      if (p.page !== undefined) numbers.push(p.page);
      files.set(p.file, numbers);
    }
    return [...files]
      .map(([file, numbers]) =>
        numbers.length ? t.reader.pdfPages(file, ranges(numbers)) : file,
      )
      .join('; ');
  };
  const { reader } = t;
  const copyTip = ['unreadable', 'hard', 'device'] as const;
  const lines: [string, string][] = [
    [named('unreadable'), reader.readFailed(named('unreadable'))],
    [named('hard'), reader.hardToRead(named('hard'))],
    [named('partial'), reader.partlyRead(named('partial'))],
    [named('locked'), reader.pdfLocked(named('locked'))],
    [named('tooLarge'), reader.tooLarge(named('tooLarge'))],
    [named('pdfDevice'), reader.pdfCantOpen],
    [named('device'), reader.deviceCantRead],
    [
      named('skipped'),
      (stopped ? reader.notRead : reader.tooMany)(named('skipped')),
    ],
    [copyTip.map(named).join(''), reader.copyTip],
  ];
  return lines.filter(([pages]) => pages).map(([, line]) => line);
}

/** 1, 2, 3, 5 as "1–3, 5". */
function ranges(numbers: number[]): string {
  const runs: [number, number][] = [];
  for (const n of numbers) {
    const last = runs.at(-1);
    if (last && n === last[1] + 1) last[1] = n;
    else runs.push([n, n]);
  }
  return runs.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(', ');
}

export function PhotoButton({ label, onText }: PhotoButtonProps) {
  const { t } = useI18n();
  const [progress, setProgress] = useState<Progress>();
  const [messages, setMessages] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const current = useRef<AbortController>(undefined);
  // A letter read after the tenant has left the page must not be used.
  const left = useRef(false);
  useEffect(() => {
    left.current = false;
    return () => {
      left.current = true;
      current.current?.abort();
    };
  }, []);

  const read = async (files: File[]) => {
    setMessages([]);
    setProgress({ page: 1, pages: files.length });
    const { signal } = (current.current = new AbortController());
    try {
      const letter = await readLetter(files, setProgress, signal);
      if (left.current) return;
      const result = letter.text ? onText(letter.text) : undefined;
      setMessages([
        ...problems(letter.pages, signal.aborted, t),
        ...(result ? [result] : []),
      ]);
    } catch {
      setMessages([t.reader.deviceCantRead]);
    } finally {
      setProgress(undefined);
    }
  };

  return (
    <>
      <label className="button reader-button">
        {label}
        {/* Stays enabled while reading so focus isn't lost; it just ignores
            new files until these are done. */}
        <input
          ref={input}
          id="letter-photo"
          type="file"
          multiple
          accept="image/*,.heic,.heif,application/pdf,.pdf"
          aria-disabled={progress ? true : undefined}
          onClick={(e) => {
            if (progress) e.preventDefault();
          }}
          onChange={(e) => {
            // Copied: emptying the input empties its list.
            const files = [...(e.target.files ?? [])];
            e.target.value = '';
            if (files.length > 0 && !progress) void read(files);
          }}
        />
      </label>
      {/* Always in the page, so screen readers hear each change. */}
      <div
        className={
          progress || messages.length > 0 ? 'reader-message' : undefined
        }
        role="status"
      >
        {progress && t.reader.readingPage(progress.page, progress.pages)}
        {messages.map((message) => (
          <p key={message}>{message}</p>
        ))}
      </div>
      {progress && (
        <div className="reader-progress">
          {/* Not announced: a screen reader would read every step. */}
          <progress aria-hidden max={100} value={progress.percent ?? 0} />
          <button
            type="button"
            className="button"
            onClick={() => {
              current.current?.abort();
              // This button is about to go.
              input.current?.focus();
            }}
          >
            {t.reader.stop}
          </button>
        </div>
      )}
    </>
  );
}

export function PhotoReader({
  title,
  onText,
}: Omit<PhotoButtonProps, 'label'> & { title: string }) {
  const { t, locale } = useI18n();
  return (
    <section className="reader" aria-label={title}>
      <h2>{title}</h2>
      <p>{t.reader.photoText}</p>
      {locale !== 'en' && <p>{t.reader.englishOnly}</p>}
      <PhotoButton label={t.reader.addPhoto} onText={onText} />
      <PasteBox onText={onText} />
    </section>
  );
}

function PasteBox({ onText }: Pick<PhotoButtonProps, 'onText'>) {
  const { t } = useI18n();
  const [text, setText] = useState('');
  const [message, setMessage] = useState<string>();
  return (
    <details>
      <summary>{t.reader.pasteTitle}</summary>
      <p id="letter-text-tip">{t.reader.copyTip}</p>
      <label htmlFor="letter-text">{t.reader.pasteLabel}</label>
      <textarea
        id="letter-text"
        aria-describedby="letter-text-tip"
        rows={5}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setMessage(undefined);
        }}
      />
      <button
        type="button"
        className="button"
        onClick={() => setMessage(onText(text))}
      >
        {t.reader.findAnswers}
      </button>
      <p className={message ? 'reader-message' : undefined} role="status">
        {message}
      </p>
    </details>
  );
}
