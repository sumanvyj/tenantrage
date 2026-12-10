// The site's Worker. Pages are served straight from the static assets
// (wrangler.toml); only /api/* reaches this code.
//
// POST /api/feedback files a report from the site's feedback form as a
// GitHub issue, so readers don't need a GitHub account. It keeps nothing: no
// log of messages or addresses.
import {
  DEBUG_LIMITS,
  issueBody,
  issueTitle,
  MAX_MESSAGE_LENGTH,
  type DebugInfo,
} from '@tenantrage/shared/feedback';

export interface Env {
  /** `owner/repo` to file issues on. */
  GITHUB_REPO: string;
  /** Fine-grained token with Issues read/write on that repo only. */
  GITHUB_TOKEN: string;
  TURNSTILE_SECRET: string;
  RATE_LIMITER?: {
    limit(options: { key: string }): Promise<{ success: boolean }>;
  };
}

export interface Report {
  message: string;
  debug?: DebugInfo;
  token: string;
}

const TURNSTILE_VERIFY =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';

type Failure =
  | 'not-found'
  | 'bad-request'
  | 'wrong-method'
  | 'forbidden'
  | 'too-many'
  | 'failed-check'
  | 'unavailable';

const STATUS: Record<Failure, number> = {
  'not-found': 404,
  'bad-request': 400,
  'wrong-method': 405,
  forbidden: 403,
  'failed-check': 403,
  'too-many': 429,
  unavailable: 502,
};

const isString = (v: unknown): v is string => typeof v === 'string';

/** The report, or undefined if anything in it is missing, odd or too long. */
export function parseReport(input: unknown): Report | undefined {
  if (!input || typeof input !== 'object') return;
  const { message, debug, token } = input as Record<string, unknown>;
  if (!isString(message) || !isString(token) || !token) return;
  const text = message.trim();
  if (!text || text.length > MAX_MESSAGE_LENGTH) return;
  if (debug === undefined || debug === null) return { message: text, token };
  if (typeof debug !== 'object') return;
  // Only the known fields, each a short string: nothing else gets posted.
  const info: Record<string, string> = {};
  for (const [key, max] of Object.entries(DEBUG_LIMITS)) {
    const value = (debug as Record<string, unknown>)[key];
    if (value === undefined) continue;
    if (!isString(value) || value.length > max) return;
    info[key] = value;
  }
  const required = ['page', 'view', 'language', 'version', 'browser'];
  if (required.some((key) => !info[key])) return;
  return { message: text, debug: info as unknown as DebugInfo, token };
}

async function passesTurnstile(token: string, secret: string) {
  const response = await fetch(TURNSTILE_VERIFY, {
    method: 'POST',
    // No remote IP: the check works without it, and it's one less thing sent.
    body: new URLSearchParams({ secret, response: token }),
  });
  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

async function fileIssue(report: Report, env: Env) {
  return fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/issues`, {
    method: 'POST',
    headers: {
      accept: 'application/vnd.github+json',
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      'content-type': 'application/json',
      'user-agent': 'tenantrage-feedback',
      'x-github-api-version': '2022-11-28',
    },
    body: JSON.stringify({
      title: issueTitle(report.message, report.debug),
      body: issueBody(report.message, report.debug, 'form'),
      labels: ['feedback'],
    }),
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const fail = (error: Failure, headers?: HeadersInit) =>
      Response.json({ error }, { status: STATUS[error], headers });

    const url = new URL(request.url);
    if (url.pathname !== '/api/feedback') return fail('not-found');
    // The right address used the wrong way: say which method it takes.
    if (request.method !== 'POST')
      return fail('wrong-method', { allow: 'POST' });
    // Only the site's own pages may send reports. Browsers always send
    // Origin with a POST, and the site is served from this same origin.
    if (request.headers.get('origin') !== url.origin) return fail('forbidden');

    const report = parseReport(await request.json().catch(() => undefined));
    if (!report) return fail('bad-request');

    // Keyed by address only for the length of the window; never stored.
    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    if (
      env.RATE_LIMITER &&
      !(await env.RATE_LIMITER.limit({ key: ip })).success
    )
      return fail('too-many');

    if (!(await passesTurnstile(report.token, env.TURNSTILE_SECRET)))
      return fail('failed-check');

    const response = await fileIssue(report, env);
    if (!response.ok) {
      // The status only: the response could echo the report back.
      console.error(`GitHub refused the issue: ${response.status}`);
      return fail('unavailable');
    }
    const issue = (await response.json()) as { html_url: string };
    return Response.json({ url: issue.html_url }, { status: 201 });
  },
};
