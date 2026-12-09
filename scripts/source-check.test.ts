import assert from 'node:assert/strict';
import test from 'node:test';
import { tenantIssues } from '../packages/shared/src/catalog/index.ts';
import {
  buildReport,
  checkVersion,
  collectPages,
  normalizeText,
  renderMarkdown,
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
