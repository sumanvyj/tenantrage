import { existsSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PhotoError } from './photoError.ts';
import type { Reader } from './readPhoto.ts';

// jsdom has no canvas; the straightening itself is not under test here.
vi.mock('./straighten.ts', () => ({
  PAGE_SIZE: 2400,
  straighten: () => document.createElement('canvas'),
}));

// Vitest runs from apps/web.
const ocr = `${process.cwd()}/public/ocr`;

type ReadPhoto = typeof import('./readPhoto.ts');

/** A fresh copy of the module, so its caches don't leak between tests. */
async function load(): Promise<ReadPhoto> {
  vi.resetModules();
  return import('./readPhoto.ts');
}

const bitmap = () => ({ width: 10, height: 10, close: vi.fn() });

class FakeImageData {
  data: Uint8ClampedArray;
  constructor(
    readonly width: number,
    readonly height: number,
  ) {
    this.data = new Uint8ClampedArray(0);
  }
}

/** Scripts the page "loads": name → what loading it does. */
let scripts: Record<string, (() => void) | 'fail'>;

beforeEach(() => {
  scripts = {};
  vi.spyOn(document.head, 'append').mockImplementation((...nodes) => {
    for (const node of nodes) {
      const script = node as HTMLScriptElement;
      const name = script.src.split('/').pop()!;
      const action = scripts[name];
      queueMicrotask(() => {
        if (!action || action === 'fail') {
          script.onerror?.(new Event('error'));
        } else {
          action();
          script.onload?.(new Event('load'));
        }
      });
    }
  });
  vi.stubGlobal('ImageData', FakeImageData);
  vi.stubGlobal('Worker', class {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  delete (window as { libheif?: unknown }).libheif;
  delete (window as { Tesseract?: unknown }).Tesseract;
});

const jpeg = () =>
  new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0])], 'letter.jpg', {
    type: 'image/jpeg',
  });

/** An iPhone photo's first bytes: an 'ftyp' box with HEIF brands. */
const heicBytes = () => {
  const head = new Uint8Array(32);
  new DataView(head.buffer).setUint32(0, 28);
  head.set(
    [...'ftypheic'].map((c) => c.charCodeAt(0)),
    4,
  );
  head.set(
    [...'mif1heic'].map((c) => c.charCodeAt(0)),
    16,
  );
  return head;
};

describe('decodePhoto', () => {
  it('opens a JPEG without the rotation option when the browser rejects it, never via HEIC', async () => {
    const { decodePhoto } = await load();
    const image = bitmap();
    const open = vi.fn((_: Blob, options?: ImageBitmapOptions) =>
      options
        ? Promise.reject(new TypeError('bad imageOrientation'))
        : Promise.resolve(image),
    );
    vi.stubGlobal('createImageBitmap', open);
    const heic = vi.fn();
    await expect(decodePhoto(jpeg(), heic)).resolves.toBe(image);
    expect(open).toHaveBeenCalledTimes(2);
    expect(heic).not.toHaveBeenCalled();
  });

  it('calls a file the browser cannot open unreadable without loading the HEIC decoder', async () => {
    const { decodePhoto } = await load();
    vi.stubGlobal('createImageBitmap', () => Promise.reject(new Error('no')));
    const heic = vi.fn();
    const error = await decodePhoto(jpeg(), heic).catch((e: unknown) => e);
    expect((error as PhotoError).problem).toBe('unreadable');
    expect(heic).not.toHaveBeenCalled();
    expect(document.head.append).not.toHaveBeenCalled();
  });

  it('uses the HEIC decoder for HEIC files the browser cannot open', async () => {
    const { decodePhoto } = await load();
    vi.stubGlobal('createImageBitmap', () => Promise.reject(new Error('no')));
    const image = bitmap();
    const heic = vi.fn(() => Promise.resolve(image as unknown as ImageBitmap));
    // A misnamed iPhone photo is still recognised by its first bytes.
    for (const photo of [
      new File(['x'], 'IMG_1.HEIC'),
      new File(['x'], 'photo', { type: 'image/heif' }),
      new File([heicBytes()], 'photo.jpg', { type: 'image/jpeg' }),
    ]) {
      heic.mockClear();
      await expect(decodePhoto(photo, heic)).resolves.toBe(image);
      expect(heic).toHaveBeenCalledWith(photo);
    }
  });

  it('lets the browser open a HEIC itself when it can (Safari)', async () => {
    const { decodePhoto } = await load();
    const image = bitmap();
    vi.stubGlobal('createImageBitmap', () => Promise.resolve(image));
    const heic = vi.fn();
    await decodePhoto(new File([heicBytes()], 'IMG_1.HEIC'), heic);
    expect(heic).not.toHaveBeenCalled();
  });
});

