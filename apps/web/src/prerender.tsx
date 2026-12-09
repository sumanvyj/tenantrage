// Build-time pages. scripts/prerender.ts loads this after `vite build --ssr`
// and writes one HTML file per page, so each guide has its own address,
// title and text before any JavaScript runs. In the browser, main.tsx
// renders the app fresh over this markup.

import { renderToString } from 'react-dom/server';
import { tenantIssues, type TenantIssue } from '@ratl/shared';
import { App } from './App.tsx';
import { I18nProvider, MESSAGES } from './i18n/I18nProvider.tsx';
import { absoluteUrl, headFor, headHtml } from './lib/head.ts';
import { BASE, CASE_PATH, hrefFor, type Route } from './lib/routing.ts';

export interface Page {
  /** Output file under dist/, e.g. `issues/foo/index.html`. */
  file: string;
  /** Tags for the page-head markers in index.html. */
  head: string;
  /** Markup for #root. Empty for the case page, which needs answers. */
  body: string;
}

const t = MESSAGES.en;
const SITE = absoluteUrl(BASE);

const render = (url: string) =>
  renderToString(
    <I18nProvider initialLocale="en">
      <App url={url} />
    </I18nProvider>,
  );

const issueById = new Map(tenantIssues.map((i) => [i.id, i]));
const featured = tenantIssues
  .filter((i) => i.featured)
  .sort((a, b) => a.featured!.rank - b.featured!.rank);

function homeJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Rage Against the Landlord',
      url: SITE,
      description: t.meta.description,
      applicationCategory: 'ReferenceApplication',
      operatingSystem: 'Any',
      inLanguage: ['en', 'zh-Hant', 'es', 'fil', 'vi'],
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      areaServed: { '@type': 'City', name: 'San Francisco' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t.discovery.featuredTitle,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: featured.map((issue, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: issue.title,
        description: issue.featured!.hook,
        url: absoluteUrl(hrefFor({ name: 'issue', id: issue.id })),
      })),
    },
  ];
}

function guideJsonLd(issue: TenantIssue) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: issue.title,
      description: issue.shortDescription,
      url: absoluteUrl(hrefFor({ name: 'issue', id: issue.id })),
      inLanguage: 'en',
      isPartOf: {
        '@type': 'WebSite',
        name: 'Rage Against the Landlord',
        url: SITE,
      },
    },
  ];
}

function page(file: string, route: Route, url: string): Page {
  const issue = 'id' in route ? issueById.get(route.id) : undefined;
  const jsonLd =
    route.name === 'home'
      ? homeJsonLd()
      : route.name === 'issue' && issue
        ? guideJsonLd(issue)
        : [];
  return {
    file,
    head: headHtml(headFor(t, route, issue), jsonLd),
    body: render(url),
  };
}

/**
 * The page behind every case step. Which case and step stay in the hash, so
 * the server sends the same file for all of them, with no guide in it.
 */
const casePage = (): Page => ({
  file: `${CASE_PATH}index.html`,
  head: headHtml({
    title: t.meta.documentTitle,
    description: t.meta.description,
    noindex: true,
  }),
  body: '',
});

export function pages(): Page[] {
  const notFound: Route = { name: 'not-found' };
  return [
    page('index.html', { name: 'home' }, BASE),
    ...tenantIssues.map((issue) => {
      const route: Route = { name: 'issue', id: issue.id };
      const href = hrefFor(route);
      return page(`${href.slice(BASE.length)}index.html`, route, href);
    }),
    casePage(),
    page('404.html', notFound, `${BASE}not-found/`),
  ];
}

/** Every page search engines should find. No lastmod: we don't track it. */
export function sitemap(): string {
  const urls = [
    BASE,
    ...tenantIssues.map((i) => hrefFor({ name: 'issue', id: i.id })),
  ].map((href) => `  <url><loc>${absoluteUrl(href)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}
