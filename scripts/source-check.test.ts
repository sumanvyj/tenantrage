import assert from 'node:assert/strict';
import test from 'node:test';
import { tenantIssues } from '../packages/shared/src/catalog/index.ts';
import { inPlace } from '../packages/shared/src/places.ts';
import {
  buildReport,
  checkedEntries,
  checkVersion,
  collectPages,
  normalizeText,
  ratesRunningOut,
  renderMarkdown,
  retryFailures,
} from './source-check.ts';
import type { FetchedPage } from './source-check.ts';

test('normalization changes only whitespace and curly quote shapes', () => {
  assert.equal(
    normalizeText(' “Tenant’s”\u00a0 \n rights\t'),
    '"Tenant\'s" rights',
  );
  assert.notEqual(
    normalizeText('Tenant — rights'),
    normalizeText('tenant - rights'),
  );
  assert.notEqual(normalizeText('section 37.2'), normalizeText('section 37.3'));
});

test('version changes, missing labels and absent baselines fail closed', () => {
  assert.equal(
    checkVersion('Code 2026 S-97 (current)', '2026 S-97 (current)').status,
    'ok',
  );
  assert.equal(
    checkVersion('Code 2026 S-98 (current)', '2026 S-97 (current)').status,
    'changed',
  );
  assert.equal(
    checkVersion('No version', '2026 S-97 (current)').status,
    'missing',
  );
  assert.equal(checkVersion('2026 S-97 (current)').status, 'unbaselined');
});

test('fetch queue deduplicates URLs, bounds concurrency and isolates failures', async () => {
  let active = 0;
  let peak = 0;
  const calls: string[] = [];
  const pages = await collectPages(['a', 'b', 'a', 'c'], async (url) => {
    calls.push(url);
    active++;
    peak = Math.max(peak, active);
    await new Promise((resolve) => setTimeout(resolve, 10));
    active--;
    if (url === 'b') throw new Error('blocked');
    return { text: url, finalUrl: url, attempts: 1 };
  });
  assert.equal(peak, 2);
  assert.equal(calls.length, 3);
  assert.equal(pages.get('b')?.error, 'blocked');
  assert.equal(pages.get('c')?.text, 'c');
});

test('report retains every issue/source and distinguishes missing quotes from failed fetches', () => {
  const original = tenantIssues[0]!;
  const source = original.sources[0]!;
  const sources = [
    {
      ...source,
      id: 'ok',
      url: 'https://example.com/ok',
      quote: 'Tenant’s rights',
    },
    {
      ...source,
      id: 'missing',
      url: 'https://example.com/ok',
      quote: 'different wording',
    },
    { ...source, id: 'failed', url: 'https://example.com/failed' },
    { ...source, id: 'empty', url: 'https://example.com/ok', quote: '' },
  ];
  const pages = new Map<string, FetchedPage>([
    [
      'https://example.com/ok',
      {
        text: "Tenant's\u00a0rights",
        finalUrl: 'https://example.com/ok',
        attempts: 1,
      },
    ],
    [
      'https://example.com/failed',
      {
        text: '',
        finalUrl: 'https://example.com/failed',
        attempts: 3,
        error: 'HTTP 403',
      },
    ],
  ]);
  const report = buildReport([{ ...original, sources }], pages, {});
  assert.equal(report.passed, false);
  assert.deepEqual(
    report.issues[0]?.sources.map((s) => s.status),
    ['ok', 'quote-missing', 'fetch-failed', 'quote-missing'],
  );
  assert.equal(report.summary.uniqueUrls, 2);
  assert.match(renderMarkdown(report), /HTTP 403/);
  assert.match(renderMarkdown(report), /different wording/);
});

test('a changed version fails the report even when its quote matches', () => {
  const original = tenantIssues[0]!;
  const source = {
    ...original.sources[0]!,
    url: 'https://codelibrary.amlegal.com/code',
    quote: 'law text',
  };
  const report = buildReport(
    [{ ...original, sources: [source] }],
    new Map([
      [
        source.url,
        {
          text: '2026 S-98 (current) law text',
          finalUrl: source.url,
          attempts: 1,
        },
      ],
    ]),
    { [source.url]: '2026 S-97 (current)' },
  );
  assert.equal(report.summary.ok, 1);
  assert.equal(report.summary.versionAlerts, 1);
  assert.equal(report.passed, false);
});

