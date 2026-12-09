import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import worker, { parseReport, type Env } from './index.ts';

const SITE = 'https://tenantrage.org';
const API = `${SITE}/api/feedback`;

const env = (overrides: Partial<Env> = {}): Env => ({
  GITHUB_REPO: 'owner/repo',
  GITHUB_TOKEN: 'secret-token',
  TURNSTILE_SECRET: 'turnstile-secret',
  ...overrides,
});

const debug = {
  page: `${SITE}/issues/deposit-not-returned/`,
  view: 'issue',
  guide: 'deposit-not-returned',
  language: 'es',
  version: 'abc1234',
  browser: 'Mozilla/5.0',
  screen: '390×760 @3x',
  time: '2026-12-09T10:00:00.000Z',
};

const post = (body: unknown, origin = SITE) =>
  new Request(API, {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

let calls: { url: string; init: RequestInit }[];
let turnstileOk: boolean;
let githubStatus: number;

beforeEach(() => {
  calls = [];
  turnstileOk = true;
  githubStatus = 201;
  vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    if (url.includes('turnstile'))
      return Response.json({ success: turnstileOk });
    return Response.json(
      { html_url: 'https://github.com/owner/repo/issues/7' },
      { status: githubStatus },
    );
  });
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const githubCall = () => calls.find((c) => c.url.includes('api.github.com'));

describe('feedback worker', () => {
  it('files a checked report as an issue and returns its address', async () => {
    const response = await worker.fetch(
      post({ message: 'Wrong deadline @someone', debug, token: 't' }),
      env(),
    );
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({
      url: 'https://github.com/owner/repo/issues/7',
    });

    const call = githubCall()!;
    expect(call.url).toBe('https://api.github.com/repos/owner/repo/issues');
    expect(new Headers(call.init.headers).get('authorization')).toBe(
      'Bearer secret-token',
    );
    const issue = JSON.parse(call.init.body as string);
    expect(issue.title).toBe('Feedback: Wrong deadline @someone');
    expect(issue.labels).toEqual(['feedback']);
    expect(issue.body).toContain('Guide: deposit-not-returned');
    expect(issue.body).toContain('anonymously');
    // Posting must not ping anyone.
    expect(issue.body).not.toContain('@someone');
  });

  it('refuses other sites', async () => {
    const response = await worker.fetch(
      post({ message: 'hi', token: 't' }, 'https://evil.example'),
      env(),
    );
    expect(response.status).toBe(403);
    expect(calls).toEqual([]);
  });

  it('works on any address the site is served from', async () => {
    const preview = 'https://tenantrage.someone.workers.dev';
    const response = await worker.fetch(
      new Request(`${preview}/api/feedback`, {
        method: 'POST',
        headers: { origin: preview },
        body: JSON.stringify({ message: 'hi', token: 't' }),
      }),
      env(),
    );
    expect(response.status).toBe(201);
  });

  it('answers only /api/feedback', async () => {
    const response = await worker.fetch(
      new Request(`${SITE}/api/other`, {
        method: 'POST',
        headers: { origin: SITE },
      }),
      env(),
    );
    expect(response.status).toBe(404);
    expect(calls).toEqual([]);
  });

  it('says which method /api/feedback takes', async () => {
    const response = await worker.fetch(new Request(API), env());
    expect(response.status).toBe(405);
    expect(response.headers.get('allow')).toBe('POST');
    expect(await response.json()).toEqual({ error: 'wrong-method' });
    expect(calls).toEqual([]);
  });

  it('refuses reports that fail the Turnstile check', async () => {
    turnstileOk = false;
    const response = await worker.fetch(
      post({ message: 'hi', token: 't' }),
      env(),
    );
    expect(response.status).toBe(403);
    expect(githubCall()).toBeUndefined();
  });

  it('refuses when the rate limit is hit', async () => {
    const response = await worker.fetch(
      post({ message: 'hi', token: 't' }),
      env({ RATE_LIMITER: { limit: async () => ({ success: false }) } }),
    );
    expect(response.status).toBe(429);
    expect(calls).toEqual([]);
  });

  it('says so when GitHub fails, without logging the report', async () => {
    githubStatus = 401;
    const response = await worker.fetch(
      post({ message: 'private words', token: 't' }),
      env(),
    );
    expect(response.status).toBe(502);
    expect(String(vi.mocked(console.error).mock.calls)).not.toContain(
      'private words',
    );
  });

  it('refuses malformed bodies', async () => {
    const response = await worker.fetch(
      new Request(API, {
        method: 'POST',
        headers: { origin: SITE },
        body: 'not json',
      }),
      env(),
    );
    expect(response.status).toBe(400);
  });
});

describe('parseReport', () => {
  it('needs a message and a token', () => {
    expect(parseReport({ message: '  ', token: 't' })).toBeUndefined();
    expect(parseReport({ message: 'hi' })).toBeUndefined();
    expect(parseReport({ message: 'x'.repeat(5001), token: 't' })).toBe(
      undefined,
    );
    expect(parseReport({ message: ' hi ', token: 't' })).toEqual({
      message: 'hi',
      token: 't',
    });
  });

  it('keeps only known, short page info fields', () => {
    const parsed = parseReport({
      message: 'hi',
      token: 't',
      debug: { ...debug, answers: 'Pat Tenant, 123 Main St' },
    });
    expect(parsed?.debug).toEqual(debug);
    expect(
      parseReport({ message: 'hi', token: 't', debug: { ...debug, page: 7 } }),
    ).toBeUndefined();
    expect(
      parseReport({
        message: 'hi',
        token: 't',
        debug: { ...debug, browser: 'x'.repeat(401) },
      }),
    ).toBeUndefined();
  });
});
