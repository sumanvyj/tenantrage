import { expect, it, vi } from 'vitest';
import { readUpright } from './readUpright.ts';

/** Reads a page whose sureness at each quarter turn is given. */
async function read(sureness: number[], words = 40) {
  const turnOf = new Map<HTMLCanvasElement, number>();
  const canvas = (quarters: number) => {
    const made = document.createElement('canvas');
    turnOf.set(made, quarters);
    return made;
  };
  const reads = vi.fn(async (page: HTMLCanvasElement) => {
    const quarters = turnOf.get(page)!;
    return { text: `turn ${quarters}`, sureness: sureness[quarters]!, words };
  });
  const { text } = await readUpright(canvas(0), reads, (_, q) => canvas(q));
  return { text, reads: reads.mock.calls.length };
}

it('reads an upright page once', async () => {
  expect(await read([70, 99, 99, 99])).toEqual({ text: 'turn 0', reads: 1 });
});

it('turns a page that reads much better another way', async () => {
  expect(await read([30, 20, 10, 90])).toEqual({ text: 'turn 3', reads: 5 });
});

it('leaves a page that reads badly every way', async () => {
  expect(await read([30, 45, 20, 10])).toEqual({ text: 'turn 0', reads: 4 });
});

it('is not fooled by a few lucky words', async () => {
  expect((await read([40, 95, 10, 10], 5)).text).toBe('turn 0');
});
