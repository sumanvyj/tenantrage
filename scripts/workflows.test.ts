import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (name: string) =>
  readFileSync(
    new URL(`../.github/workflows/${name}`, import.meta.url),
    'utf8',
  );

/** Lines of the block that starts at `header` (exact line), up to the next line at the same or lower indent. */
function block(yaml: string, header: string): string[] {
  const lines = yaml.split('\n');
  const start = lines.indexOf(header);
  assert.notEqual(start, -1, `Expected "${header.trim()}"`);
  const indent = header.length - header.trimStart().length;
  const body: string[] = [];
  for (const line of lines.slice(start + 1)) {
    if (line.trim() && line.length - line.trimStart().length <= indent) break;
    if (line.trim() && !line.trim().startsWith('#')) body.push(line.trim());
  }
  return body;
}

const runSteps = (yaml: string) =>
  yaml
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- run: '))
    .map((line) => line.slice('- run: '.length));

// The root scripts also typecheck and test scripts/ (the source checker);
// `turbo run` alone skips them.
const checks = [
  'pnpm install --frozen-lockfile',
  'pnpm typecheck',
  'pnpm test',
  'pnpm exec prettier --check .',
  'pnpm build',
  'pnpm --filter @tenantrage/worker run bundle',
];

test('deploy runs every root check, and CI runs the same ones', () => {
  const pkg = JSON.parse(
    readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
  ) as { scripts: Record<string, string> };
  assert.match(pkg.scripts.typecheck!, /scripts\/tsconfig\.json/);
  assert.match(pkg.scripts.test!, /scripts\/\*\.test\.ts/);
  assert.deepEqual(runSteps(read('deploy.yml')), checks);
  assert.deepEqual(runSteps(read('ci.yml')), checks);
});

test('CI checks pull requests read-only and cancels superseded runs', () => {
  const ci = read('ci.yml');
  assert.ok(block(ci, 'on:').includes('pull_request:'));
  assert.deepEqual(block(ci, 'permissions:'), ['contents: read']);
  assert.ok(block(ci, 'concurrency:').includes('cancel-in-progress: true'));
  assert.doesNotMatch(ci, /pages|id-token|deploy-pages/);
});

test('only the deploy job sees the Cloudflare token, and it runs no repository code', () => {
  const deploy = read('deploy.yml');
  assert.deepEqual(block(deploy, 'permissions:'), ['contents: read']);
  assert.doesNotMatch(deploy, /: write/);
  const build = block(deploy, '  build:');
  assert.equal(
    build.some((l) => /\$\{\{ secrets\./.test(l)),
    false,
  );
  const job = block(deploy, '  deploy:');
  assert.ok(job.some((l) => l.includes('secrets.CLOUDFLARE_API_TOKEN')));
  assert.equal(deploy.match(/\$\{\{ secrets\./g)?.length, 2);
  // Only the built files from the build job: no checkout, install or scripts.
  assert.equal(
    job.some((l) => /checkout|pnpm/.test(l)),
    false,
  );
  const commands = job.filter((l) => l.startsWith('run: '));
  assert.deepEqual(commands, [
    'run: npx --yes wrangler@4.171.1 deploy dist/index.js --no-bundle',
  ]);
});
