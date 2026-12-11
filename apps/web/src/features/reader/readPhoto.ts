// Reads text from a photo on this device. The reader's own files are served
// with the app (public/ocr), so neither the photo nor its text is ever sent,
// and nothing is fetched from anywhere else.

import { deviceError, PhotoError } from './photoError.ts';
import { PAGE_SIZE, straighten } from './straighten.ts';

interface Word {
  text: string;
  /** From 0 to 100. */
  confidence: number;
}

interface Worker {
  recognize(
    image: HTMLCanvasElement,
    options: Record<string, never>,
    output: Record<string, boolean>,
  ): Promise<{ data: { text: string; words: Word[] } }>;
  terminate(): Promise<unknown>;
}

interface Tesseract {
  createWorker(
    lang: string,
    mode: number,
    options: Record<string, unknown>,
  ): Promise<Worker>;
}

const base = () =>
  new URL(`${import.meta.env.BASE_URL}ocr/`, document.baseURI).href;

const loading = new Map<string, Promise<void>>();

function loadScript(name: string): Promise<void> {
  let script = loading.get(name);
  if (!script) {
    script = new Promise((resolve, reject) => {
      const element = document.createElement('script');
      element.src = base() + name;
      element.onload = () => resolve();
      element.onerror = () => {
        loading.delete(name);
        reject(new Error(`${name} did not load.`));
      };
      document.head.append(element);
    });
    loading.set(name, script);
  }
  return script;
}

async function loadLibrary(): Promise<Tesseract> {
  await loadScript('tesseract.min.js');
  const { Tesseract } = window as unknown as { Tesseract?: Tesseract };
  if (!Tesseract) throw new Error('tesseract.min.js did not start.');
  return Tesseract;
}

// The smallest module that uses a SIMD instruction: the same probe the
// Tesseract worker uses (wasm-feature-detect) to choose its own core.
const SIMD_PROBE = new Uint8Array([
  0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8,
  0, 65, 0, 253, 15, 253, 98, 11,
]);

/**
 * The Tesseract core this browser can run. Both are served from public/ocr;
 * we name the file ourselves so the worker never falls back to a CDN.
 */
export function coreFile(): string {
  let simd = false;
  try {
    simd = WebAssembly.validate(SIMD_PROBE);
  } catch {
    // An old engine that can't even check: use the plain core.
  }
  return simd
    ? 'tesseract-core-simd-lstm.wasm.js'
    : 'tesseract-core-lstm.wasm.js';
}

interface HeifImage {
  get_width(): number;
  get_height(): number;
  is_primary?(): boolean;
  display(target: ImageData, done: (result: ImageData | null) => void): void;
  free(): void;
}

interface Heif {
  HeifDecoder: new () => {
    decoder: number | null;
    decode(file: ArrayBuffer): HeifImage[];
  };
  heif_context_free(context: number): void;
}

/**
 * The most pixels we'll decode from a HEIC photo. Decoding needs about
 * 8 bytes a pixel at once (the decoder's copy and ours), so this keeps a
 * 24-megapixel iPhone photo (5712 × 4284) under about 200 MB while turning
 * away anything much bigger before it can exhaust a phone's memory.
 */
export const MAX_HEIC_PIXELS = 25_000_000;

// One decoder for the whole visit. Each start builds a new WebAssembly
// module, so starting it per photo would pile them up.
let heif: Promise<Heif> | undefined;

function loadHeif(): Promise<Heif> {
  if (!heif) {
    const loaded = loadScript('libheif-bundle.js').then(() => {
      const { libheif } = window as unknown as {
        libheif?: Heif | (() => Heif);
      };
      if (!libheif) throw new Error('libheif-bundle.js did not start.');
      return typeof libheif === 'function' ? libheif() : libheif;
    });
    heif = loaded;
    // Let a later photo try again after a failed load.
    loaded.catch(() => {
      if (heif === loaded) heif = undefined;
    });
  }
  return heif;
}

const HEIF_TYPE = /^image\/hei[cf](-sequence)?$/i;
const HEIF_NAME = /\.hei[cf]$/i;
const HEIF_BRANDS = new Set([
  'heic',
  'heix',
  'heim',
  'heis',
  'hevc',
  'hevx',
  'mif1',
  'msf1',
]);

/** Whether a file is HEIC/HEIF, by its type, its name or its first bytes. */
export async function isHeif(photo: Blob): Promise<boolean> {
  if (HEIF_TYPE.test(photo.type)) return true;
  if (photo instanceof File && HEIF_NAME.test(photo.name)) return true;
  // An ISO media file starts with an 'ftyp' box listing its brands.
  const head = new Uint8Array(await photo.slice(0, 64).arrayBuffer());
  const text = (from: number) =>
    String.fromCharCode(...head.subarray(from, from + 4));
  if (head.length < 16 || text(4) !== 'ftyp') return false;
  const end = Math.min(head.length, new DataView(head.buffer).getUint32(0));
  if (HEIF_BRANDS.has(text(8))) return true;
  for (let at = 16; at + 4 <= end; at += 4) {
    if (HEIF_BRANDS.has(text(at))) return true;
  }
  return false;
}

