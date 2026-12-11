import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18nProvider.tsx';
import { PhotoError } from './photoError.ts';
import { readPhoto } from './readPhoto.ts';
import './reader.css';

export interface PhotoButtonProps {
  label: string;
  /** Use the letter's text. Return a message if it didn't help. */
  onText: (text: string) => string | undefined;
}

export function PhotoButton({ label, onText }: PhotoButtonProps) {
  const { t } = useI18n();
  const [percent, setPercent] = useState<number>();
  const [message, setMessage] = useState<string>();
  const reading = percent !== undefined;
  const current = useRef<AbortController>(undefined);
  // A letter read after the tenant has left the page must not be used.
  useEffect(() => () => current.current?.abort(), []);

  const read = async (photo: File) => {
    setMessage(undefined);
    setPercent(0);
    const { signal } = (current.current = new AbortController());
    try {
      const text = await readPhoto(photo, setPercent, signal);
      if (signal.aborted) return;
      setMessage(onText(text));
    } catch (error) {
      if (signal.aborted) return;
      const problem = error instanceof PhotoError ? error.problem : undefined;
      const text =
        problem === 'device'
          ? t.reader.deviceCantRead
          : problem === 'tooLarge'
            ? t.reader.photoTooLarge
            : t.reader.readFailed;
      setMessage(`${text} ${t.reader.copyTip}`);
    } finally {
      setPercent(undefined);
    }
  };

  const status = reading ? t.reader.reading(percent) : message;

  return (
    <>
      <label className="button reader-button">
        {label}
        {/* Stays enabled while reading so focus isn't lost; it just ignores
            new photos until this one is done. */}
        <input
          id="letter-photo"
          type="file"
          accept="image/*,.heic,.heif"
          aria-disabled={reading || undefined}
          onClick={(e) => {
            if (reading) e.preventDefault();
          }}
          onChange={(e) => {
            const photo = e.target.files?.[0];
            e.target.value = '';
            if (photo && !reading) void read(photo);
          }}
        />
      </label>
      {/* Always in the page, so screen readers hear each change. */}
      <p className={status ? 'reader-message' : undefined} role="status">
        {status}
      </p>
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
