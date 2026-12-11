// The page's <head> metadata: title, description, canonical URL, link-preview
// tags and whether search engines may index it. Built once per route, both
// at build time (each guide's own HTML file) and in the browser as the
// tenant moves between pages.

import { LOCALES, type Locale, type TenantIssue } from '@tenantrage/shared';
import { titleWithPlace } from '../i18n/localizeIssue.ts';
import type { Messages } from '../i18n/messages/en.ts';
import { hrefFor, type Route } from './routing.ts';

export const SITE_ORIGIN = 'https://tenantrage.org';

/** The full public URL of a path on this site. */
export const absoluteUrl = (href: string) => `${SITE_ORIGIN}${href}`;

export interface Head {
  title: string;
  description: string;
  /** Canonical and og:url. Only for pages that should be indexed. */
  url?: string;
  /** This page in every language, for pages that should be indexed. */
  alternates?: { hreflang: string; href: string }[];
  locale: Locale;
  /** Plans and "not found" stay out of search results. */
  noindex: boolean;
}

/** Languages as link previews name them. */
const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  'zh-Hant': 'zh_TW',
  es: 'es_US',
  fil: 'fil_PH',
  vi: 'vi_VN',
};

/** The addresses of a page that should be indexed. */
const indexed = (route: Route, locale: Locale) => ({
  url: absoluteUrl(hrefFor(route, locale)),
  alternates: [
    ...LOCALES.map((l) => ({
      hreflang: l as string,
      href: absoluteUrl(hrefFor(route, l)),
    })),
    { hreflang: 'x-default', href: absoluteUrl(hrefFor(route)) },
  ],
  locale,
  noindex: false,
});

/**
 * `issue` is the route's guide, already in the reader's language and for the
 * route's place.
 */
export function headFor(
  t: Messages,
  route: Route,
  issue: TenantIssue | undefined,
  locale: Locale,
): Head {
  const site = { description: t.meta.description, locale, noindex: true };
  if (route.name === 'home')
    return {
      title: t.meta.documentTitle,
      description: t.meta.description,
      ...indexed(route, locale),
    };
  if (route.name === 'place')
    return {
      title: t.meta.pageTitle(t.places.title[route.place]),
      description: t.meta.description,
      ...indexed(route, locale),
    };
  if (!issue || route.name === 'not-found')
    return { ...site, title: t.meta.pageTitle(t.notFound.title) };
  const title = titleWithPlace(issue, t);
  if (route.name === 'intake')
    return { ...site, title: t.meta.pageTitle(t.meta.intakeTitle(title)) };
  if (route.name === 'plan')
    return { ...site, title: t.meta.pageTitle(t.meta.planTitle(title)) };
  return {
    title: t.meta.pageTitle(title),
    description: issue.shortDescription,
    ...indexed(route, locale),
  };
}

function setTag(
  selector: string,
  create: () => HTMLElement,
  attr: string,
  value: string | undefined,
) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (value === undefined) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.append(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key: 'name' | 'property', value: string) => () => {
  const el = document.createElement('meta');
  el.setAttribute(key, value);
  return el;
};

/** Updates the live document's head after moving to another page. */
export function applyHead(head: Head) {
  document.title = head.title;
  // Structured data written at build time describes only the page it came
  // with. After moving elsewhere in the app it would be wrong, so drop it.
  for (const el of document.head.querySelectorAll<HTMLElement>(
    'script[type="application/ld+json"]',
  ))
    if (el.dataset.page !== (head.url ?? '')) el.remove();
  setTag(
    'meta[name="description"]',
    meta('name', 'description'),
    'content',
    head.description,
  );
  setTag(
    'meta[name="robots"]',
    meta('name', 'robots'),
    'content',
    head.noindex ? 'noindex' : undefined,
  );
  setTag(
    'link[rel="canonical"]',
    () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
    'href',
    head.url,
  );
  setTag(
    'meta[property="og:title"]',
    meta('property', 'og:title'),
    'content',
    head.title,
  );
  setTag(
    'meta[property="og:description"]',
    meta('property', 'og:description'),
    'content',
    head.description,
  );
  setTag(
    'meta[property="og:url"]',
    meta('property', 'og:url'),
    'content',
    head.url,
  );
  for (const el of document.head.querySelectorAll('link[rel="alternate"]'))
    el.remove();
  for (const { hreflang, href } of head.alternates ?? []) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    link.href = href;
    document.head.append(link);
  }
  setTag(
    'meta[property="og:locale"]',
    meta('property', 'og:locale'),
    'content',
    OG_LOCALE[head.locale],
  );
  for (const el of document.head.querySelectorAll(
    'meta[property="og:locale:alternate"]',
  ))
    el.remove();
  for (const l of otherLocales(head)) {
    const el = meta('property', 'og:locale:alternate')();
    el.setAttribute('content', OG_LOCALE[l]);
    document.head.append(el);
  }
}

/** Languages this page is also in, for link previews. */
const otherLocales = (head: Head) =>
  head.alternates ? LOCALES.filter((l) => l !== head.locale) : [];

const escapeAttr = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

/** JSON safe inside <script>: no `</script>` or `<!--` can end it early. */
const scriptJson = (data: unknown) =>
  JSON.stringify(data, null, 2)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026');

/** The same tags as applyHead, as HTML for a page written at build time. */
export function headHtml(head: Head, jsonLd: unknown[] = []): string {
  const tags = [
    `<title>${escapeAttr(head.title)}</title>`,
    `<meta name="description" content="${escapeAttr(head.description)}" />`,
    head.noindex && `<meta name="robots" content="noindex" />`,
    head.url && `<link rel="canonical" href="${escapeAttr(head.url)}" />`,
    `<meta property="og:title" content="${escapeAttr(head.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(head.description)}" />`,
    head.url && `<meta property="og:url" content="${escapeAttr(head.url)}" />`,
    ...(head.alternates ?? []).map(
      ({ hreflang, href }) =>
        `<link rel="alternate" hreflang="${hreflang}" href="${escapeAttr(href)}" />`,
    ),
    `<meta property="og:locale" content="${OG_LOCALE[head.locale]}" />`,
    ...otherLocales(head).map(
      (l) =>
        `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`,
    ),
    // Tagged with the page it describes, so applyHead can drop it later.
    ...jsonLd.map(
      (data) =>
        `<script type="application/ld+json" data-page="${escapeAttr(head.url ?? '')}">\n${scriptJson(data)}\n</script>`,
    ),
  ];
  return tags.filter(Boolean).join('\n    ');
}
