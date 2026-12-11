import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PhotoError } from './photoError.ts';
import {
  MAX_LETTERS,
  MAX_PDF_BYTES,
  MAX_SCANS,
  readLetter,
} from './readLetter.ts';
import { openPdf, type PdfPage } from './readPdf.ts';
import { openPhoto, startReader } from './readPhoto.ts';

vi.mock('./readPdf.ts', () => ({
  isPdf: async (file: File) => file.name.endsWith('.pdf'),
  openPdf: vi.fn(),
}));
vi.mock('./readPhoto.ts', () => ({ openPhoto: vi.fn(), startReader: vi.fn() }));
vi.mock('./straighten.ts', () => ({ straighten: (c: unknown) => c }));

const SCANNED = 'You moved out of the unit.';
/** What the photo reader gives for a page. */
const said = (text: string, sureness = 95) => ({ text, sureness, words: 30 });
const reader = { read: vi.fn(), stop: vi.fn() };
const close = vi.fn();
const canvas = () => document.createElement('canvas');

beforeEach(() => {
  vi.resetAllMocks();
  reader.read.mockResolvedValue(said(SCANNED));
  vi.mocked(startReader).mockResolvedValue(reader);
  vi.mocked(openPhoto).mockImplementation(async () => canvas());
});

const typed = (text: string): PdfPage => ({ text });
const scan = (text = '', partial = false): PdfPage => ({
  text,
  render: async () => ({ canvas: canvas(), partial }),
});
const pdf = (...pages: PdfPage[]) =>
  vi.mocked(openPdf).mockResolvedValue({
    pages: pages.length,
    page: async (n) => pages[n - 1]!,
    close,
  });

const photo = (name = 'a.jpg') => new File(['x'], name);
const PDF = new File(['x'], 'notice.pdf');

const read = (files: File[], controller = new AbortController()) =>
  readLetter(files, () => {}, controller.signal);

const statuses = async (files: File[]) =>
  (await read(files)).pages.map((p) => p.status);

describe('photos', () => {
  it('reads several in order, with one reader', async () => {
    reader.read.mockResolvedValueOnce(said('This is page one.'));
    reader.read.mockResolvedValueOnce(said('This is page two.'));
    const letter = await read([photo('1.jpg'), photo('2.jpg')]);
    expect(letter).toEqual({
      text: 'This is page one.\n\nThis is page two.',
      pages: [
        { file: '1.jpg', status: 'read' },
        { file: '2.jpg', status: 'read' },
      ],
    });
    expect(startReader).toHaveBeenCalledTimes(1);
    expect(reader.stop).toHaveBeenCalledTimes(1);
  });

  it('carries on after one it cannot read', async () => {
    vi.mocked(openPhoto).mockRejectedValueOnce(new PhotoError('tooLarge'));
    vi.mocked(openPhoto).mockRejectedValueOnce(new Error('odd'));
    reader.read.mockResolvedValueOnce(said('~ . |'));
    expect(
      await statuses([photo(), photo('b'), photo('c'), photo('d')]),
    ).toEqual(['tooLarge', 'unreadable', 'unreadable', 'read']);
  });

  it('says the device is the problem when the reader will not start', async () => {
    vi.mocked(startReader).mockRejectedValue(new PhotoError('device'));
    expect(await statuses([photo(), photo('b')])).toEqual(['device', 'device']);
    expect(startReader).toHaveBeenCalledTimes(1);
  });

  it('tells apart photos with the same name', async () => {
    const { pages } = await read([photo('image.jpg'), photo('image.jpg')]);
    expect(pages.map((p) => p.file)).toEqual([
      'image.jpg (1)',
      'image.jpg (2)',
    ]);
  });
});

it('names pages it was not sure of, but keeps their text', async () => {
  reader.read.mockResolvedValue(said(SCANNED, 70));
  const letter = await read([photo()]);
  expect(letter.pages).toEqual([{ file: 'a.jpg', status: 'hard' }]);
  expect(letter.text).toBe(SCANNED);
  // Typed text is sure, whatever else is on the page.
  pdf(scan('Example Office'));
  expect(await statuses([PDF])).toEqual(['read']);
});

