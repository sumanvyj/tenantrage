// What the rent increase calculator rests on: San Francisco's yearly figures,
// and the sources for what it says. Guides with the calculator list these.

import type { City, LegalSource } from '../types.ts';
import { pageSource, rechecked } from './sources.ts';

const SF_RENT_INCREASES =
  'https://www.sf.gov/learn-about-rent-increases-san-francisco';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-08',
  verifiedBy: 'ai-only',
};

/** A city's yearly limit for rent that starts from `from` to `to`, inclusive. */
export interface RatePeriod {
  from: string;
  to: string;
  percent: number;
  /** The quote that says so. */
  sourceId: string;
}

/**
 * Add each new year when it is published: see docs/methodology.md. The weekly
 * source check fails 90 days before these run out.
 */
export const YEARLY_LIMITS: Record<City, RatePeriod[]> = {
  SF: [
    {
      from: '2026-03-01',
      to: '2027-02-28',
      percent: 1.6,
      sourceId: 'sf-allowed-increase',
    },
    {
      from: '2027-03-01',
      to: '2028-02-29',
      percent: 2.3,
      sourceId: 'sf-allowed-increase-2027',
    },
  ],
};

/**
 * Only state law on a statewide guide. On a city's version, inPlace adds the
 * city's.
 */
export const rentCheckSources: Record<'CA' | City, LegalSource[]> = {
  CA: [
    rechecked(
      pageSource(
        'oag-rent-increase-written',
        'CA',
        'https://oag.ca.gov/tenants',
        'California Attorney General: Tenants’ Rights',
        'Cal. Civ. Code § 827 (as summarized by the Attorney General)',
        'When raising a tenant’s rent, landlords must deliver the tenant a formal written notice of the change. It is not enough for a landlord to call, text, or email that they plan on raising the rent.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'oag-rent-increase-timing',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(2)',
        'the notice shall be delivered at least 30 days before the effective date of the increase, and subject to Section 1013 of the Code of Civil Procedure if served by mail.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-scope',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(1)',
        'from week to week, month to month, or other period less than a month',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-service',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(1)',
        '(A) By delivering a copy to the tenant personally.\n\n(B) By serving a copy by mail under the procedures prescribed in Section 1013 of the Code of Civil Procedure.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-ten-percent',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(2)',
        'If the proposed rent increase for that tenant is 10 percent or less of the rental amount charged to that tenant at any time during the 12 months before the effective date of the increase',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-combined',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(2)–(3)',
        'either in and of itself or when combined with any other rent increases for the 12 months before the effective date of the increase',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-over-ten',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(3)(A)',
        'If the proposed rent increase for that tenant is greater than 10 percent of the rental amount charged to that tenant at any time during the 12 months before the effective date of the increase',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-ninety',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(3)(A)',
        'the notice shall be delivered at least 90 days before the effective date of the increase, and subject to Section 1013 of the Code of Civil Procedure if served by mail.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-recertification',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(3)(B)',
        'caused by a change in a tenant’s income or family composition as determined by a recertification required by statute or regulation',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-recertification-thirty',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(3)(B)',
        'the notice shall be delivered at least 30 days before the effective date of the increase as described in paragraph (2), and subparagraph (A) of this paragraph shall not apply.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-827-longer',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(c)',
        'the personal service or mailing of the notice shall be in accordance with the longer period.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-10-counting',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=10.',
        'Cal. Civ. Code § 10: Counting days',
        'Cal. Civ. Code § 10',
        'The time in which any act provided by law is to be done is computed by excluding the first day and including the last',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'ccp-1013-mailed',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=1013.',
        'Cal. Code Civ. Proc. § 1013: Mailed notices',
        'Cal. Code Civ. Proc. § 1013(a)',
        'Service is complete at the time of the deposit',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'ccp-1013-days',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=1013.',
        'Cal. Code Civ. Proc. § 1013: Mailed notices',
        'Cal. Code Civ. Proc. § 1013(a)',
        'shall be extended five calendar days, upon service by mail, if the place of address and the place of mailing is within the State of California, 10 calendar days if either the place of mailing or the place of address is outside the State of California but within the United States',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'ccp-1013-overnight',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=1013.',
        'Cal. Code Civ. Proc. § 1013: Mailed notices',
        'Cal. Code Civ. Proc. § 1013(c)',
        'served by Express Mail or other method of delivery providing for overnight delivery shall be extended by two court days.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'oag-rent-cap',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(a)(1)',
        '5 percent plus the percentage change in the cost of living, or 10 percent, whichever is lower, of the lowest gross rental rate charged for that dwelling or unit',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-period',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(a)(1)',
        'over the course of any 12-month period',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-baseline',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(a)(1)',
        'at any time during the 12 months prior to the effective date of the increase.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-local',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(3)',
        'that restricts annual increases in the rental rate to an amount less than that provided in subdivision (a).',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-operative',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(n)',
        'This section shall become operative on April 1, 2024.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-sunset',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(o)',
        'This section shall remain in effect until January 1, 2030, and as of that date is repealed.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-discounts',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(a)(1)',
        'any rent discounts, incentives, concessions, or credits offered by the owner of such unit of residential real property and accepted by the tenant shall be excluded.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'oag-rentcaps',
        'CA',
        'https://oag.ca.gov/rentcaps',
        'California Attorney General: Limits on Rent Increases',
        'Cal. Civ. Code § 1947.12 (as summarized by the Attorney General)',
        'Annual rent increases are capped at “5% plus the percentage change in the cost of living,” up to a maximum of 10%.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'oag-rentcaps-local',
        'CA',
        'https://oag.ca.gov/rentcaps',
        'California Attorney General: Limits on Rent Increases',
        'Local rent caps (as summarized by the Attorney General)',
        'your city or county may have its own rent stabilization laws.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'civ-827-written',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.',
        'Cal. Civ. Code § 827',
        'Cal. Civ. Code § 827(b)(1)',
        'the landlord may increase the rent provided in the lease or rental agreement, upon giving written notice to the tenant, as follows, by either of the following procedures:',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'civ-cap-two',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(a)(2)',
        'shall not be increased in more than two increments over that 12-month period',
      ),
      '2026-12-11',
    ),
  ],
  SF: [
    rechecked(
      pageSource(
        'sf-banked-wait',
        'SF',
        'https://www.sf.gov/information--banked-rent-increases',
        'San Francisco Rent Board: Banked rent increases',
        'Rent Board guidance on banked increases',
        'A landlord may impose it on a future anniversary date, or at another time when they are allowed to raise the rent (as long as at least 12 months have passed since the last increase).',
      ),
      '2026-12-11',
    ),
    {
      id: 'sf-allowed-increase',
      title: 'San Francisco Rent Board: Learn about rent increases',
      citation: 'San Francisco Rent Ordinance; Rent Board Topic 050',
      url: SF_RENT_INCREASES,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Effective March 1, 2026, the allowed rent increase percentage is 1.6%. The percentage is effective through February 28, 2027.',
    },
    {
      id: 'sf-allowed-increase-2027',
      title: 'San Francisco Rent Board: Learn about rent increases',
      citation:
        'Rent Board annual allowable increase, March 2027–February 2028',
      url: SF_RENT_INCREASES,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Effective March 1, 2027, the allowed rent increase percentage is 2.3%. The percentage is effective through February 29, 2028.',
    },
    {
      id: 'sf-increase-license',
      title: 'San Francisco Rent Board: Rent increase license',
      citation: 'Rent Board Topic 050',
      url: 'https://www.sf.gov/learn-about-rent-increases-san-francisco',
      jurisdiction: 'SF',
      ...checked,
      quote:
        'A landlord must get a rent increase license before imposing annual allowable and/or banked rent increases on a tenant.',
    },
    {
      id: 'sf-rent-ordinance',
      title: 'S.F. Administrative Code: Rent limitations',
      citation: 'S.F. Admin. Code § 37.3(b)(1)',
      url: 'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-70881',
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Which portion of the rent increase reflects the annual increase, and/or a banked amount, if any;',
    },
    {
      id: 'sf-rent-petition',
      title: 'San Francisco Rent Board: Report an unlawful rent increase',
      citation: 'Rent Board Tenant Petition, Form C',
      url: 'https://www.sf.gov/report-unlawful-rent-increase-or-request-review-your-rent-history',
      jurisdiction: 'SF',
      ...checked,
      quote: 'There is no charge for filing the petition',
    },
    rechecked(
      pageSource(
        'sf-increase-once',
        'SF',
        SF_RENT_INCREASES,
        'San Francisco Rent Board: Learn about rent increases',
        'Rent Board Topic 050',
        'a landlord can only increase a tenant’s rent by a certain percentage once every 12 months.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'sf-increase-date',
        'SF',
        SF_RENT_INCREASES,
        'San Francisco Rent Board: Learn about rent increases',
        'Rent Board Topic 050',
        'The landlord should use the percentage that will be in effect on the date of the increase, not the percentage in effect on the date they serve the notice.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'sf-base-rent',
        'SF',
        SF_RENT_INCREASES,
        'San Francisco Rent Board: Learn about rent increases',
        'Rent Board Topic 050',
        'Landlords must calculate the rent increase on the tenant’s base rent only. This includes any housing services like parking or storage. It does not include any temporary passthroughs or fluctuating charges.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'sf-banked',
        'SF',
        SF_RENT_INCREASES,
        'San Francisco Rent Board: Learn about rent increases',
        'Rent Board Topic 050',
        'A landlord that does not increase a tenant’s rent on their anniversary date, can save (or “bank”) the increase and add it later.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'sf-passthroughs',
        'SF',
        SF_RENT_INCREASES,
        'San Francisco Rent Board: Learn about rent increases',
        'Rent Board Topic 050',
        'Learn about the different claims you may file to increase a tenant’s rent in addition to the annual allowable amount.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'sf-covered-1979',
        'SF',
        'https://www.sf.gov/learn-about-san-francisco-rental-laws',
        'San Francisco Rent Board: Learn about rental laws',
        'Rent Board guidance on the San Francisco Rent Ordinance',
        'Many residential units built on or before June 13, 1979 have both rent control and eviction protection.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'sf-covered-homes',
        'SF',
        'https://www.sf.gov/learn-about-san-francisco-rental-laws',
        'San Francisco Rent Board: Learn about rental laws',
        'Rent Board guidance on the San Francisco Rent Ordinance',
        'Most single-family homes and condos (if you moved in on or after Jan 1, 1996)',
      ),
      '2026-12-11',
    ),
  ],
};
