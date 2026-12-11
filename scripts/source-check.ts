import type { RatePeriod } from '../packages/shared/src/catalog/rentCheck.ts';
import type { LegalSource, TenantIssue } from '../packages/shared/src/types.ts';

export type SourceStatus = 'ok' | 'quote-missing' | 'fetch-failed';
export interface FetchedPage {
  text: string;
  finalUrl: string;
  attempts: number;
  error?: string;
}
export interface VersionCheck {
  expected: string | null;
  observed: string | null;
  status: 'ok' | 'changed' | 'missing' | 'unbaselined';
}

/** Comparison only: retain case, punctuation, section numbers and wording. */
export function normalizeText(text: string): string {
  return text
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[\s\u00a0]+/g, ' ')
    .trim();
}

export function checkVersion(text: string, expected?: string): VersionCheck {
  const observed =
    normalizeText(text).match(/\b\d{4} S-\d+(?: \(current\))?/)?.[0] ?? null;
  return {
    expected: expected ?? null,
    observed,
    status: !observed
      ? 'missing'
      : !expected
        ? 'unbaselined'
        : observed === expected
          ? 'ok'
          : 'changed',
  };
}

export async function collectPages(
  urls: string[],
  fetchPage: (url: string) => Promise<FetchedPage>,
  concurrency = 2,
): Promise<Map<string, FetchedPage>> {
  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new Error('Concurrency must be a positive integer');
  }
  const pending = [...new Set(urls)];
  const pages = new Map<string, FetchedPage>();
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      for (;;) {
        const url = pending.shift();
        if (!url) return;
        try {
          pages.set(url, await fetchPage(url));
        } catch (error) {
          pages.set(url, {
            text: '',
            finalUrl: url,
            attempts: 0,
            error: error instanceof Error ? error.message : String(error),
          });
        }
      }
    }),
  );
  return pages;
}

/**
 * Fetches failed pages again, one at a time, after a cool-down. Government
 * sites sometimes answer automated requests from shared cloud servers with a
 * 403 for a minute or two; retrying straight away hits the same block.
 */
export async function retryFailures(
  pages: Map<string, FetchedPage>,
  fetchPage: (url: string) => Promise<FetchedPage>,
  {
    rounds = 2,
    cooldownMs = 60_000,
    wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms)),
  }: {
    rounds?: number;
    cooldownMs?: number;
    wait?: (ms: number) => Promise<void>;
  } = {},
): Promise<Map<string, FetchedPage>> {
  for (let round = 1; round <= rounds; round++) {
    const failed = [...pages].filter(([, p]) => p.error).map(([url]) => url);
    if (failed.length === 0) break;
    console.log(
      `Retry round ${round}/${rounds}: ${failed.length} page(s) after ${cooldownMs / 1000}s`,
    );
    await wait(cooldownMs * round);
    for (const url of failed) {
      const before = pages.get(url)!;
      let page: FetchedPage;
      try {
        page = await fetchPage(url);
      } catch (error) {
        page = {
          text: '',
          finalUrl: url,
          attempts: 0,
          error: error instanceof Error ? error.message : String(error),
        };
      }
      pages.set(url, { ...page, attempts: before.attempts + page.attempts });
    }
  }
  return pages;
}

/** Everything with quotes to check: each guide, and each city's section of it. */
export function checkedEntries(
  issues: TenantIssue[],
): { id: string; title: string; sources: LegalSource[] }[] {
  return issues.flatMap(({ id, title, sources, cities }) => [
    { id, title, sources },
    ...Object.entries(cities ?? {}).map(([city, section]) => ({
      id: `${id} (${city})`,
      title: `${title} (${city})`,
      sources: section.sources,
    })),
  ]);
}

/** Tables of yearly figures that run out within 90 days of `today`. */
export function ratesRunningOut(
  tables: Record<string, RatePeriod[]>,
  today: string,
): string[] {
  const soon = new Date(`${today}T00:00:00Z`);
  soon.setUTCDate(soon.getUTCDate() + 90);
  const date = soon.toISOString().slice(0, 10);
  return Object.entries(tables)
    .filter(([, rows]) => !rows.some((r) => r.from <= date && date <= r.to))
    .map(
      ([place, rows]) =>
        `${place}: add the yearly rent increase after ${rows
          .map((r) => r.to)
          .sort()
          .at(
            -1,
          )} to packages/shared/src/catalog/rentCheck.ts (see "Every March" in docs/methodology.md)`,
    );
}

