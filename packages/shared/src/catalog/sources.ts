// Shared source and resource helpers for the informational catalog entries.
// Every quote must appear verbatim on the linked page; sources stay 'ai-only'
// unless a person also checks them; that isn't required to publish.

import type { Jurisdiction, LegalSource, Resource } from '../types.ts';

export const CHECKED_ON = '2026-12-03';

export const AG_TENANTS_URL = 'https://oag.ca.gov/tenants';
export const SF_GOV = 'https://www.sf.gov/';

export const pageSource = (
  id: string,
  jurisdiction: Jurisdiction,
  url: string,
  title: string,
  citation: string,
  quote: string,
): LegalSource => ({
  id,
  title,
  citation,
  url,
  jurisdiction,
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

/**
 * Marks a helper-built source as re-checked on a later date (the page was
 * fetched again and the quote still matches). Stays 'ai-only'.
 */
export const rechecked = (
  source: LegalSource,
  checkedOn: string,
): LegalSource => ({
  ...source,
  checkedOn,
});

/** A quote from the California Attorney General's tenant rights page. */
export const agSource = (id: string, citation: string, quote: string) =>
  pageSource(
    id,
    'CA',
    AG_TENANTS_URL,
    'California Attorney General: Tenants’ Rights',
    `${citation} (as summarized by the Attorney General)`,
    quote,
  );

/** A quote from an SF Rent Board page on sf.gov (slug without leading slash). */
export const sfSource = (
  id: string,
  slug: string,
  title: string,
  citation: string,
  quote: string,
) => pageSource(id, 'SF', `${SF_GOV}${slug}`, title, citation, quote);

export const rentBoardCounseling: Resource = {
  title: 'SF Rent Board counseling',
  description:
    'Call 415-252-4600 or visit 25 Van Ness Avenue, Suite 700, San Francisco, CA 94102 for free general information about San Francisco’s Rent Ordinance. Counselors cannot give legal advice. Check the website for current hours.',
  url: `${SF_GOV}speak-rent-board-counselor`,
};

export const evictionNoticeHelp: Resource = {
  title: 'SF Rent Board: What to do with an eviction notice',
  description:
    'If you get court eviction papers (called an Unlawful Detainer), call the Eviction Defense Collaborative right away at 415-659-9184.',
  url: `${SF_GOV}information--what-do-eviction-notice`,
};

export const lawHelpCA: Resource = {
  title: 'LawHelpCA: Find free legal aid',
  description:
    'Find free or low-cost legal help near you. Recommended by the California Attorney General.',
  url: 'https://www.lawhelpca.org/',
};

// The Attorney General's own fallback (oag.ca.gov/tenants): "If you are unable
// to find legal assistance, consult the California Courts' self-help resources
// for tenants facing evictions."
export const courtsEvictionHelp: Resource = {
  title: 'California Courts: The eviction process for tenants',
  description:
    'If you cannot find legal help, read the courts’ self-help guide for tenants facing eviction.',
  url: 'https://selfhelp.courts.ca.gov/eviction-tenant',
};

export const courtsSelfHelp: Resource = {
  title: 'California Courts: Find your self-help center',
  description:
    'If you cannot find legal help, your local court’s self-help center can give you free legal information.',
  url: 'https://selfhelp.courts.ca.gov/self-help/find-self-help',
};

export const agTenantsResource: Resource = {
  title: 'California Attorney General: Tenants’ Rights',
  description:
    'Read a plain-language overview of California tenant rights, with links to Know Your Rights guides.',
  url: AG_TENANTS_URL,
};
