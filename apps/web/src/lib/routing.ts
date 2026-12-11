import { useEffect, useState } from 'react';
import {
  LOCALES,
  PLACE_IDS,
  placeOf,
  PLACES,
  slugOf,
  type Jurisdiction,
  type Locale,
  type TenantIssue,
} from '@tenantrage/shared';

/** A guide's page, or the tenant's questions or plan on it. */
export interface GuideRoute {
  name: 'issue' | 'intake' | 'plan';
  place: Jurisdiction;
  slug: string;
  /** Which of the tenant's plans from this guide, if not the first. */
  n?: number;
}

export type Route =
  | { name: 'home' }
  | { name: 'place'; place: Jurisdiction }
  | GuideRoute
  | { name: 'not-found' };

/** Where the site lives, e.g. `/`. Ends in `/`. */
export const BASE = import.meta.env.BASE_URL;

/**
 * A plan is after the `#` on its guide's page, so which step the tenant is on
 * never reaches the server. Any other fragment isn't ours.
 */
const STEP = /^#(questions|plan)(?:-([2-9]|[1-9]\d+))?$/;
const STEP_ROUTES = { questions: 'intake', plan: 'plan' } as const;

const prefixOf = (locale: Locale) =>
  locale === 'en' ? '' : `${locale.toLowerCase()}/`;

/** `/zh-hant/california/` as `zh-Hant` and `['california']`. */
function splitPath(pathname: string) {
  const under = pathname.startsWith(BASE)
    ? pathname.slice(BASE.length)
    : undefined;
  const parts = (under ?? '')
    .replace(/(^|\/)index\.html$/, '')
    .split('/')
    .filter(Boolean);
  const locale =
    LOCALES.find((l) => l !== 'en' && l.toLowerCase() === parts[0]) ?? 'en';
  if (locale !== 'en') parts.shift();
  // Off the site altogether: matches no route.
  return { locale, parts: under === undefined ? [''] : parts };
}

/** The language a link is in. Only the home page follows the browser's. */
export const localeFromPath = (pathname: string): Locale =>
  splitPath(pathname).locale;

/** The same page in another language. */
export function inLocale(pathname: string, locale: Locale): string {
  const { parts } = splitPath(pathname);
  return BASE + prefixOf(locale) + parts.map((p) => `${p}/`).join('');
}

const placeBySlug = (slug: string | undefined, parent?: Jurisdiction) =>
  PLACE_IDS.find(
    (id) => PLACES[id].slug === slug && PLACES[id].parent === parent,
  );

export function parseLocation(pathname: string, hash: string): Route {
  const { parts } = splitPath(pathname);
  if (parts.length === 0) return { name: 'home' };
  let place = placeBySlug(parts[0]);
  if (!place) return { name: 'not-found' };
  let rest = parts.slice(1);
  const city = placeBySlug(rest[0], place);
  if (city) {
    place = city;
    rest = rest.slice(1);
  }
  if (rest.length === 0) return { name: 'place', place };
  if (rest.length > 1) return { name: 'not-found' };
  const guide = { place, slug: rest[0]! };
  const step = STEP.exec(hash);
  if (!step) return { name: 'issue', ...guide };
  return {
    name: STEP_ROUTES[step[1] as 'questions' | 'plan'],
    ...guide,
    ...(step[2] && { n: Number(step[2]) }),
  };
}

const placePath = (place: Jurisdiction): string => {
  const { slug, parent } = PLACES[place];
  return `${parent ? placePath(parent) : ''}${slug}/`;
};

export function hrefFor(route: Route, locale: Locale = 'en'): string {
  const start = BASE + prefixOf(locale);
  if (route.name === 'home' || route.name === 'not-found') return start;
  if (route.name === 'place') return start + placePath(route.place);
  const guide = `${start}${placePath(route.place)}${route.slug}/`;
  if (route.name === 'issue') return guide;
  const step = route.name === 'intake' ? 'questions' : 'plan';
  return `${guide}#${step}${route.n && route.n > 1 ? `-${route.n}` : ''}`;
}

/** A guide's page, in the place this version of it is for. */
export const guideRoute = (
  issue: TenantIssue,
  place: Jurisdiction = placeOf(issue),
): GuideRoute => ({ name: 'issue', place, slug: slugOf(issue) });

/** The same whatever language the page is in. */
const routeKey = (route: Route) => hrefFor(route) + route.name;

// pushState and replaceState fire no event, so the router listens for this.
const ROUTE_CHANGE = 'tenantrage:routechange';

/** Moves to a page without reloading, so answers in memory are kept. */
export function navigate(route: Route, options: { replace?: boolean } = {}) {
  goTo(hrefFor(route, localeFromPath(window.location.pathname)), options);
}

/** Shows this same page, step and all, in another language. */
export function switchLocale(locale: Locale) {
  const { pathname, hash } = window.location;
  goTo(inLocale(pathname, locale) + hash);
}

function goTo(href: string, { replace = false } = {}) {
  if (replace) window.history.replaceState(null, '', href);
  else window.history.pushState(null, '', href);
  window.dispatchEvent(new Event(ROUTE_CHANGE));
}

/** Every way the route can change: links, back/forward, a typed hash. */
export function onRouteChange(listener: () => void): () => void {
  const events = [ROUTE_CHANGE, 'popstate', 'hashchange'];
  for (const e of events) window.addEventListener(e, listener);
  return () => {
    for (const e of events) window.removeEventListener(e, listener);
  };
}

/**
 * Links in the app are ordinary `<a href>`s, so they work without JavaScript
 * and crawlers can follow them. With JavaScript, a plain click on one of our
 * own pages moves there without a reload.
 */
function interceptLinks(e: MouseEvent) {
  if (
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  )
    return;
  const link = (e.target as Element | null)?.closest?.('a[href]');
  if (!(link instanceof HTMLAnchorElement)) return;
  if (link.target || link.hasAttribute('download')) return;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return;
  if (!url.pathname.startsWith(BASE) && `${url.pathname}/` !== BASE) return;
  // An in-page anchor such as #main is the browser's job.
  if (
    url.pathname === window.location.pathname &&
    url.hash &&
    !STEP.test(url.hash)
  )
    return;
  // Files served next to the app (photo reader, icons) aren't pages.
  if (/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith('.html'))
    return;
  e.preventDefault();
  goTo(url.pathname + url.search + url.hash);
}

const currentRoute = () =>
  parseLocation(window.location.pathname, window.location.hash);

/** The current route. `url` is for rendering pages at build time. */
export function useRoute(url?: string): Route {
  const [route, setRoute] = useState(() => {
    if (url !== undefined || typeof window === 'undefined') {
      const parsed = new URL(url ?? BASE, 'https://example.invalid');
      return parseLocation(parsed.pathname, parsed.hash);
    }
    return currentRoute();
  });

  useEffect(() => {
    let shown = routeKey(currentRoute());
    const off = onRouteChange(() => {
      const next = currentRoute();
      // Another language, or a fragment that isn't ours: the same page.
      if (routeKey(next) === shown) return;
      shown = routeKey(next);
      setRoute(next);
      window.scrollTo(0, 0);
    });
    document.addEventListener('click', interceptLinks);
    return () => {
      off();
      document.removeEventListener('click', interceptLinks);
    };
  }, []);

  return route;
}

/** Today's local calendar date as YYYY-MM-DD. */
export function todayLocal(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