export function buildReport(
  issues: Pick<TenantIssue, 'id' | 'title' | 'sources'>[],
  pages: Map<string, FetchedPage>,
  baseline: Record<string, string>,
  rateAlerts: string[] = [],
) {
  const results = issues.map((issue) => ({
    id: issue.id,
    title: issue.title,
    sources: issue.sources.map((source) => {
      const page = pages.get(source.url);
      const error = page?.error ?? (!page ? 'No fetch result' : undefined);
      const quote = normalizeText(source.quote);
      const status: SourceStatus = error
        ? 'fetch-failed'
        : quote && normalizeText(page?.text ?? '').includes(quote)
          ? 'ok'
          : 'quote-missing';
      return {
        ...source,
        status,
        finalUrl: page?.finalUrl ?? source.url,
        attempts: page?.attempts ?? 0,
        ...(error ? { error } : {}),
        ...(new URL(source.url).hostname === 'codelibrary.amlegal.com'
          ? { version: checkVersion(page?.text ?? '', baseline[source.url]) }
          : {}),
      };
    }),
  }));
  const sources = results.flatMap((issue) => issue.sources);
  const summary = {
    issues: issues.length,
    uniqueUrls: new Set(sources.map((source) => source.url)).size,
    sources: sources.length,
    ok: sources.filter((s) => s.status === 'ok').length,
    quoteMissing: sources.filter((s) => s.status === 'quote-missing').length,
    fetchFailed: sources.filter((s) => s.status === 'fetch-failed').length,
    versionAlerts: new Set(
      sources
        .filter((s) => s.version && s.version.status !== 'ok')
        .map((s) => s.url),
    ).size,
  };
  return {
    generatedAt: new Date().toISOString(),
    passed:
      summary.quoteMissing === 0 &&
      summary.fetchFailed === 0 &&
      summary.versionAlerts === 0 &&
      rateAlerts.length === 0,
    summary,
    rateAlerts,
    issues: results,
  };
}

// Escape source text before embedding it in an issue (including @mentions/HTML).
function markdown(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/@/g, '&#64;')
    .replace(/[\\`*_[\]{}|]/g, '\\$&')
    .replace(/\s+/g, ' ');
}

// Percent-encode everything outside the RFC 3986 URL characters so a URL
// (such as a redirect target chosen by a remote server) stays inside its
// `<...>` autolink and cannot inject Markdown, HTML or @mentions.
function autolink(url: string): string {
  const safe = url.replace(/[^A-Za-z0-9\-._~:/?#[\]!$&'()*+,;=%]/gu, (char) => {
    try {
      return encodeURIComponent(char);
    } catch {
      return '%EF%BF%BD'; // A lone surrogate: encode U+FFFD instead.
    }
  });
  return `<${safe}>`;
}

export function renderMarkdown(report: ReturnType<typeof buildReport>): string {
  const { summary } = report;
  const lines = [
    '# Legal source check',
    '',
    `Generated: ${report.generatedAt}`,
    '',
    `Result: **${report.passed ? 'PASS' : 'FAIL'}**. ${summary.issues} issues, ${summary.uniqueUrls} unique URLs, ${summary.sources} source entries: ${summary.ok} ok, ${summary.quoteMissing} quote-missing, ${summary.fetchFailed} fetch-failed. ${summary.versionAlerts} URL(s) with version alerts.`,
    '',
    'Quotes are matched using whitespace and curly/straight quote normalization only. Dates remain manual. A matching excerpt does not establish that the law or its interpretation is unchanged.',
  ];
  for (const alert of report.rateAlerts)
    lines.push('', `**Figure needed** — ${markdown(alert)}`);
  for (const issue of report.issues) {
    lines.push('', `## ${markdown(issue.title)} (${markdown(issue.id)})`, '');
    for (const source of issue.sources) {
      lines.push(
        `- **${source.status}** — ${markdown(source.id)}: [${markdown(source.citation)}](${autolink(source.url)}) (checkedOn: ${source.checkedOn}; attempts: ${source.attempts})`,
      );
      if (source.status !== 'ok') {
        lines.push(`  - Expected quote: “${markdown(source.quote)}”`);
      }
      if (source.error) lines.push(`  - Error: ${markdown(source.error)}`);
      if (source.finalUrl !== source.url) {
        lines.push(`  - Final URL: ${autolink(source.finalUrl)}`);
      }
      if (source.version) {
        lines.push(
          `  - Version **${source.version.status}**: ${markdown(source.version.observed ?? '(not found)')}; baseline: ${markdown(source.version.expected ?? '(not recorded)')}`,
        );
      }
    }
  }
  return `${lines.join('\n')}\n`;
}
