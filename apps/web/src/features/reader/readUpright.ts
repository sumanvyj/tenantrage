// Turns a sideways or upside-down page the right way up. straighten() only
// fixes small tilts.

import type { PageText } from './readPhoto.ts';

/** An upright page scores above this, unless it's too faint to read at all. */
const POOR = 50;
/** How much better the page must read before it's turned. */
const MARGIN = 20;

/** A page read the wrong way up gives few words, and unsure ones. */
const score = ({ sureness, words }: PageText) =>
  sureness * Math.min(1, words / 20);

function turned(
  page: HTMLCanvasElement,
  quarters: number,
  scale: number,
): HTMLCanvasElement {
  const [width, height] = [page.width * scale, page.height * scale];
  const onSide = quarters % 2 === 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(onSide ? height : width);
  canvas.height = Math.round(onSide ? width : height);
  const context = canvas.getContext('2d')!;
  context.translate(canvas.width / 2, canvas.height / 2);
  context.rotate((quarters * Math.PI) / 2);
  context.drawImage(page, -width / 2, -height / 2, width, height);
  return canvas;
}

/**
 * Reads a page. If that goes badly, looks at smaller copies turned each other
 * way, and reads it again the way that looks much better, if one does.
 */
export async function readUpright(
  page: HTMLCanvasElement,
  read: (page: HTMLCanvasElement) => Promise<PageText>,
  turn = turned,
): Promise<PageText> {
  const asIs = await read(page);
  const before = score(asIs);
  if (before >= POOR) return asIs;
  const readTurned = async (quarters: number, scale: number) => {
    const copy = turn(page, quarters, scale);
    const result = await read(copy);
    copy.width = 0;
    return result;
  };
  let best = 0;
  let bestScore = before + MARGIN;
  for (const quarters of [1, 2, 3]) {
    const after = score(await readTurned(quarters, 0.5));
    if (after > bestScore) [best, bestScore] = [quarters, after];
  }
  return best ? readTurned(best, 1) : asIs;
}