/** Shrinks decoded pixels to the size the reader uses, when the browser can. */
async function toBitmap(pixels: ImageData): Promise<ImageBitmap> {
  const scale = Math.min(1, PAGE_SIZE / Math.max(pixels.width, pixels.height));
  if (scale < 1) {
    try {
      return await createImageBitmap(pixels, {
        resizeWidth: Math.round(pixels.width * scale),
        resizeHeight: Math.round(pixels.height * scale),
        resizeQuality: 'high',
      });
    } catch {
      // Older browsers can't resize here; straighten() shrinks it later.
    }
  }
  return createImageBitmap(pixels);
}

/** iPhone photos (HEIC), which only Safari can open by itself. */
async function openHeic(photo: Blob): Promise<ImageBitmap> {
  let module: Heif;
  try {
    module = await loadHeif();
  } catch (cause) {
    throw deviceError(cause);
  }
  const decoder = new module.HeifDecoder();
  let images: HeifImage[] = [];
  try {
    images = decoder.decode(await photo.arrayBuffer());
    const image = images.find((i) => i.is_primary?.()) ?? images[0];
    if (!image) throw new PhotoError('unreadable');
    const [width, height] = [image.get_width(), image.get_height()];
    if (!(width > 0 && height > 0)) throw new PhotoError('unreadable');
    // Checked before anything full-size is allocated.
    if (width * height > MAX_HEIC_PIXELS) throw new PhotoError('tooLarge');
    const pixels = await new Promise<ImageData>((resolve, reject) =>
      image.display(new ImageData(width, height), (result) =>
        result ? resolve(result) : reject(new PhotoError('unreadable')),
      ),
    );
    return await toBitmap(pixels);
  } finally {
    for (const image of images) image.free();
    if (decoder.decoder) module.heif_context_free(decoder.decoder);
    decoder.decoder = null;
  }
}

/**
 * Opens a photo as upright pixels. Asking the browser to follow the photo's
 * own rotation fails outright on some browsers (Safari before 17, Firefox
 * before 117), so we ask again plainly before treating it as HEIC. Those
 * browsers may then show a sideways photo the wrong way round; straighten()
 * only fixes small tilts, so the tenant would need to retake it upright.
 */
export async function decodePhoto(
  photo: Blob,
  heic: (photo: Blob) => Promise<ImageBitmap> = openHeic,
): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(photo, { imageOrientation: 'from-image' });
  } catch {
    // Unsupported option, or a format the browser can't open.
  }
  try {
    return await createImageBitmap(photo);
  } catch {
    // A format the browser can't open.
  }
  if (await isHeif(photo)) return heic(photo);
  throw new PhotoError('unreadable');
}

/** A photo as a flat, upright page. */
export async function openPhoto(photo: Blob): Promise<HTMLCanvasElement> {
  const image = await decodePhoto(photo);
  try {
    return straighten(image);
  } finally {
    image.close();
  }
}

/** Whether this browser has what the reader needs at all. */
function supported(): boolean {
  return (
    typeof WebAssembly === 'object' &&
    typeof window.Worker === 'function' &&
    typeof createImageBitmap === 'function'
  );
}

export interface PageText {
  text: string;
  /** How sure the reader is of its words, on average, from 0 to 100. */
  sureness: number;
  words: number;
}

export interface Reader {
  /** Reads a page's text. Fails if the signal aborts. */
  read(
    page: HTMLCanvasElement,
    onProgress: (percent: number) => void,
    signal: AbortSignal,
  ): Promise<PageText>;
  stop(): Promise<void>;
}

/** Starts the reader, for any number of pages. Fails with a PhotoError. */
export async function startReader(): Promise<Reader> {
  if (!supported()) throw new PhotoError('device');
  let progress: (percent: number) => void = () => {};
  let worker: Worker;
  try {
    const tesseract = await loadLibrary();
    worker = await tesseract.createWorker('eng', 1, {
      workerPath: `${base()}worker.min.js`,
      // A full file name, so the worker uses it as is and never looks
      // elsewhere.
      corePath: `${base()}${coreFile()}`,
      langPath: base().replace(/\/$/, ''),
      workerBlobURL: false,
      cacheMethod: 'none',
      logger: (m: { status: string; progress: number }) => {
        if (m.status === 'recognizing text') {
          progress(Math.round(m.progress * 100));
        }
      },
    });
  } catch (cause) {
    throw deviceError(cause);
  }
  return {
    async read(page, onProgress, signal) {
      signal.throwIfAborted();
      progress = onProgress;
      // A page can't be stopped partway, so stop waiting for it. stop() then
      // ends the worker.
      const stopped = new Promise<never>((_, reject) => {
        signal.addEventListener('abort', () => reject(signal.reason), {
          once: true,
        });
      });
      const output = { text: true, blocks: true, hocr: false, tsv: false };
      const reading = worker.recognize(page, {}, output);
      const { text, words } = (await Promise.race([reading, stopped])).data;
      // Specks get read as short words.
      const real = words.filter((w) => w.text.length > 2);
      const total = real.reduce((sum, w) => sum + w.confidence, 0);
      return {
        text,
        sureness: total / (real.length || 1),
        words: real.length,
      };
    },
    async stop() {
      await worker.terminate();
    },
  };
}