describe('isHeif', () => {
  it('does not mistake other files for HEIC', async () => {
    const { isHeif } = await load();
    expect(await isHeif(jpeg())).toBe(false);
    expect(await isHeif(new Blob([]))).toBe(false);
    // An MP4 video also starts with 'ftyp', but with other brands.
    const mp4 = heicBytes();
    mp4.set(
      [...'isom\0\0\0\0isomavc1'].map((c) => c.charCodeAt(0)),
      8,
    );
    expect(await isHeif(new Blob([mp4]))).toBe(false);
    expect(await isHeif(new Blob([heicBytes()]))).toBe(true);
  });
});

/** A stand-in for libheif-js, recording what it was asked to do. */
function fakeLibheif(width: number, height: number) {
  const calls = { started: 0, freedImages: 0, freedContexts: 0, displayed: 0 };
  const factory = () => {
    calls.started++;
    return {
      HeifDecoder: class {
        decoder: number | null = null;
        decode() {
          this.decoder = 42;
          return [
            {
              get_width: () => width,
              get_height: () => height,
              is_primary: () => true,
              display(target: ImageData, done: (r: ImageData) => void) {
                calls.displayed++;
                setTimeout(() => done(target), 0);
              },
              free: () => calls.freedImages++,
            },
          ];
        }
      },
      heif_context_free: () => calls.freedContexts++,
    };
  };
  scripts['libheif-bundle.js'] = () => {
    (window as { libheif?: unknown }).libheif = factory;
  };
  return calls;
}

describe('HEIC decoding', () => {
  const heicPhoto = () =>
    new File([heicBytes()], 'IMG_1.HEIC', { type: 'image/heic' });

  /** The browser opens decoded pixels but not the HEIC file itself. */
  const browser = () => {
    const open = vi.fn((source: unknown, options?: ImageBitmapOptions) =>
      source instanceof Blob
        ? Promise.reject(new Error('no'))
        : Promise.resolve({ ...bitmap(), options }),
    );
    vi.stubGlobal('createImageBitmap', open);
    return open;
  };

  it('starts the decoder once and frees what each photo used', async () => {
    const { decodePhoto } = await load();
    const open = browser();
    const calls = fakeLibheif(4032, 3024);
    await decodePhoto(heicPhoto());
    await decodePhoto(heicPhoto());
    expect(calls).toEqual({
      started: 1,
      freedImages: 2,
      freedContexts: 2,
      displayed: 2,
    });
    // Shrunk to the reader's page size straight away.
    expect(open).toHaveBeenLastCalledWith(expect.any(FakeImageData), {
      resizeWidth: 2400,
      resizeHeight: 1800,
      resizeQuality: 'high',
    });
  });

  it('turns away a huge photo before decoding it, and still frees it', async () => {
    const { decodePhoto, MAX_HEIC_PIXELS } = await load();
    browser();
    const calls = fakeLibheif(6016, 6016);
    expect(6016 * 6016).toBeGreaterThan(MAX_HEIC_PIXELS);
    const error = await decodePhoto(heicPhoto()).catch((e: unknown) => e);
    expect((error as PhotoError).problem).toBe('tooLarge');
    expect(calls.displayed).toBe(0);
    expect(calls.freedImages).toBe(1);
    expect(calls.freedContexts).toBe(1);
  });

  it('still opens a 24-megapixel iPhone photo', async () => {
    const { decodePhoto } = await load();
    browser();
    const calls = fakeLibheif(5712, 4284);
    await decodePhoto(heicPhoto());
    expect(calls.displayed).toBe(1);
  });

  it("blames the device, not the photo, when the decoder won't load", async () => {
    const { decodePhoto } = await load();
    browser();
    scripts['libheif-bundle.js'] = 'fail';
    const error = await decodePhoto(heicPhoto()).catch((e: unknown) => e);
    expect((error as PhotoError).problem).toBe('device');
  });
});

