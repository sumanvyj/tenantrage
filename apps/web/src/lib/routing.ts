import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'issue'; id: string }
  | { name: 'intake'; id: string }
  | { name: 'plan'; id: string }
  | { name: 'not-found' };

/** Where the site lives, e.g. `/rage-against-the-landlord/`. Ends in `/`. */
export const BASE = import.meta.env.BASE_URL;

/**
 * The one page that holds every case. Which guide, which case and which step
 * stay after the `#`, so they never reach the server or show up in a referrer.
 */
export const CASE_PATH = 'case/';

const decode = (part: string): string | undefined => {
  try {
    return decodeURIComponent(part);
  } catch {
    // A malformed escape like `%` or a cut-off `%E0%A4%A` throws URIError.
    return undefined;
  }
};

/** `#/issues/:id/intake` or `#/issues/:id/plan` (and `#/`, `#/issues/:id`). */
function parseHash(hash: string): Route | undefined {
  const path = hash.replace(/^#/, '').replace(/\/+$/, '');
  if (!path.startsWith('/')) return undefined; // e.g. #main
  if (path === '') return { name: 'home' };
  const match = /^\/issues\/([^/]+)(?:\/(intake|plan))?$/.exec(path);
  if (!match) return { name: 'not-found' };
  const id = decode(match[1]!);
  if (id === undefined) return { name: 'not-found' };
  const step = match[2] as 'intake' | 'plan' | undefined;
  return { name: step ?? 'issue', id };
}

/** `/base/` is home and `/base/issues/:id/` a guide; case steps use the hash. */
export function parseLocation(pathname: string, hash: string): Route {
  const fromHash = parseHash(hash);
  if (fromHash) return fromHash;
  const under = pathname.startsWith(BASE)
    ? pathname.slice(BASE.length)
    : `${pathname}/` === BASE
      ? ''
      : undefined;
  if (under === undefined) return { name: 'not-found' };
  const path = under.replace(/(^|\/)index\.html$/, '').replace(/\/+$/, '');
  if (path === '') return { name: 'home' };
  const match = /^issues\/([^/]+)$/.exec(path);
  const id = match && decode(match[1]!);
  return id ? { name: 'issue', id } : { name: 'not-found' };
}

export function hrefFor(route: Route): string {
  switch (route.name) {
    case 'home':
    case 'not-found':
      return BASE;
    case 'issue':
      return `${BASE}issues/${encodeURIComponent(route.id)}/`;
    case 'intake':
      return `${BASE}${CASE_PATH}#/issues/${encodeURIComponent(route.id)}/intake`;
    case 'plan':
      return `${BASE}${CASE_PATH}#/issues/${encodeURIComponent(route.id)}/plan`;
  }
}

// pushState and replaceState fire no event, so the router listens for this.
const ROUTE_CHANGE = 'ratl:routechange';

/** Moves to a page without reloading, so answers in memory are kept. */
export function navigate(route: Route, options: { replace?: boolean } = {}) {
  goTo(hrefFor(route), options);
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
    !url.hash.startsWith('#/')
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
    const off = onRouteChange(() => {
      setRoute(currentRoute());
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
