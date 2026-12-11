import { inPlace, LOCALES, tenantIssues } from '@tenantrage/shared';
import { afterEach, describe, expect, it } from 'vitest';
import { en } from '../i18n/messages/en.ts';
import { applyHead, headFor, headHtml } from './head.ts';
import { MESSAGES } from '../i18n/I18nProvider.tsx';
import { guideRoute } from './routing.ts';

const issue = tenantIssues[0]!;

afterEach(() => {
  document.head.innerHTML = '';
});

const route = guideRoute(issue);

describe('headFor', () => {
  it('indexes public pages with their own canonical URL', () => {
    const home = headFor(en, { name: 'home' }, undefined, 'en');
    expect(home.noindex).toBe(false);
    expect(home.url).toBe('https://tenantrage.org/');

    const city = headFor(en, { name: 'place', place: 'SF' }, undefined, 'es');
    expect(city.url).toBe(
      'https://tenantrage.org/es/california/san-francisco/',
    );

    const guide = headFor(en, route, issue, 'en');
    expect(guide.noindex).toBe(false);
    expect(guide.url).toBe(`https://tenantrage.org/california/${issue.id}/`);
    expect(guide.description).toBe(issue.shortDescription);
  });

  it('lists every language of a page, itself included', () => {
    const es = headFor(MESSAGES.es, route, issue, 'es');
    expect(es.alternates).toHaveLength(LOCALES.length + 1);
    expect(es.alternates).toContainEqual({ hreflang: 'es', href: es.url });
    expect(es.alternates).toContainEqual({
      hreflang: 'zh-Hant',
      href: `https://tenantrage.org/zh-hant/california/${issue.id}/`,
    });
    // All the same list, as search engines need.
    expect(headFor(en, route, issue, 'en').alternates).toEqual(es.alternates);
  });

  it('names the city in the title of its version of a guide', () => {
    const mold = tenantIssues.find((i) => i.id === 'mold')!;
    const sf = inPlace(mold, 'SF');
    expect(headFor(en, guideRoute(sf), sf, 'en').title).toContain(
      '(San Francisco)',
    );
    const heat = tenantIssues.find((i) => i.id === 'sf-no-heat')!;
    expect(
      headFor(en, guideRoute(heat), heat, 'en').title.match(/San Francisco/g),
    ).toHaveLength(1);
  });

  it('keeps plans and missing pages out of search results', () => {
    for (const r of [
      { ...route, name: 'intake' },
      { ...route, name: 'plan' },
      { name: 'not-found' },
    ] as const) {
      const head = headFor(en, r, issue, 'en');
      expect(head.noindex).toBe(true);
      expect(head.url).toBeUndefined();
      expect(head.alternates).toBeUndefined();
    }
  });
});

describe('headHtml', () => {
  it('escapes text and keeps JSON-LD from closing its script early', () => {
    const html = headHtml(
      { title: 'A "b" <c>', description: 'd & e', noindex: true, locale: 'en' },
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
    const home = headFor(en, { name: 'home' }, undefined, 'en');
    document.head.innerHTML = headHtml(home, [{ '@type': 'WebApplication' }]);

    applyHead(home);
    expect(
      document.querySelectorAll('script[type="application/ld+json"]'),
    ).toHaveLength(1);
    expect(document.querySelectorAll('link[rel="alternate"]')).toHaveLength(
      LOCALES.length + 1,
    );
    expect(
      document.querySelectorAll('meta[property="og:locale:alternate"]'),
    ).toHaveLength(LOCALES.length - 1);

    applyHead(headFor(en, { ...route, name: 'intake' }, issue, 'es'));
    expect(
      document.querySelector('script[type="application/ld+json"]'),
    ).toBeNull();
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
    expect(
      document.querySelector('meta[name="robots"]')?.getAttribute('content'),
    ).toBe('noindex');
    expect(document.querySelector('link[rel="alternate"]')).toBeNull();
    expect(
      document
        .querySelector('meta[property="og:locale"]')
        ?.getAttribute('content'),
    ).toBe('es_US');
    expect(document.querySelectorAll('meta[name="description"]')).toHaveLength(
      1,
    );
  });
});
