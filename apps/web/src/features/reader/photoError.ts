// Why a photo couldn't be read. Kept apart from readPhoto.ts so the button can
// tell problems apart even when tests replace the reader.

/**
 * - `device`: the reader itself couldn't start on this device (a file didn't
 *   load, or the browser lacks something it needs). Retaking the photo won't
 *   help.
 * - `pdfDevice`: the same, for the PDF reader. A photo may still work.
 * - `unreadable`: the file isn't one this device can open, or has no words
 *   we can make out.
 * - `tooLarge`: the file is too big to open safely here.
 * - `locked`: the PDF needs a password.
 */
export type PhotoProblem =
  'device' | 'pdfDevice' | 'unreadable' | 'tooLarge' | 'locked';

export class PhotoError extends Error {
  readonly problem: PhotoProblem;

  constructor(problem: PhotoProblem, options?: { cause?: unknown }) {
    super(`Photo reader: ${problem}`, options);
    this.name = 'PhotoError';
    this.problem = problem;
  }
}

/** Anything that goes wrong while starting the reader is the device's. */
export const deviceError = (cause: unknown): PhotoError =>
  cause instanceof PhotoError ? cause : new PhotoError('device', { cause });
