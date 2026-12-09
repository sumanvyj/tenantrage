// Why a photo couldn't be read. Kept apart from readPhoto.ts so the button can
// tell problems apart even when tests replace the reader.

/**
 * - `device`: the reader itself couldn't start on this device (a file didn't
 *   load, or the browser lacks something it needs). Retaking the photo won't
 *   help.
 * - `unreadable`: the file isn't a photo this device can open.
 * - `tooLarge`: the photo has too many pixels to open safely here.
 */
export type PhotoProblem = 'device' | 'unreadable' | 'tooLarge';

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
