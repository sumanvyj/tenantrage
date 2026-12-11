import {
  inPlace,
  isIn,
  LOCALES,
  PLACE_IDS,
  slugOf,
  tenantIssues,
} from '@tenantrage/shared';
import { describe, expect, it } from 'vitest';
import { MESSAGES } from './i18n/I18nProvider.tsx';
import { localizeIssue } from './i18n/localizeIssue.ts';
import { STEPS_ON_GUIDE } from './features/discovery/IssueDetailPage.tsx';
import { pages, sitemap } from './prerender.tsx';

const DIR = { CA: 'california/', SF: 'california/san-francisco/' };
const prefix = (l: string) => (l === 'en' ? '' : `${l.toLowerCase()}/`);
const text = (html: string) => {
  const el = document.createElement('div');
  el.innerHTML = html;
  return el.textContent!;
};

describe('build-time pages', () => {
  const all = pages();
  const byFile = new Map(all.map((p) => [p.file, p]));
  const guides = PLACE_IDS.flatMap((place) =>
    tenantIssues
      .filter((i) => isIn(i, place))
      .map((issue) => ({ place, issue })),
  );
  // Home, and a list and a 404 page per place and language.
  const perLocale = guides.length + PLACE_IDS.length + 2;

  it('writes each page once in each language', () => {
    expect(all).toHaveLength(perLocale * LOCALES.length);
    expect(byFile.size).toBe(all.length);
    for (const locale of LOCALES)
      for (const file of ['index.html', '404.html', 'california/index.html'])
        expect(byFile.get(prefix(locale) + file)?.locale).toBe(locale);
  });

  it.each(LOCALES)('writes every guide for every place in %s', (locale) => {
    for (const { place, issue } of guides) {
      const file = `${prefix(locale)}${DIR[place]}${slugOf(issue)}/index.html`;
      const page = byFile.get(file)!;
      const shown = inPlace(localizeIssue(issue, locale).issue, place);
      const body = text(page.body);
      expect(/<h1[^>]*>(.*?)<\/h1>/.exec(page.body)?.[1] && body).toContain(
        shown.title,
      );
      expect(body).toContain(shown.summary);
      for (const r of shown.escalationResources)
        if (
          issue.workflow !== 'guided' ||
          issue.urgent ||
          STEPS_ON_GUIDE.includes(issue.id)
        )
          expect(body).toContain(r.title);
      if (STEPS_ON_GUIDE.includes(issue.id))
        for (const step of shown.actionSteps)
          expect(body).toContain(step.description);
      for (const s of shown.local?.steps ?? [])
        expect(body).toContain(s.description);
      const url = `https://tenantrage.org/${file.replace('index.html', '')}`;
      expect(page.head).toContain(`rel="canonical" href="${url}"`);
      expect(page.head).toContain(`hreflang="${locale}" href="${url}"`);
      expect(page.head).toContain('"@type": "WebPage"');
      expect(page.head).toContain(`"inLanguage": "${locale}"`);
    }
  });

  it('links only to pages that exist, in the page’s language', () => {
    for (const page of all) {
      for (const [, href] of page.body.matchAll(/href="(\/[^"#]*)"/g)) {
        expect(byFile.get(`${href!.slice(1)}index.html`)?.locale).toBe(
          page.locale,
        );
      }
    }
  });

  it('shows San Francisco’s numbers on the statewide urgent guides', () => {
    for (const locale of LOCALES)
      for (const id of ['eviction-notice', 'lockout-or-threats']) {
        const page = byFile.get(
          `${prefix(locale)}california/${id}/index.html`,
        )!;
        const body = text(page.body);
        expect(body).toContain(MESSAGES[locale].places.inCity.SF);
        expect(body).toContain('415-659-9184');
        expect(body).toContain('LawHelpCA');
        // Above everything else the guide says.
        expect(body.indexOf('415-659-9184')).toBeLessThan(
          body.indexOf(MESSAGES[locale].detail.stepsTitle),
        );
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

  it('keeps 404 pages out of search', () => {
    for (const locale of LOCALES) {
      const page = byFile.get(`${prefix(locale)}404.html`)!;
      expect(page.head).toContain('noindex');
      expect(page.head).not.toMatch(/canonical|hreflang/);
      expect(page.body).toContain(MESSAGES[locale].notFound.title);
    }
  });

  it('puts every indexable page in the sitemap', () => {
    const locs = [...sitemap().matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const canonical = all.flatMap(
      (p) => /rel="canonical" href="(.*?)"/.exec(p.head)?.[1] ?? [],
    );
    expect(locs.toSorted()).toEqual(canonical.toSorted());
    expect(locs).toHaveLength((perLocale - 1) * LOCALES.length);
    expect(locs.join()).not.toMatch(/#|\/case\/|\/issues\//);
  });
});
