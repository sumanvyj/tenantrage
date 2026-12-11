import { tenantIssues } from '@tenantrage/shared';
import { describe, expect, it } from 'vitest';
import { pages, sitemap } from './prerender.tsx';

describe('build-time pages', () => {
  const all = pages();
  const byFile = new Map(all.map((p) => [p.file, p]));

  it('writes home, every guide, the case page and 404', () => {
    expect(all).toHaveLength(tenantIssues.length + 3);
    for (const issue of tenantIssues) {
      const page = byFile.get(`issues/${issue.id}/index.html`);
      const h1 = /<h1 class="detail-title"[^>]*>([^<]*)<\/h1>/.exec(page!.body);
      expect(h1?.[1]).toBe(issue.title.replaceAll("'", '&#x27;'));
      expect(page?.head).toContain('rel="canonical"');
      expect(page?.head).toContain('"@type": "WebPage"');
    }
  });

  it('leaves the AI prompts out, so they are not indexed', () => {
    for (const page of all) expect(page.body).not.toContain('AI chat');
  });

  it('lists the featured guides on the home page', () => {
    const home = byFile.get('index.html')!;
    expect(home.head).toContain('"@type": "ItemList"');
    const featured = tenantIssues.filter((i) => i.featured);
    expect(home.head.match(/"@type": "ListItem"/g)).toHaveLength(
      featured.length,
    );
  });

  it('keeps case steps and 404 out of search, with no guide in the case page', () => {
    const casePage = byFile.get('case/index.html')!;
    expect(casePage.body).toBe('');
    expect(casePage.head).toContain('noindex');
    expect(casePage.head).not.toContain('canonical');
    const notFound = byFile.get('404.html')!;
    expect(notFound.head).toContain('noindex');
    expect(notFound.body).not.toContain('detail-title');
  });

  it('puts every indexable page in the sitemap', () => {
    const xml = sitemap();
    expect(xml.match(/<loc>/g)).toHaveLength(tenantIssues.length + 1);
    expect(xml).not.toContain('/case/');
  });
});
