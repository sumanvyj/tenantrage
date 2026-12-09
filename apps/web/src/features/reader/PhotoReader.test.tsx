import { act, fireEvent, render, screen } from '@testing-library/react';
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

const show = () =>
  render(
    <I18nProvider initialLocale="en">
      <PhotoReader title="Got a letter?" onText={() => undefined} />
    </I18nProvider>,
  );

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
  expect(await screen.findByRole('status')).toHaveTextContent(message);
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

  expect(await screen.findByRole('status')).toHaveTextContent(
    en.reader.reading(40),
  );
  expect(input).not.toBeDisabled();
  expect(input).toHaveAttribute('aria-disabled', 'true');
  expect(input).toHaveFocus();
  expect(input.closest('label')).not.toHaveAttribute('aria-disabled');

  // A second photo is ignored until the first is read.
  addPhoto();
  expect(read).toHaveBeenCalledTimes(1);

  await act(async () => finish('text'));
  expect(screen.getByRole('status')).toHaveTextContent('');
  expect(input).not.toHaveAttribute('aria-disabled');
});
