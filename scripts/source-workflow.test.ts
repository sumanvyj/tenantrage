import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

type Call = { method: string; args: Record<string, unknown> };

async function runReporter(options: {
  report: string;
  existing?: {
    number: number;
    body: string;
    user?: { login: string };
    pull_request?: unknown;
  }[];
  comments?: { id: number; user: { login: string }; body: string }[];
  missingLabel?: boolean;
}) {
  const workflow = readFileSync(
    new URL('../.github/workflows/check-sources.yml', import.meta.url),
    'utf8',
  );
  const block = workflow.split('          script: |\n')[1];
  assert.ok(block, 'Expected an embedded GitHub issue reporter');
  const script = block
    .split('\n')
    .map((line) => line.slice(12))
    .join('\n');
  const calls: Call[] = [];
  const record = (method: string) => async (args: Record<string, unknown>) => {
    calls.push({ method, args });
    if (method === 'getLabel' && options.missingLabel) {
      throw Object.assign(new Error('Not Found'), { status: 404 });
    }
    return { data: { number: 42 } };
  };
  const methods = Object.fromEntries(
    [
      'getLabel',
      'createLabel',
      'listForRepo',
      'listComments',
      'create',
      'update',
      'createComment',
      'updateComment',
      'deleteComment',
    ].map((name) => [name, record(name)]),
  );
  const execute = new Function(
    'require',
    'github',
    'context',
    'process',
    `return (async () => {${script}})()`,
  );
  await execute(
    () => ({ readFileSync: () => options.report }),
    {
      rest: { issues: methods },
      paginate: async (method: unknown) =>
        method === methods.listForRepo
          ? (options.existing ?? [])
          : (options.comments ?? []),
    },
    {
      repo: { owner: 'example', repo: 'catalog' },
      serverUrl: 'https://github.com',
      runId: 123,
    },
    { env: { REPORT_AVAILABLE: 'true' } },
  );
  return calls;
}

test('workflow creates a labelled issue and preserves a long report in continuation comments', async () => {
  const report = Array.from(
    { length: 2000 },
    (_, i) => `- Source ${i}: ${'quote-missing '.repeat(5)}`,
  ).join('\n');
  const calls = await runReporter({ report, missingLabel: true });
  assert.ok(calls.some((call) => call.method === 'createLabel'));
  const created = calls.find((call) => call.method === 'create');
  assert.deepEqual(created?.args.labels, ['source-check']);
  const bodies = calls
    .filter((call) => ['create', 'createComment'].includes(call.method))
    .map((call) => String(call.args.body));
  assert.ok(bodies.length > 1);
  assert.ok(bodies.every((body) => body.length < 65536));
  for (const line of report.split('\n')) {
    assert.ok(
      bodies.some((body) => body.includes(line)),
      line,
    );
  }
});

const marker = '<!-- automated-legal-source-check -->';
const bot = { login: 'github-actions[bot]' };

test('workflow reuses its own open labelled issue and removes only obsolete bot continuation comments', async () => {
  const calls = await runReporter({
    report: 'A short report',
    existing: [
      { number: 5, body: 'A person filed this', user: { login: 'reviewer' } },
      { number: 7, body: `${marker}\nOld report`, user: bot },
    ],
    comments: [
      {
        id: 8,
        user: { login: 'github-actions[bot]' },
        body: '<!-- source-check-continuation:1 --> old report',
      },
      {
        id: 9,
        user: { login: 'reviewer' },
        body: 'Keep this review',
      },
    ],
  });
  assert.equal(
    calls.find((call) => call.method === 'update')?.args.issue_number,
    7,
  );
  assert.equal(
    calls.some((call) => call.method === 'create'),
    false,
  );
  assert.deepEqual(
    calls
      .filter((call) => call.method === 'deleteComment')
      .map((call) => call.args.comment_id),
    [8],
  );
});

test('workflow never overwrites a labelled issue a person wrote', async () => {
  const calls = await runReporter({
    report: 'A short report',
    existing: [
      // A person's issue, even one quoting the automation marker.
      { number: 5, body: 'Please look at the sources', user: { login: 'a' } },
      { number: 6, body: `Copied: ${marker}`, user: { login: 'reviewer' } },
      // A bot-authored pull request is not an issue to update.
      { number: 7, body: marker, user: bot, pull_request: {} },
      // A bot issue without the marker is not ours to overwrite either.
      { number: 8, body: 'Another automation', user: bot },
    ],
  });
  assert.equal(
    calls.some((call) => call.method === 'update'),
    false,
  );
  const created = calls.find((call) => call.method === 'create');
  assert.deepEqual(created?.args.labels, ['source-check']);
  assert.ok(String(created?.args.body).startsWith(marker));
});
