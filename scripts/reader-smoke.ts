// Reads made-up letters with the built site in real browsers, and checks that
// the readers start, that what they find is only used once confirmed, and
// that nothing is sent anywhere. Run `pnpm build` first.
//
// wrangler serves the site so that public/_headers applies, as on Cloudflare.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium, webkit } from 'playwright';
import type { Browser, BrowserType, Page } from 'playwright';

const PORT = 8975;
const SITE = `http://localhost:${PORT}`;
const QUESTIONS = `${SITE}/california/deposit-not-returned/#questions`;

const MOVED_OUT = 'Oct 15, 2026';
const DEPOSIT = '$2,400.00';

interface File {
  name: string;
  mimeType: string;
  buffer: Buffer;
}

const HEADER = `<h2>Example Property Office</h2>
<p>We manage homes across the city and are happy to help with any question
about your home, your account with us, or the building you live in. Please
write to us at any time and we will answer you within five working days.
Office hours are nine to five, Monday to Friday, except on holidays.</p>`;
const MOVE_OUT =
  '<p>You moved out and returned your keys on October 15, 2026.</p>';
const HOLDING =
  '<p>We are holding your security deposit of $2,400.00 for now.</p>';
const MORE =
  '<p>Please leave your new address with the front desk of our office.</p>';

/** A PDF that asks for a password: its password check can't pass. */
const LOCKED: File = {
  name: 'locked.pdf',
  mimeType: 'application/pdf',
  buffer: Buffer.from(`%PDF-1.4
1 0 obj <</Type/Catalog/Pages 2 0 R>> endobj
2 0 obj <</Type/Pages/Count 0/Kids[]>> endobj
3 0 obj <</Filter/Standard/V 1/R 2/P -4/O<${'00'.repeat(32)}>/U<${'00'.repeat(32)}>>> endobj
trailer <</Root 1 0 R/Encrypt 3 0 R/ID[<00><00>]/Size 4>>
%%EOF`),
};

/** Made-up letters. Made by one browser, so every browser reads the same. */
async function letters(browser: Browser) {
  const page = await browser.newPage({
    viewport: { width: 850, height: 1100 },
    deviceScaleFactor: 2,
  });
  const show = (html: string) =>
    page.setContent(
      `<body style="margin:0;font:17px Arial"><div style="padding:60px">${html}`,
    );
  const picture = async (html: string) => {
    await show(html);
    return page.screenshot({ type: 'jpeg', quality: 80 });
  };
  const photo = async (name: string, html: string): Promise<File> => ({
    name,
    mimeType: 'image/jpeg',
    buffer: await picture(html),
  });
  const pdf = async (html: string): Promise<File> => {
    await show(html);
    const buffer = await page.pdf({ format: 'Letter' });
    return { name: 'notice.pdf', mimeType: 'application/pdf', buffer };
  };
  const image = (jpeg: Buffer) =>
    `<img style="width:100%" src="data:image/jpeg;base64,${jpeg.toString('base64')}">`;

  const scan = image(await picture(MOVE_OUT + HOLDING));
  return {
    'a photo': [await photo('letter.jpg', MOVE_OUT + HOLDING)],
    'an upside-down photo': [
      await photo(
        'letter.jpg',
        `<div style="transform:rotate(180deg)">${MOVE_OUT + HOLDING + MORE}</div>`,
      ),
    ],
    'a typed PDF': [await pdf(HEADER + MOVE_OUT + HOLDING)],
    'a scanned PDF': [await pdf(scan)],
    'a typed header over a scan': [await pdf(HEADER + scan)],
    'a PDF in scanner formats': [
      {
        // Page 1 is JBIG2 and page 2 JPEG 2000, which no browser can make.
        name: 'scan.pdf',
        mimeType: 'application/pdf',
        buffer: readFileSync(new URL('./fixtures/scan.pdf', import.meta.url)),
      },
    ],
    'three photos': [
      await photo('1.jpg', MORE + MOVE_OUT),
      await photo('2.jpg', MORE + HOLDING),
      await photo('3.jpg', MORE + MORE),
    ],
  } satisfies Record<string, File[]>;
}

