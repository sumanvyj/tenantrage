// Writes the build-time pages: dist/index.html, one dist/issues/<id>/
// index.html per guide, dist/case/index.html, dist/404.html and the sitemap.
// Runs after `vite build` (the app) and `vite build --ssr` (src/prerender.tsx).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const ssr = join(root, 'dist-ssr');

const { pages, sitemap } = (await import(
  pathToFileURL(join(ssr, 'prerender.js')).href
)) as typeof import('../src/prerender.tsx');

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const HEAD = /<!-- page-head -->[\s\S]*?<!-- \/page-head -->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT))
  throw new Error('index.html is missing the page-head markers or #root');

let count = 0;
for (const page of pages()) {
  const html = template
    .replace(HEAD, () => page.head)
    .replace(ROOT, () => `<div id="root">${page.body}</div>`);
  const out = join(dist, page.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  count++;
}
writeFileSync(join(dist, 'sitemap.xml'), sitemap());
rmSync(ssr, { recursive: true, force: true });
console.log(`Wrote ${count} pages and sitemap.xml.`);
