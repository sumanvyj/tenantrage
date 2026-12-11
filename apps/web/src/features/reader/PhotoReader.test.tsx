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
import { PhotoError } from './photoError.ts';
import { PhotoReader } from './PhotoReader.tsx';
import { readPhoto } from './readPhoto.ts';

vi.mock('./readPhoto.ts', () => ({ readPhoto: vi.fn() }));

const read = vi.mocked(readPhoto);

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

it.each([
  [new PhotoError('device'), en.reader.deviceCantRead],
  [new PhotoError('tooLarge'), en.reader.photoTooLarge],
  [new PhotoError('unreadable'), en.reader.readFailed],
  [new Error('recognition failed'), en.reader.readFailed],
])('tells the tenant what went wrong (%s)', async (error, message) => {
  read.mockRejectedValue(error);
  show();
  addPhoto();
  await waitFor(() => expect(status()).toHaveTextContent(message));
  expect(status()).toHaveTextContent(en.reader.copyTip);
});

it('announces progress and keeps focus on the photo button', async () => {
  let finish!: (text: string) => void;
  read.mockImplementation((_, onProgress) => {
    onProgress(40);
    return new Promise((resolve) => (finish = resolve));
  });
  show();
  const input = screen.getByLabelText(en.reader.addPhoto);
  input.focus();
  addPhoto();

  await waitFor(() =>
    expect(status()).toHaveTextContent(en.reader.reading(40)),
  );
  expect(input).not.toBeDisabled();
  expect(input).toHaveAttribute('aria-disabled', 'true');
  expect(input).toHaveFocus();
  expect(input.closest('label')).not.toHaveAttribute('aria-disabled');

  // A second photo is ignored until the first is read.
  addPhoto();
  expect(read).toHaveBeenCalledTimes(1);

  await act(async () => finish('text'));
  expect(status()).toHaveTextContent('');
  expect(input).not.toHaveAttribute('aria-disabled');
});

it('ignores a letter read after the tenant has left', async () => {
  let finish!: (text: string) => void;
  let signal: AbortSignal | undefined;
  read.mockImplementation((_photo, _onProgress, s) => {
    signal = s;
    return new Promise((resolve) => (finish = resolve));
  });
  const onText = vi.fn();
  const { unmount } = show(onText);
  addPhoto();
  unmount();
  expect(signal?.aborted).toBe(true);
  await act(async () => finish('text'));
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