async function check(
  type: BrowserType,
  files: Awaited<ReturnType<typeof letters>>,
  elsewhere: { url: string; hits: number },
) {
  const browser = await type.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });

  const sent: string[] = [];
  context.on('request', (r) => {
    const { origin, pathname } = new URL(r.url());
    const fromHere =
      origin === SITE && !pathname.startsWith('/api') && r.method() === 'GET';
    if (r.url().startsWith('data:') || r.url().startsWith(elsewhere.url))
      return;
    if (!fromHere || r.postData() !== null)
      sent.push(`${r.method()} ${r.url()}`);
  });

  /** A fresh visit to the deposit guide's questions. */
  const open = async (): Promise<Page> => {
    const page = await context.newPage();
    page.on('console', (m) => {
      if (
        /content security policy/i.test(m.text()) &&
        !m.text().includes(elsewhere.url)
      )
        sent.push(m.text());
    });
    await page.goto(QUESTIONS);
    await page.locator('#letter-photo').waitFor({ state: 'attached' });
    return page;
  };
  const found = (page: Page) => page.locator('.reader-candidates mark');
  const saved = (page: Page) =>
    page.evaluate(() => JSON.stringify({ ...sessionStorage }));

  for (const [name, pages] of Object.entries(files)) {
    const page = await open();
    await page.locator('#letter-photo').setInputFiles(pages);
    await found(page).nth(1).waitFor({ timeout: 90_000 });
    const values = await found(page).allTextContents();
    assert.ok(values.includes(MOVED_OUT), `${name}: ${values.join()}`);
    assert.ok(values.includes(DEPOSIT), `${name}: ${values.join()}`);
    // Nothing found is an answer until the tenant says so.
    assert.ok(!(await saved(page)).includes('2026-10-15'), name);
    const status = await page.getByRole('status').first().textContent();
    assert.doesNotMatch(status!, /couldn't|Not read|Hard to read/, name);
    await page.close();
    console.log(`  ${name}`);
  }

  // Page 2 has nothing that's an answer, so look for its words in the box.
  const box = await open();
  await box.goto(`${SITE}/california/`);
  await box
    .locator('#letter-photo')
    .setInputFiles(files['a PDF in scanner formats']);
  await box.waitForFunction(
    () => document.querySelector('textarea')?.value.includes('$310.00'),
    undefined,
    { timeout: 90_000 },
  );
  await box.close();
  console.log('  page 2 of a PDF');

  // Confirming one answer uses that one and no other.
  const page = await open();
  await page.locator('#letter-photo').setInputFiles(files['a typed PDF']);
  const moved = page
    .locator('.reader-candidates li')
    .filter({ hasText: MOVED_OUT });
  await moved.getByRole('button', { name: 'Use this' }).click();
  await page.waitForFunction(() =>
    JSON.stringify({ ...sessionStorage }).includes('2026-10-15'),
  );
  assert.ok(!(await saved(page)).includes('2400'));
  await page.close();
  console.log('  confirming an answer');

  const locked = await open();
  await locked.locator('#letter-photo').setInputFiles(LOCKED);
  await locked.getByText('This PDF needs a password: locked.pdf').waitFor();
  await locked.close();
  console.log('  a locked PDF');

  // The readers run in workers, which follow their own policy.
  for (const [name, file, path] of [
    ['photo', files['a photo'], '/ocr/worker.min.js'],
    ['PDF', files['a PDF in scanner formats'], '/assets/pdf.worker.min-'],
  ] as const) {
    const page = await open();
    const [worker] = await Promise.all([
      page.waitForEvent('worker', (w) => w.url().startsWith(SITE + path)),
      page.locator('#letter-photo').setInputFiles([...file]),
    ]);
    const result = await worker.evaluate(
      (url) =>
        fetch(url).then(
          () => 'sent',
          () => 'blocked',
        ),
      elsewhere.url,
    );
    assert.equal(result, 'blocked', `the ${name} worker's request`);
    await page.close();
  }
  assert.equal(elsewhere.hits, 0);
  console.log('  workers confined to this site');

  const stopped = await open();
  await stopped.locator('#letter-photo').setInputFiles(files['three photos']);
  await stopped.getByRole('button', { name: 'Stop' }).click();
  await stopped.getByText(/^Not read: .*3\.jpg/).waitFor();
  await stopped.close();
  console.log('  stopping');

  assert.deepEqual(sent, []);
  await browser.close();
}

/** Somewhere the readers must not be able to send anything. */
const elsewhere = { url: '', hits: 0 };
const other = createServer((_, response) => {
  elsewhere.hits++;
  response.setHeader('Access-Control-Allow-Origin', '*').end();
}).listen(0);
elsewhere.url = `http://localhost:${(other.address() as AddressInfo).port}/`;

const site = spawn('pnpm', ['start', '--port', String(PORT)], {
  cwd: fileURLToPath(new URL('../apps/worker/', import.meta.url)),
  stdio: 'ignore',
  // Its own group, so that stopping it stops wrangler too.
  detached: true,
});
try {
  for (let tries = 0; ; tries++) {
    if (
      await fetch(SITE).then(
        (r) => r.ok,
        () => false,
      )
    )
      break;
    assert.ok(tries < 120, 'The site did not start. Run `pnpm build` first.');
    await delay(500);
  }
  const maker = await chromium.launch();
  const files = await letters(maker);
  await maker.close();
  for (const type of [chromium, webkit]) {
    console.log(type.name());
    await check(type, files, elsewhere);
  }
} finally {
  other.close();
  process.kill(-site.pid!);
}