describe('coreFile', () => {
  it('picks the SIMD core only where SIMD works', async () => {
    const { coreFile } = await load();
    const validate = vi.spyOn(WebAssembly, 'validate');
    validate.mockReturnValue(true);
    expect(coreFile()).toBe('tesseract-core-simd-lstm.wasm.js');
    validate.mockReturnValue(false);
    expect(coreFile()).toBe('tesseract-core-lstm.wasm.js');
  });

  it('is served with the app', () => {
    for (const name of [
      'tesseract-core-simd-lstm.wasm.js',
      'tesseract-core-lstm.wasm.js',
    ]) {
      expect(existsSync(`${ocr}/${name}`), name).toBe(true);
    }
  });
});

describe('startReader', () => {
  const worker = {
    recognize: vi.fn(() =>
      Promise.resolve({
        data: {
          text: 'Dear tenant',
          words: [
            { text: 'Dear', confidence: 90 },
            { text: 'tenant', confidence: 80 },
            { text: '~', confidence: 5 },
          ],
        },
      }),
    ),
    terminate: vi.fn(() => Promise.resolve()),
  };

  const tesseract = (createWorker: (...args: unknown[]) => Promise<unknown>) =>
    (scripts['tesseract.min.js'] = () => {
      (window as { Tesseract?: unknown }).Tesseract = { createWorker };
    });

  const read = (reader: Reader, signal = new AbortController().signal) =>
    reader.read(document.createElement('canvas'), () => {}, signal);

  beforeEach(() => {
    vi.stubGlobal('createImageBitmap', () => Promise.resolve(bitmap()));
  });

  it('loads every file from this site, with the core this device can run', async () => {
    const { startReader } = await load();
    vi.spyOn(WebAssembly, 'validate').mockReturnValue(false);
    const createWorker = vi.fn(() => Promise.resolve(worker));
    tesseract(createWorker);
    const reader = await startReader();
    await expect(read(reader)).resolves.toEqual({
      text: 'Dear tenant',
      sureness: 85,
      words: 2,
    });
    const options = (
      createWorker.mock.calls[0] as unknown as [
        string,
        number,
        Record<string, unknown>,
      ]
    )[2];
    expect(options.corePath).toMatch(/\/ocr\/tesseract-core-lstm\.wasm\.js$/);
    for (const key of ['workerPath', 'corePath', 'langPath']) {
      expect(new URL(String(options[key])).origin).toBe(window.location.origin);
    }
    expect(options.workerBlobURL).toBe(false);
    const scriptOrigins = vi
      .mocked(document.head.append)
      .mock.calls.flat()
      .map((s) => new URL((s as HTMLScriptElement).src).origin);
    expect(new Set(scriptOrigins)).toEqual(new Set([window.location.origin]));
  });

  it.each([
    ['the library does not load', () => (scripts['tesseract.min.js'] = 'fail')],
    [
      'the worker does not start',
      () => tesseract(() => Promise.reject('Failed to load TesseractCore')),
    ],
    [
      'the browser has no WebAssembly',
      () => {
        tesseract(() => Promise.resolve(worker));
        vi.stubGlobal('WebAssembly', undefined);
      },
    ],
  ])('blames the device when %s', async (_, setUp) => {
    const { startReader } = await load();
    setUp();
    const error = await startReader().catch((e: unknown) => e);
    expect((error as PhotoError).problem).toBe('device');
  });

  it('stops waiting for a page when told to', async () => {
    const { startReader } = await load();
    tesseract(() =>
      Promise.resolve({ ...worker, recognize: () => new Promise(() => {}) }),
    );
    const reader = await startReader();
    const controller = new AbortController();
    const reading = read(reader, controller.signal);
    controller.abort();
    await expect(reading).rejects.toThrow();
    await reader.stop();
    expect(worker.terminate).toHaveBeenCalled();
  });
});
