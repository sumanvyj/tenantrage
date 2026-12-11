import { act } from '@testing-library/react';
import type { TenantIssue } from '@tenantrage/shared';
import { guideRoute, hrefFor, type GuideRoute } from './lib/routing.ts';

/** Opens an address, as following a link or going back does. */
export const go = (href: string) =>
  act(() => {
    window.history.pushState(null, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
  });

/** The address of a guide, or a step of it, in its own place. */
export const at = (
  issue: TenantIssue,
  name: GuideRoute['name'] = 'issue',
  n?: number,
) => hrefFor({ ...guideRoute(issue), name, n });

/** Where the app is. */
export const here = () => window.location.pathname + window.location.hash;
