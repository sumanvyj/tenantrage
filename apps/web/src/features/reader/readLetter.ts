// Reads a landlord's letter, however it was added: photos, PDFs, or several
// of either. It all happens on this device. See readPhoto.ts and readPdf.ts.

import { PhotoError, type PhotoProblem } from './photoError.ts';
import { isPdf, openPdf, type Pdf } from './readPdf.ts';
import {
  openPhoto,
  startReader,
  type PageText,
  type Reader,
} from './readPhoto.ts';
import { readUpright } from './readUpright.ts';
import { straighten } from './straighten.ts';

export interface PageResult {
  /** Shown to the tenant only. Never put in an Error, which can be reported. */
  file: string;
  /** Which page of a PDF, from 1, when it has several. */
  page?: number;
  /**
   * - `hard`: read, but the reader wasn't sure of it.
   * - `partial`: some of the page couldn't be opened.
   * - `skipped`: past a limit, or the tenant stopped.
   */
  status: 'read' | 'hard' | 'partial' | 'skipped' | PhotoProblem;
}

export interface LetterRead {
  text: string;
  pages: PageResult[];
}

export interface Progress {
  page: number;
  /** Grows as PDFs are opened. */
  pages: number;
  /** How far through this page, if it's being read like a photo. */
  percent?: number;
}

export const MAX_PDF_BYTES = 20_000_000;
/** The most pages to read like photos in one go. Each takes a few seconds. */
export const MAX_SCANS = 15;
export const MAX_LETTERS = 60_000;

/** A page the reader is less sure of than this was hard to read. */
const HARD = 85;

/** Whether a scan gave words, and not the specks of a blank or blurred page. */
const hasWords = (text: string) => /[a-z]{3,} [a-z]{2,} [a-z]{2,}/i.test(text);

const problemOf = (error: unknown): PhotoProblem =>
  error instanceof PhotoError ? error.problem : 'unreadable';

/** Tells photos that share a name apart, as they do from an iPhone's camera. */
function fileNames(files: File[]): string[] {
  const names = files.map((f) => f.name);
  return names.map((name, i) => {
    if (names.indexOf(name) === names.lastIndexOf(name)) return name;
    return `${name} (${names.slice(0, i + 1).filter((n) => n === name).length})`;
  });
}

/**
 * Reads pages one at a time, so a phone holds only one in memory. A page that
 * can't be read doesn't stop the rest. Aborting does, and keeps what was read.
 */
export async function readLetter(
  files: File[],
  onProgress: (progress: Progress) => void,
  signal: AbortSignal,
): Promise<LetterRead> {
  const names = fileNames(files);
  const pages: PageResult[] = [];
  const texts: string[] = [];
  let letters = 0;
  let scans = 0;
  let total = files.length;
  // Started for the first page that needs it: a typed PDF doesn't.
  let reader: Promise<Reader> | undefined;

  const done = () => signal.aborted || letters >= MAX_LETTERS;

  const keep = (text: string) => {
    if (!text) return;
    texts.push(text);
    letters += text.length;
  };

  /** Reads a page like a photo. Its text is empty if it has no words on it. */
  const scan = async (canvas: HTMLCanvasElement): Promise<PageText> => {
    const page = pages.length + 1;
    reader ??= startReader();
    const { read } = await reader;
    const { text, ...rest } = await readUpright(canvas, (turned) =>
      read(
        turned,
        (percent) => onProgress({ page, pages: total, percent }),
        signal,
      ),
    );
    // Safari frees a canvas's memory only when it's emptied.
    canvas.width = 0;
    return { text: hasWords(text) ? text.trim() : '', ...rest };
  };

  const readPhotoPage = async (file: File): Promise<PageResult['status']> => {
    if (scans >= MAX_SCANS) return 'skipped';
    scans++;
    const { text, sureness } = await scan(await openPhoto(file));
    keep(text);
    if (!text) return 'unreadable';
    return sureness < HARD ? 'hard' : 'read';
  };

  const readPdfPage = async (
    pdf: Pdf,
    number: number,
  ): Promise<PageResult['status']> => {
    const { text, render } = await pdf.page(number);
    keep(text);
    if (!render) return 'read';
    if (scans >= MAX_SCANS) return 'skipped';
    scans++;
    const { canvas, partial } = await render();
    const scanned = await scan(straighten(canvas));
    keep(scanned.text);
    if (!text && !scanned.text) return 'unreadable';
    if (partial) return 'partial';
    return !text && scanned.sureness < HARD ? 'hard' : 'read';
  };

  const readPage = async (
    page: Omit<PageResult, 'status'>,
    read: () => Promise<PageResult['status']>,
  ) => {
    onProgress({ page: pages.length + 1, pages: total });
    let status: PageResult['status'] = 'skipped';
    try {
      if (!done()) status = await read();
    } catch (error) {
      if (!signal.aborted) status = problemOf(error);
    }
    pages.push({ ...page, status });
  };

  try {
    for (const [i, file] of files.entries()) {
      const name = names[i]!;
      let pdf: Pdf | undefined;
      try {
        if (!done() && (await isPdf(file))) {
          if (file.size > MAX_PDF_BYTES) throw new PhotoError('tooLarge');
          pdf = await openPdf(file);
        }
      } catch (error) {
        pages.push({ file: name, status: problemOf(error) });
        continue;
      }
      if (!pdf) {
        await readPage({ file: name }, () => readPhotoPage(file));
        continue;
      }
      try {
        total += pdf.pages - 1;
        for (let n = 1; n <= pdf.pages; n++) {
          const page = pdf.pages > 1 ? n : undefined;
          await readPage({ file: name, page }, () => readPdfPage(pdf, n));
        }
      } finally {
        await pdf.close();
      }
    }
  } finally {
    await (await reader?.catch(() => undefined))?.stop();
  }
  return { text: texts.join('\n\n'), pages };
}