test('a hostile redirect URL cannot break out of its link in the issue Markdown', () => {
  const original = tenantIssues[0]!;
  const source = original.sources[0]!;
  const url = 'https://example.com/ok';
  const hostile =
    'https://evil.example/x> **pwned** @maintainer [click](https://evil.example)\n# Heading <img src=x>`';
  const pages = new Map<string, FetchedPage>([
    [url, { text: source.quote, finalUrl: hostile, attempts: 1 }],
  ]);
  const report = buildReport(
    [{ ...original, sources: [{ ...source, url }] }],
    pages,
    {},
  );
  const line = renderMarkdown(report)
    .split('\n')
    .find((l) => l.includes('Final URL'));
  assert.ok(line, 'Expected the redirect target to be reported');
  assert.equal(
    line,
    '  - Final URL: <https://evil.example/x%3E%20**pwned**%20%40maintainer%20[click](https://evil.example)%0A#%20Heading%20%3Cimg%20src=x%3E%60>',
  );
  // One autolink, closed only at the end; no raw mention, space or HTML.
  const target = line.slice(line.indexOf('<') + 1, -1);
  assert.equal(line.indexOf('>'), line.length - 1);
  assert.doesNotMatch(target, /[\s<>@`]/);
});

test('retryFailures refetches only failed pages, after a growing cool-down', async () => {
  const ok = (url: string): FetchedPage => ({
    text: `text of ${url}`,
    finalUrl: url,
    attempts: 1,
  });
  const blocked = (url: string): FetchedPage => ({
    text: '',
    finalUrl: url,
    attempts: 3,
    error: 'HTTP 403',
  });
  const pages = new Map([
    ['https://a.gov', ok('https://a.gov')],
    ['https://b.gov', blocked('https://b.gov')],
    ['https://c.gov', blocked('https://c.gov')],
  ]);
  const fetched: string[] = [];
  const waits: number[] = [];
  let bTries = 0;
  await retryFailures(
    pages,
    async (url) => {
      fetched.push(url);
      if (url === 'https://b.gov' && ++bTries === 1) return blocked(url);
      if (url === 'https://c.gov') throw new Error('crashed');
      return ok(url);
    },
    { rounds: 2, cooldownMs: 10, wait: async (ms) => void waits.push(ms) },
  );
  assert.deepEqual(waits, [10, 20]);
  assert.deepEqual(fetched, [
    'https://b.gov',
    'https://c.gov',
    'https://b.gov',
    'https://c.gov',
  ]);
  assert.equal(pages.get('https://b.gov')?.error, undefined);
  assert.equal(pages.get('https://b.gov')?.attempts, 3 + 3 + 1);
  assert.equal(pages.get('https://c.gov')?.error, 'crashed');
  assert.equal(pages.get('https://a.gov')?.attempts, 1);
});

test('every quote a reader can see is checked, city sections included', () => {
  const entries = checkedEntries(tenantIssues);
  assert.equal(new Set(entries.map((e) => e.id)).size, entries.length);
  const checked = new Set(
    entries.flatMap((e) => e.sources.map((s) => s.quote)),
  );
  for (const issue of tenantIssues)
    for (const shown of [issue, inPlace(issue, 'SF')])
      for (const source of shown.sources) assert.ok(checked.has(source.quote));
  const eviction = tenantIssues.find((i) => i.id === 'eviction-notice')!;
  const local = eviction.cities!.SF!.sources;
  assert.ok(local.length > 5);
  for (const { quote } of local) assert.ok(checked.has(quote));
});

test('yearly figures that run out within 90 days fail the report', () => {
  const row = { percent: 1, sourceId: 'x' };
  const tables = {
    SF: [
      { ...row, from: '2026-03-01', to: '2027-02-28' },
      { ...row, from: '2027-03-01', to: '2028-02-29' },
    ],
  };
  assert.deepEqual(ratesRunningOut(tables, '2027-12-01'), []);
  const alerts = ratesRunningOut(tables, '2027-12-02');
  assert.match(alerts.join(), /SF: .*after 2028-02-29/);
  const report = buildReport([], new Map(), {}, alerts);
  assert.equal(report.passed, false);
  assert.match(renderMarkdown(report), /Figure needed.*2028-02-29/);
  assert.equal(buildReport([], new Map(), {}).passed, true);
});