describe('PDFs', () => {
  it('never starts the photo reader for typed pages, in any language', async () => {
    pdf(typed('驅逐通知'), typed('Page two'));
    const letter = await read([PDF]);
    expect(letter.text).toBe('驅逐通知\n\nPage two');
    expect(letter.pages).toEqual([
      { file: 'notice.pdf', page: 1, status: 'read' },
      { file: 'notice.pdf', page: 2, status: 'read' },
    ]);
    expect(startReader).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
  });

  it('keeps a typed header and the scan under it', async () => {
    pdf(scan('Example Office'));
    const letter = await read([PDF]);
    expect(letter.text).toBe(`Example Office\n\n${SCANNED}`);
    expect(letter.pages).toEqual([{ file: 'notice.pdf', status: 'read' }]);
  });

  it('says when part of a page could not be opened', async () => {
    pdf(scan('Example Office', true));
    expect(await statuses([PDF])).toEqual(['partial']);
    reader.read.mockResolvedValue(said(''));
    pdf(scan('', true));
    expect(await statuses([PDF])).toEqual(['unreadable']);
  });

  it('keeps a page that has only a little text', async () => {
    reader.read.mockResolvedValue(said(''));
    pdf(scan('Jordan Sample'));
    expect(await read([PDF])).toMatchObject({
      text: 'Jordan Sample',
      pages: [{ status: 'read' }],
    });
  });

  it.each(['locked', 'pdfDevice', 'unreadable'] as const)(
    'reads the other files when a PDF is %s',
    async (problem) => {
      vi.mocked(openPdf).mockRejectedValue(new PhotoError(problem));
      expect(await statuses([PDF, photo()])).toEqual([problem, 'read']);
    },
  );

  it('does not open a huge file', async () => {
    const huge = new File(['x'], 'big.pdf');
    Object.defineProperty(huge, 'size', { value: MAX_PDF_BYTES + 1 });
    expect(await statuses([huge])).toEqual(['tooLarge']);
    expect(openPdf).not.toHaveBeenCalled();
  });
});

describe('limits', () => {
  it('stops scanning after the limit, but still takes typed pages', async () => {
    pdf(...Array.from({ length: MAX_SCANS + 1 }, () => scan()), typed('End'));
    const letter = await read([PDF]);
    expect(reader.read).toHaveBeenCalledTimes(MAX_SCANS);
    expect(letter.pages.slice(-2).map((p) => p.status)).toEqual([
      'skipped',
      'read',
    ]);
    expect(letter.text).toMatch(/End$/);
  });

  it('stops once it has enough text', async () => {
    pdf(typed('x'.repeat(MAX_LETTERS)), typed('more'));
    expect(await statuses([PDF, photo()])).toEqual([
      'read',
      'skipped',
      'skipped',
    ]);
  });

  it('keeps what was read when stopped', async () => {
    const controller = new AbortController();
    reader.read.mockResolvedValueOnce(said(SCANNED));
    reader.read.mockImplementationOnce(async () => {
      controller.abort();
      throw new Error('aborted');
    });
    const files = [photo('1'), photo('2'), photo('3')];
    const letter = await read(files, controller);
    expect(letter.text).toBe(SCANNED);
    expect(letter.pages.map((p) => p.status)).toEqual([
      'read',
      'skipped',
      'skipped',
    ]);
    expect(reader.stop).toHaveBeenCalled();
  });
});

it('counts pages as PDFs are opened', async () => {
  pdf(typed('a'), typed('b'));
  reader.read.mockImplementation(async (_canvas, onPercent) => {
    onPercent(50);
    return said(SCANNED);
  });
  const progress = vi.fn();
  await readLetter([photo(), PDF], progress, new AbortController().signal);
  expect(progress.mock.calls.map(([p]) => p)).toEqual([
    { page: 1, pages: 2 },
    { page: 1, pages: 2, percent: 50 },
    { page: 2, pages: 3 },
    { page: 3, pages: 3 },
  ]);
});
