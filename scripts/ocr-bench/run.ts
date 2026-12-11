// How well the site reads letters, in real browsers: `pnpm bench:ocr`, or
// `pnpm bench:ocr good sideways` for only those tiers. Compare a run before a
// change to the reader with one after. The letters are made up, so this shows
// what got better or worse here, not how real letters fare.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';
import type { BrowserType, Page } from 'playwright';
import { letters, seeded, type Letter } from './letters.ts';
import { render, TIERS, type File } from './render.ts';

/** Pages read at once. More is faster but makes the times mean less. */
const AT_ONCE = 3;

const web = fileURLToPath(new URL('../../apps/web/', import.meta.url));
const reports = fileURLToPath(
  new URL('../../reports/ocr-bench/', import.meta.url),
);

interface Doc {
  tier: string;
  letter: Letter;
  files: File[];
}

interface Result {
  text: string;
  pages: { status: string }[];
  found: { questionId: string; value: string | number }[];
  seconds: number;
}

/** Reads a letter with the app's own code. */
async function read(page: Page, files: File[]): Promise<Result> {
  await page.evaluate(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.id = 'bench';
    document.body.replaceChildren(input);
  });
  await page.locator('#bench').setInputFiles(files);
  return page.evaluate(async () => {
    const load = (path: string) => import(path);
    const { readLetter } = await load('/src/features/reader/readLetter.ts');
    const { findAnswers } = await load('/src/features/reader/findAnswers.ts');
    const { tenantIssues } = await load('/@id/@tenantrage/shared');
    const { files } = document.querySelector<HTMLInputElement>('#bench')!;
    const start = performance.now();
    const letter = await readLetter(
      [...files!],
      () => {},
      new AbortController().signal,
    );
    const seconds = (performance.now() - start) / 1000;
    const { questions } = tenantIssues.find(
      (issue: { id: string }) => issue.id === 'deposit-not-returned',
    );
    return { ...letter, seconds, found: findAnswers(letter.text, questions) };
  });
}

const VALUE =
  /\$\s?\d[\d,.]*\d|\b[A-Z][a-z]+\.?\s\d{1,2},?\s\d{4}\b|\b\d{1,2}\/\d{1,2}\/\d{4}\b/g;

/** How many of the letter's dates and amounts were read, and how many that aren't in it. */
function readings(text: string, values: string[]) {
  const squeeze = (value: string) => value.replace(/\s/g, '');
  const read = new Set([...text.matchAll(VALUE)].map(([v]) => squeeze(v)));
  const real = new Set(values.map(squeeze));
  return {
    values: real.size,
    valuesRight: read.intersection(real).size,
    valuesWrong: read.difference(real).size,
  };
}

function score({ letter }: Doc, result: Result) {
  const good = result.found.filter(
    (f) => letter.answers[f.questionId] === f.value,
  ).length;
  return {
    ...readings(result.text, letter.values),
    answers: Object.keys(letter.answers).length,
    offeredRight: good,
    offeredWrong: result.found.length - good,
    hard: Number(result.pages.some((page) => page.status === 'hard')),
    pages: letter.pages.length,
    seconds: result.seconds,
  };
}

type Score = ReturnType<typeof score>;

function row(tier: string, scores: Score[]) {
  const sum = (key: keyof Score) =>
    scores.reduce((total, s) => total + s[key], 0);
  const fine = scores.filter(
    (s) => s.valuesRight === s.values && s.valuesWrong === 0,
  );
  const percent = (a: number, b: number) => `${Math.round((100 * a) / b)}%`;
  return {
    tier,
    letters: scores.length,
    'values read': percent(sum('valuesRight'), sum('values')),
    'values misread': sum('valuesWrong'),
    'offered, right': percent(sum('offeredRight'), sum('answers')),
    'offered, wrong': sum('offeredWrong'),
    'called hard': sum('hard'),
    'but fine': fine.filter((s) => s.hard).length,
    'seconds a page': (sum('seconds') / sum('pages')).toFixed(1),
  };
}

async function bench(type: BrowserType, url: string, docs: Doc[]) {
  const browser = await type.launch();
  const results: { doc: Doc; result: Result }[] = [];
  const queue = [...docs];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      const page = await browser.newPage();
      await page.goto(url);
      for (let doc; (doc = queue.shift());) {
        results.push({ doc, result: await read(page, doc.files) });
      }
    }),
  );
  await browser.close();

  console.log(`\n${type.name()}`);
  const tiers = TIERS.filter((t) => docs.some((d) => d.tier === t));
  console.table(
    tiers.map((tier) =>
      row(
        tier,
        results
          .filter((r) => r.doc.tier === tier)
          .map((r) => score(r.doc, r.result)),
      ),
    ),
  );
  mkdirSync(reports, { recursive: true });
  writeFileSync(
    `${reports}${type.name()}.json`,
    JSON.stringify(
      results.map(({ doc: { tier, letter }, result }) => ({
        tier,
        kind: letter.kind,
        ...score({ tier, letter, files: [] }, result),
        values: letter.values,
        answers: letter.answers,
        ...result,
      })),
      null,
      2,
    ),
  );
}

const only = process.argv.slice(2);
const random = seeded(7);
const docs: Doc[] = [];
const maker = await chromium.launch();
for (const letter of letters(random))
  for (const tier of TIERS) {
    // Made either way, so that a letter doesn't depend on what was asked for.
    const files = await render(maker, letter, tier, random);
    if (only.length === 0 || only.includes(tier))
      docs.push({ tier, letter, files });
  }
await maker.close();

// The dev server, for the app's modules one by one.
const { createServer } = await import(
  new URL(
    '../../apps/web/node_modules/vite/dist/node/index.js',
    import.meta.url,
  ).href
);
const server = await createServer({
  root: web,
  configFile: `${web}vite.config.ts`,
  logLevel: 'error',
  server: { port: 0, hmr: false, watch: null },
  optimizeDeps: { include: ['pdfjs-dist/legacy/build/pdf.mjs'] },
});
await server.listen();
try {
  const url = server.resolvedUrls.local[0];
  for (const type of [chromium, webkit]) await bench(type, url, docs);
} finally {
  await server.close();
}
