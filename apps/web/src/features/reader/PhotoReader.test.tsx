import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../i18n/I18nProvider.tsx';
import { en } from '../../i18n/messages/en.ts';
import { PhotoReader } from './PhotoReader.tsx';
import { readLetter, type LetterRead, type PageResult } from './readLetter.ts';

vi.mock('./readLetter.ts', () => ({ readLetter: vi.fn() }));

const read = vi.mocked(readLetter);

beforeEach(() => {
  read.mockReset();
});

const show = (onText: (text: string) => string | undefined = () => undefined) =>
  render(
    <I18nProvider initialLocale="en">
      <PhotoReader title="Got a letter?" onText={onText} />
    </I18nProvider>,
  );

/** The photo button's own status, not the paste box's. */
const status = () => screen.getAllByRole('status')[0]!;

const addPhoto = () =>
  fireEvent.change(screen.getByLabelText(en.reader.addPhoto), {
    target: { files: [new File(['x'], 'letter.jpg', { type: 'image/jpeg' })] },
  });

const page = (
  status: PageResult['status'],
  number?: number,
  file = 'notice.pdf',
): PageResult => ({ file, page: number, status });

it.each<[string, PageResult[], string]>([
  [
    'unreadable pages',
    [
      page('unreadable', undefined, 'a.jpg'),
      page('read', 1),
      page('unreadable', 2),
      page('unreadable', 3),
      page('unreadable', 5),
    ],
    en.reader.readFailed('a.jpg; notice.pdf (p. 2–3, 5)') + en.reader.copyTip,
  ],
  [
    'a page that was hard to read',
    [page('read', 1), page('hard', 2)],
    en.reader.hardToRead('notice.pdf (p. 2)') + en.reader.copyTip,
  ],
  ['part of a page', [page('partial')], en.reader.partlyRead('notice.pdf')],
  ['a locked PDF', [page('locked')], en.reader.pdfLocked('notice.pdf')],
  ['a huge file', [page('tooLarge')], en.reader.tooLarge('notice.pdf')],
  ['no PDF reader', [page('pdfDevice')], en.reader.pdfCantOpen],
  ['no photo reader', [page('device')], en.reader.deviceCantRead],
  [
    'too many pages',
    [page('skipped', 16)],
    en.reader.tooMany('notice.pdf (p. 16)'),
  ],
])('tells the tenant about %s', async (_, pages, message) => {
  read.mockResolvedValue({ text: '', pages });
  const onText = vi.fn();
  show(onText);
  addPhoto();
  await waitFor(() => expect(status()).toHaveTextContent(message));
  expect(onText).not.toHaveBeenCalled();
});

it('uses the pages it read, and names the ones it could not', async () => {
  read.mockResolvedValue({
    text: 'Dear tenant',
    pages: [page('read', 1), page('unreadable', 2)],
  });
  show(() => 'Found it.');
  addPhoto();
  await waitFor(() => expect(status()).toHaveTextContent('Found it.'));
  expect(status()).toHaveTextContent('notice.pdf (p. 2)');
});

it('takes several files at once', () => {
  read.mockReturnValue(new Promise(() => {}));
  show();
  const files = ['1.jpg', '2.jpg'].map((name) => new File(['x'], name));
  fireEvent.change(screen.getByLabelText(en.reader.addPhoto), {
    target: { files },
  });
  expect(read.mock.calls[0]![0]).toEqual(files);
});

it('announces each page and keeps focus on the button', async () => {
  let finish!: (letter: LetterRead) => void;
  read.mockImplementation((_, onProgress) => {
    onProgress({ page: 2, pages: 5, percent: 40 });
    return new Promise((resolve) => (finish = resolve));
  });
  show();
  const input = screen.getByLabelText(en.reader.addPhoto);
  input.focus();
  addPhoto();

  await waitFor(() =>
    expect(status()).toHaveTextContent(en.reader.readingPage(2, 5)),
  );
  // Shown, but not read out at every step.
  expect(document.querySelector('progress')).toHaveAttribute('value', '40');
  expect(status()).not.toHaveTextContent('40');
  expect(input).not.toBeDisabled();
  expect(input).toHaveAttribute('aria-disabled', 'true');
  expect(input).toHaveFocus();
  expect(input.closest('label')).not.toHaveAttribute('aria-disabled');

  // A second letter is ignored until the first is read.
  addPhoto();
  expect(read).toHaveBeenCalledTimes(1);

  await act(async () => finish({ text: 'text', pages: [] }));
  expect(status()).toBeEmptyDOMElement();
  expect(input).not.toHaveAttribute('aria-disabled');
});

/** Holds a read until its signal aborts, as the real reader does. */
const readUntilStopped = (letter: LetterRead) =>
  read.mockImplementation(
    (_files, _onProgress, signal) =>
      new Promise((resolve) =>
        signal.addEventListener('abort', () => resolve(letter)),
      ),
  );

it('keeps what was read when the tenant stops', async () => {
  readUntilStopped({
    text: 'Dear tenant',
    pages: [page('read', 1), page('skipped', 2)],
  });
  const onText = vi.fn(() => undefined);
  show(onText);
  addPhoto();
  fireEvent.click(screen.getByText(en.reader.stop));
  await waitFor(() =>
    expect(status()).toHaveTextContent(en.reader.notRead('notice.pdf (p. 2)')),
  );
  expect(onText).toHaveBeenCalledWith('Dear tenant');
  expect(screen.queryByText(en.reader.stop)).not.toBeInTheDocument();
  expect(screen.getByLabelText(en.reader.addPhoto)).toHaveFocus();
});

it('ignores a letter read after the tenant has left', async () => {
  readUntilStopped({ text: 'Dear tenant', pages: [page('read')] });
  const onText = vi.fn();
  const { unmount } = show(onText);
  addPhoto();
  unmount();
  expect(read.mock.calls[0]![2].aborted).toBe(true);
  await act(async () => {});
  expect(onText).not.toHaveBeenCalled();
});

it('reads pasted text, and says how to copy it from a photo', () => {
  const onText = vi.fn(() => 'Found it.');
  show(onText);
  expect(screen.getByText(en.reader.copyTip)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText(en.reader.pasteLabel), {
    target: { value: 'Dear tenant' },
  });
  fireEvent.click(screen.getByText(en.reader.findAnswers));
  expect(onText).toHaveBeenCalledWith('Dear tenant');
  expect(screen.getByText('Found it.')).toBeInTheDocument();
});
