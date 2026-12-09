// Regenerates packages/shared/src/catalog/translations/english-snapshot.json,
// the English text that catalog translations line up with by position.
// Run it (pnpm translations:snapshot) only after re-checking the translations.
import { writeFile } from 'node:fs/promises';
import { format } from 'prettier';
import { tenantIssues } from '../packages/shared/src/catalog/index.ts';
import { englishSnapshot } from '../packages/shared/src/catalog/translations/englishSnapshot.ts';

const target = new URL(
  '../packages/shared/src/catalog/translations/english-snapshot.json',
  import.meta.url,
);
const json = JSON.stringify(englishSnapshot(tenantIssues), null, 2);
await writeFile(target, await format(json, { parser: 'json' }));
console.log(`Wrote ${target.pathname}`);
