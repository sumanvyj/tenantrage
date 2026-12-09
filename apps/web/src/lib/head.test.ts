import { tenantIssues } from '@ratl/shared';
import { afterEach, describe, expect, it } from 'vitest';
import { en } from '../i18n/messages/en.ts';
import { applyHead, headFor, headHtml } from './head.ts';
import { BASE } from './routing.ts';

const issue = tenantIssues[0]!;

afterEach(() => {
  document.head.innerHTML = '';
});

describe('headFor', () => {
  it('indexes home and guides with their own canonical URL', () => {
    const home = headFor(en, { name: 'home' }, undefined);
    expect(home.noindex).toBe(false);
    expect(home.url).toBe(`https://sumanvyj.github.io${BASE}`);

    const guide = headFor(en, { name: 'issue', id: issue.id }, issue);
    expect(guide.noindex).toBe(false);
    expect(guide.url).toBe(
      `https://sumanvyj.github.io${BASE}issues/${issue.id}/`,
    );
    expect(guide.description).toBe(issue.shortDescription);
  });

  it('keeps case steps and missing pages out of search results', () => {
    for (const route of [
      { name: 'intake', id: issue.id },
      { name: 'plan', id: issue.id },
      { name: 'not-found' },
    ] as const) {
      const head = headFor(en, route, issue);
      expect(head.noindex).toBe(true);
      expect(head.url).toBeUndefined();
    }
  });
});

describe('headHtml', () => {
  it('escapes text and keeps JSON-LD from closing its script early', () => {
    const html = headHtml(
      { title: 'A "b" <c>', description: 'd & e', noindex: true },
      [{ name: '</script><script>alert(1)</script>' }],
    );
    expect(html).toContain('<title>A &quot;b&quot; &lt;c&gt;</title>');
    expect(html).toContain('content="d &amp; e"');
    expect(html).toContain('<meta name="robots" content="noindex" />');
    expect(html).not.toContain('rel="canonical"');
    expect(html.match(/<\/script>/g)).toHaveLength(1);
  });
});

describe('applyHead', () => {
  it('updates tags in place and drops structured data for other pages', () => {
    const home = headFor(en, { name: 'home' }, undefined);
    document.head.innerHTML = headHtml(home, [{ '@type': 'WebApplication' }]);

    applyHead(home);
    expect(
      document.querySelectorAll('script[type="application/ld+json"]'),
    ).toHaveLength(1);

    applyHead(headFor(en, { name: 'intake', id: issue.id }, issue));
    expect(
      document.querySelector('script[type="application/ld+json"]'),
    ).toBeNull();
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
    expect(
      document.querySelector('meta[name="robots"]')?.getAttribute('content'),
    ).toBe('noindex');
    expect(document.querySelectorAll('meta[name="description"]')).toHaveLength(
      1,
    );
  });
});
