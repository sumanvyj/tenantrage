// Fails the build when development fixtures reach the production bundle.
// packages/shared re-exports them for tests; the app must tree-shake them
// away (packages/shared/package.json sets "sideEffects": false).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Strings that only appear in packages/shared/src/fixtures.ts.
export const fixtureMarkers = [
  'example.com/fixture',
  'FAKE SOURCE',
  'This is not real law',
];

export function findFixtureLeaks(dir: string): string[] {
  const leaks: string[] = [];
  for (const entry of readdirSync(dir, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile() || !/\.(js|html|css)$/.test(entry.name)) continue;
    const path = join(entry.parentPath, entry.name);
    const text = readFileSync(path, 'utf8');
    for (const marker of fixtureMarkers) {
      if (text.includes(marker)) leaks.push(`${path}: ${marker}`);
    }
  }
  return leaks;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = fileURLToPath(new URL('../apps/web/dist', import.meta.url));
  const leaks = findFixtureLeaks(dist);
  if (leaks.length) {
    console.error(
      `Test fixtures found in the production bundle:\n${leaks.join('\n')}`,
    );
    process.exit(1);
  }
  console.log('No test fixtures in apps/web/dist.');
}
