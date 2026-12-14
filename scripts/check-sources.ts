import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import type { BrowserContext } from 'playwright';
import {
  AI_CHAT_SOURCES,
  tenantIssues,
  YEARLY_LIMITS,
} from '../packages/shared/src/catalog/index.ts';
import {
  buildReport,
  checkedEntries,
  collectPages,
  ratesRunningOut,
  renderMarkdown,
  retryFailures,
} from './source-check.ts';
import type { FetchedPage } from './source-check.ts';

const outputDirectory = new URL('../reports/source-check/', import.meta.url);
const baselineUrl = new URL('./source-versions.json', import.meta.url);
const userAgent =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36';

async function fetchPage(
  context: BrowserContext,
  url: string,
): Promise<FetchedPage> {
  let error = '';
  let finalUrl = url;
  for (let attempt = 1; attempt <= 3; attempt++) {
    // Two workers, one second between pages; 10s then 30s before retries.
    await delay([1000, 10_000, 30_000][attempt - 1]!);
    const page = await context.newPage();
    try {
      let text: string;
      if (new URL(url).pathname.toLowerCase().endsWith('.pdf')) {
        const response = await context.request.get(url, { timeout: 45_000 });
        try {
          if (!response.ok()) throw new Error(`HTTP ${response.status()}`);
          finalUrl = response.url();
          const { getDocument } =
            await import('pdfjs-dist/legacy/build/pdf.mjs');
          const loadingTask = getDocument({
            data: new Uint8Array(await response.body()),
            useSystemFonts: true,
          });
          const document = await loadingTask.promise;
          try {
            const parts: string[] = [];
            for (let n = 1; n <= document.numPages; n++) {
              const content = await (
                await document.getPage(n)
              ).getTextContent();
              parts.push(
                content.items
                  .map((item) => ('str' in item ? item.str : ''))
                  .join(' '),
              );
            }
            text = parts.join('\n');
          } finally {
            await loadingTask.destroy();
          }
        } finally {
          await response.dispose();
        }
      } else {
        const response = await page.goto(url, {
          waitUntil: 'domcontentloaded',
          timeout: 45_000,
        });
        if (!response?.ok()) {
          throw new Error(`HTTP ${response?.status() ?? 'no response'}`);
        }
        // Allow hydrated content to render. AmLegal populates its reader later.
        await page
          .waitForLoadState('networkidle', { timeout: 15_000 })
          .catch(() => {});
        if (new URL(url).hostname === 'codelibrary.amlegal.com') {
          await page
            .getByText(/\d{4} S-\d+/)
            .first()
            .waitFor({ timeout: 20_000 });
        }
        finalUrl = page.url();
        // The courts' self-help pages fold sections into accordions. Their
        // text is on the page, so open them before reading it.
        await page.evaluate(() => {
          for (const d of document.querySelectorAll('details')) d.open = true;
          for (const el of document.querySelectorAll(
            '.usa-accordion__content[hidden]',
          ))
            el.removeAttribute('hidden');
        });
        text = await page.locator('body').innerText();
        if (
          /^(just a moment|access denied|attention required|verify you are human)/i.test(
            (await page.title()).trim(),
          ) ||
          /enable JavaScript and cookies to continue|Please complete the security check/i.test(
            text,
          )
        ) {
          throw new Error(
            'Access challenge returned instead of source content',
          );
        }
      }
      if (text.trim().length < 100)
        throw new Error('Empty or incomplete source text');
      console.log(`Fetched (${attempt}): ${url}`);
      return { text, finalUrl, attempts: attempt };
    } catch (caught) {
      error = caught instanceof Error ? caught.message : String(caught);
      console.warn(`Attempt ${attempt}/3 failed: ${url}: ${error}`);
    } finally {
      await page.close();
    }
  }
  return { text: '', finalUrl, attempts: 3, error };
}

async function main() {
  if (process.argv.length > 2) {
    throw new Error(
      'No flags supported. checkedOn dates and version baselines stay manual.',
    );
  }
  const baseline: Record<string, string> = JSON.parse(
    await readFile(baselineUrl, 'utf8'),
  );
  let pages: Map<string, FetchedPage>;
  const checked = [
    ...checkedEntries(tenantIssues),
    { id: 'ai-prompts', title: 'AI chat warning', sources: AI_CHAT_SOURCES },
  ];
  const urls = checked.flatMap((entry) => entry.sources.map((s) => s.url));
  try {
    const browser = await chromium.launch({
      headless: true,
      channel: 'chromium',
    });
    try {
      const context = await browser.newContext({ userAgent, locale: 'en-US' });
      pages = await collectPages(urls, (url) => fetchPage(context, url));
      await retryFailures(pages, (url) => fetchPage(context, url));
    } finally {
      await browser.close();
    }
  } catch (error) {
    // Even missing Chromium produces actionable reports for CI artifacts/issues.
    pages = await collectPages(urls, async () => {
      throw error;
    });
  }
  const report = buildReport(
    checked,
    pages,
    baseline,
    ratesRunningOut(YEARLY_LIMITS, new Date().toISOString().slice(0, 10)),
  );
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(
    new URL('report.json', outputDirectory),
    `${JSON.stringify(report, null, 2)}\n`,
  );
  await writeFile(
    new URL('report.md', outputDirectory),
    renderMarkdown(report),
  );
  // Preserve the extracted evidence so mismatches can be investigated offline.
  await writeFile(
    new URL('pages.json', outputDirectory),
    `${JSON.stringify(Object.fromEntries(pages), null, 2)}\n`,
  );
  console.log(JSON.stringify(report.summary, null, 2));
  console.log('Reports: reports/source-check/report.{json,md}');
  if (!report.passed) process.exitCode = 1;
}

await main();
