import assert from 'node:assert/strict';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { findFixtureLeaks, fixtureMarkers } from './check-bundle.ts';

test('fixture markers are real strings from the shared fixtures', () => {
  const fixtures = readFileSync(
    new URL('../packages/shared/src/fixtures.ts', import.meta.url),
    'utf8',
  );
  for (const marker of fixtureMarkers) assert.ok(fixtures.includes(marker));
});

test('the bundle check flags fixture text in built assets only', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tenantrage-bundle-'));
  try {
    mkdirSync(join(dir, 'assets'));
    writeFileSync(join(dir, 'assets', 'clean.js'), 'console.log("ok")');
    writeFileSync(join(dir, 'assets', 'app.js.map'), 'FAKE SOURCE');
    assert.deepEqual(findFixtureLeaks(dir), []);
    writeFileSync(
      join(dir, 'assets', 'index.js'),
      'const s={url:`https://example.com/fixture/${id}`}',
    );
    assert.deepEqual(findFixtureLeaks(dir), [
      `${join(dir, 'assets', 'index.js')}: example.com/fixture`,
    ]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the shared package is marked side-effect free so fixtures tree-shake', () => {
  const pkg = JSON.parse(
    readFileSync(
      new URL('../packages/shared/package.json', import.meta.url),
      'utf8',
    ),
  ) as { sideEffects?: unknown };
  assert.equal(pkg.sideEffects, false);
});
