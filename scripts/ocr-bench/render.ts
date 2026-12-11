// Turns a made-up letter into the kinds of file a tenant might have. The
// damage is a guess at what phones and scanners do, not a copy of it.
import type { Browser, Page } from 'playwright';
import type { Letter } from './letters.ts';

export interface File {
  name: string;
  mimeType: string;
  buffer: Buffer;
}

interface Look {
  /** Screen pixels per CSS pixel: 2 is about 200 dots an inch. */
  scale: number;
  /** The most tilt, in degrees. */
  tilt: number;
  /** In CSS pixels. */
  blur: number;
  /** How dark the shadow gets, from 0 to 1. */
  shadow: number;
  /** From 0 to 1. */
  noise: number;
  /** JPEG quality. */
  quality: number;
  filter?: string;
  sideways?: boolean;
}

const GOOD: Look = {
  scale: 1.9,
  tilt: 3,
  blur: 0.35,
  shadow: 0.25,
  noise: 0.1,
  quality: 80,
};

const PHOTOS: Record<string, Look> = {
  clean: { scale: 2, tilt: 0, blur: 0, shadow: 0, noise: 0, quality: 90 },
  good: GOOD,
  middling: {
    scale: 1.6,
    tilt: 6,
    blur: 0.65,
    shadow: 0.45,
    noise: 0.2,
    quality: 65,
  },
  bad: {
    scale: 1.2,
    tilt: 8,
    blur: 0.9,
    shadow: 0.6,
    noise: 0.3,
    quality: 50,
  },
  sideways: { ...GOOD, sideways: true },
  fax: {
    scale: 1.04,
    tilt: 0.5,
    blur: 0,
    shadow: 0,
    noise: 0.15,
    quality: 90,
    filter: 'grayscale(1) contrast(20)',
  },
};

export const TIERS = [...Object.keys(PHOTOS), 'typedPdf', 'scannedPdf'];

const [PAGE_W, PAGE_H, DESK] = [816, 1056, 60];
const STYLE = `<!doctype html><style>
  body { margin: 0; overflow: hidden; background: #566; }
  .page { box-sizing: border-box; width: ${PAGE_W}px; height: ${PAGE_H}px;
    padding: 90px; background: #f7f6f2; color: #111; }
  table { width: 100%; border-spacing: 0 4px; }
  td:last-child { text-align: right; }
</style>`;

const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="n"><feTurbulence baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2 0 0 0 -.7"/></filter><rect width="300" height="300" filter="url(#n)"/></svg>',
)}")`;

async function photo(
  browser: Browser,
  html: string,
  look: Look,
  random: () => number,
): Promise<Buffer> {
  const spread = (most: number) => (random() * 2 - 1) * most;
  const turn = look.sideways ? [90, 180, 270][Math.floor(random() * 3)]! : 0;
  const [width, height] = [PAGE_W + 2 * DESK, PAGE_H + 2 * DESK];
  const onSide = turn % 180 !== 0;
  const page = await browser.newPage({
    viewport: {
      width: onSide ? height : width,
      height: onSide ? width : height,
    },
    deviceScaleFactor: look.scale,
  });
  const lean = look.tilt / 3;
  const layer = (style: string) =>
    `<div style="position:absolute;inset:0;${style}"></div>`;
  await page.setContent(`${STYLE}
    <div style="position:absolute;left:50%;top:50%;width:${width}px;height:${height}px;
      transform:translate(-50%,-50%) rotate(${turn}deg);
      filter:${look.filter ?? ''} blur(${look.blur}px)">
      <div style="position:absolute;left:${DESK}px;top:${DESK}px;
        transform:perspective(3000px) rotateX(${spread(lean)}deg) rotateY(${spread(lean)}deg) rotate(${spread(look.tilt)}deg)">
        ${html}
      </div>
      ${layer(`background:linear-gradient(${random() * 360}deg,transparent,rgb(0 0 0/${look.shadow}))`)}
      ${layer(`background:${NOISE};opacity:${look.noise}`)}
    </div>`);
  const shot = await page.screenshot({ type: 'jpeg', quality: look.quality });
  await page.close();
  return shot;
}

async function pdf(page: Page, html: string): Promise<File> {
  await page.setContent(
    `${STYLE}<style>body { background: none; }</style>${html}`,
  );
  const buffer = await page.pdf({ width: PAGE_W, height: PAGE_H });
  return { name: 'letter.pdf', mimeType: 'application/pdf', buffer };
}

/** A letter's files in one tier. */
export async function render(
  browser: Browser,
  letter: Letter,
  tier: string,
  random: () => number,
): Promise<File[]> {
  const photos = async (look: Look) => {
    const shots: Buffer[] = [];
    for (const html of letter.pages)
      shots.push(await photo(browser, html, look, random));
    return shots;
  };
  const look = PHOTOS[tier];
  if (look)
    return (await photos(look)).map((buffer, i) => ({
      name: `${i + 1}.jpg`,
      mimeType: 'image/jpeg',
      buffer,
    }));
  const pages =
    tier === 'typedPdf'
      ? letter.pages
      : (await photos({ ...GOOD, tilt: 1, shadow: 0 })).map(
          (shot) =>
            `<img style="display:block;width:${PAGE_W}px;height:${PAGE_H}px" src="data:image/jpeg;base64,${shot.toString('base64')}">`,
        );
  const page = await browser.newPage();
  const file = await pdf(page, pages.join(''));
  await page.close();
  return [file];
}
