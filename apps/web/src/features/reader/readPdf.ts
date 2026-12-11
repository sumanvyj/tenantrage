// Opens a PDF on this device with pdf.js, which loads only when a tenant picks
// a PDF. Its worker and image decoders are served with the app.

import jbig2 from 'pdfjs-dist/wasm/jbig2.wasm?url';
import openjpeg from 'pdfjs-dist/wasm/openjpeg.wasm?url';
import worker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';
import type { PDFPageProxy } from 'pdfjs-dist';
import { PhotoError } from './photoError.ts';
import { PAGE_SIZE } from './straighten.ts';

export interface PdfPage {
  /** The page's own text. Empty for a scan. */
  text: string;
  /** Draws the page when its text may not be all of it. */
  render?: () => Promise<{
    canvas: HTMLCanvasElement;
    /** Part of the page couldn't be drawn. */
    partial: boolean;
  }>;
}

export interface Pdf {
  pages: number;
  /** Each page is freed when the next is asked for. */
  page(number: number): Promise<PdfPage>;
  close(): Promise<void>;
}

/** With fewer letters than this, a page may be a scan under a typed header. */
const ENOUGH_LETTERS = 200;
/** An image this many pixels on a side may be a scan of the page. */
const SCAN_PIXELS = 1000;

/** Whether a file is a PDF, by its type, its name or its first bytes. */
export async function isPdf(file: File): Promise<boolean> {
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) return true;
  return (await file.slice(0, 1024).text()).includes('%PDF-');
}

/** Gives pdf.js the decoders for the image formats scanners use. */
class Decoders {
  async fetch({ filename }: { filename: string }): Promise<Uint8Array> {
    const url = { 'jbig2.wasm': jbig2, 'openjpeg.wasm': openjpeg }[filename];
    if (!url) throw new Error('Not bundled.');
    const response = await fetch(url);
    if (!response.ok) throw new Error('Did not load.');
    return new Uint8Array(await response.arrayBuffer());
  }
}

async function loadPdfJs() {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = worker;
  return pdfjs;
}

type PdfJs = Awaited<ReturnType<typeof loadPdfJs>>;

/** The page's own text, with a blank line wherever the page leaves a gap. */
async function textOf(page: PDFPageProxy): Promise<string> {
  const { items } = await page.getTextContent();
  let text = '';
  let last: { y: number; height: number } | undefined;
  for (const item of items) {
    if (!('str' in item)) continue;
    if (item.str.trim()) {
      const y = item.transform[5] as number;
      const gap = last ? Math.abs(last.y - y) : 0;
      if (last && gap > 1.7 * Math.max(last.height, item.height))
        text += '\n\n';
      last = { y, height: item.height };
    }
    text += item.str + (item.hasEOL ? '\n' : '');
  }
  return text.trim();
}

/** The page's images that could be a scan, as pdf.js's names for them. */
async function scansOn(page: PDFPageProxy, { OPS }: PdfJs): Promise<string[]> {
  const { fnArray, argsArray } = await page.getOperatorList();
  const scans: string[] = [];
  fnArray.forEach((fn, i) => {
    const args = argsArray[i] as unknown[];
    let image: { id?: string; width?: number; height?: number } | undefined;
    if (fn === OPS.paintImageXObject) {
      const [id, width, height] = args as [string, number, number];
      image = { id, width, height };
    } else if (
      fn === OPS.paintImageMaskXObject ||
      fn === OPS.paintInlineImageXObject
    ) {
      image = args[0] as typeof image;
    }
    if (Math.max(image?.width ?? 0, image?.height ?? 0) >= SCAN_PIXELS)
      scans.push(image?.id ?? '');
  });
  return scans;
}

/** Whether pdf.js couldn't open an image. It leaves the space blank. */
function failed(page: PDFPageProxy, id: string): boolean {
  const images = id.startsWith('g_') ? page.commonObjs : page.objs;
  return images.has(id) && !images.get(id);
}

async function draw(page: PDFPageProxy): Promise<HTMLCanvasElement> {
  const { width, height } = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({
    scale: PAGE_SIZE / Math.max(width, height),
  });
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  await page.render({ canvas, viewport }).promise;
  return canvas;
}

/** Fails with a PhotoError. pdf.js's own messages are left out of it. */
export async function openPdf(file: File): Promise<Pdf> {
  const pdfjs = await loadPdfJs().catch((cause: unknown) => {
    throw new PhotoError('pdfDevice', { cause });
  });
  const task = pdfjs.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    BinaryDataFactory: Decoders,
  });
  const close = () => task.destroy();
  try {
    const pdf = await task.promise;
    let last: PDFPageProxy | undefined;
    return {
      pages: pdf.numPages,
      async page(number) {
        last?.cleanup();
        const page = (last = await pdf.getPage(number));
        const text = await textOf(page);
        const scans = await scansOn(page, pdfjs);
        const letters = text.match(/\p{L}/gu)?.length ?? 0;
        if (letters >= ENOUGH_LETTERS && scans.length === 0) return { text };
        return {
          text,
          async render() {
            const canvas = await draw(page);
            return { canvas, partial: scans.some((id) => failed(page, id)) };
          },
        };
      },
      close,
    };
  } catch (error) {
    await close();
    const name = error instanceof Error ? error.name : '';
    if (name === 'PasswordException') throw new PhotoError('locked');
    if (name === 'InvalidPDFException') throw new PhotoError('unreadable');
    throw new PhotoError('pdfDevice');
  }
}
