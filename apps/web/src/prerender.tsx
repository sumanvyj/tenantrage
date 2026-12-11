// Build-time pages. scripts/prerender.ts loads this after `vite build --ssr`
// and writes one HTML file per page and language, so each has its own address,
// title and text before any JavaScript runs. In the browser, main.tsx renders
// the app fresh over this markup.

import { renderToString } from 'react-dom/server';
import {
  inPlace,
  isIn,
  LOCALES,
  PLACE_IDS,
  tenantIssues,
  type Jurisdiction,
  type Locale,
  type TenantIssue,
} from '@tenantrage/shared';
import { App } from './App.tsx';
import { I18nProvider, MESSAGES } from './i18n/I18nProvider.tsx';
import { localizeIssue } from './i18n/localizeIssue.ts';
import { absoluteUrl, headFor, headHtml, type Head } from './lib/head.ts';
import { BASE, guideRoute, hrefFor, type Route } from './lib/routing.ts';

export interface Page {
  /** Output file under dist/, e.g. `es/california/mold/index.html`. */
  file: string;
  locale: Locale;
  /** Tags for the page-head markers in index.html. */
  head: string;
  /** Markup for #root. */
  body: string;
}

const render = (url: string, locale: Locale) =>
  renderToString(
    <I18nProvider initialLocale={locale}>
      <App url={url} />
    </I18nProvider>,
  );

interface PublicPage {
  route: Route;
  place?: Jurisdiction;
  issue?: TenantIssue;
}

/** Every page search engines should find, in each language. */
const PUBLIC_PAGES: PublicPage[] = [
  { route: { name: 'home' } },
  ...PLACE_IDS.map((place): PublicPage => ({
    route: { name: 'place', place },
    place,
  })),
  ...PLACE_IDS.flatMap((place) =>
    tenantIssues
      .filter((issue) => isIn(issue, place))
      .map((issue) => ({ route: guideRoute(issue, place), place, issue })),
  ),
];

const areas = {
  CA: { '@type': 'State', name: 'California' },
  SF: { '@type': 'City', name: 'San Francisco' },
} satisfies Record<Jurisdiction, object>;

function homeJsonLd(locale: Locale) {
  const t = MESSAGES[locale];
  const featured = tenantIssues
    .filter((i) => i.featured)
    .sort((a, b) => a.featured!.rank - b.featured!.rank)
    .map((i) => localizeIssue(i, locale).issue);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Tenant Rage',
      url: absoluteUrl(hrefFor({ name: 'home' }, locale)),
      description: t.meta.description,
      applicationCategory: 'ReferenceApplication',
      operatingSystem: 'Any',
      inLanguage: LOCALES,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      areaServed: areas.CA,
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
        url: absoluteUrl(hrefFor(guideRoute(issue), locale)),
      })),
    },
  ];
}

/** A guide, or a place's list of them. */
const pageJsonLd = (name: string, head: Head, place: Jurisdiction) => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description: head.description,
    url: head.url,
    inLanguage: head.locale,
    spatialCoverage: areas[place],
    isPartOf: {
      '@type': 'WebSite',
      name: 'Tenant Rage',
      url: absoluteUrl(hrefFor({ name: 'home' }, head.locale)),
    },
  },
];

function publicPage({ route, place, issue }: PublicPage, locale: Locale): Page {
  const t = MESSAGES[locale];
  const href = hrefFor(route, locale);
  const shown =
    issue && place && inPlace(localizeIssue(issue, locale).issue, place);
  const head = headFor(t, route, shown, locale);
  return {
    file: `${href.slice(BASE.length)}index.html`,
    locale,
    head: headHtml(
      head,
      place
        ? pageJsonLd(shown?.title ?? t.places.title[place], head, place)
        : homeJsonLd(locale),
    ),
    body: render(href, locale),
  };
}

/** Cloudflare serves the nearest one up the path, so it's in the language. */
function notFoundPage(locale: Locale): Page {
  const home = hrefFor({ name: 'home' }, locale);
  return {
    file: `${home.slice(BASE.length)}404.html`,
    locale,
    head: headHtml(
      headFor(MESSAGES[locale], { name: 'not-found' }, undefined, locale),
    ),
    body: render(`${home}not-found/`, locale),
  };
}

export function pages(): Page[] {
  return LOCALES.flatMap((locale) => [
    ...PUBLIC_PAGES.map((p) => publicPage(p, locale)),
    notFoundPage(locale),
  ]);
}

/** Every page search engines should find. No lastmod: we don't track it. */
export function sitemap(): string {
  const urls = LOCALES.flatMap((locale) =>
    PUBLIC_PAGES.map(
      ({ route }) =>
        `  <url><loc>${absoluteUrl(hrefFor(route, locale))}</loc></url>`,
    ),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}
