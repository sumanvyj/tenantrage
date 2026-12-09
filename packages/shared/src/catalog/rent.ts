// AI-rechecked legal information; every source still requires human verification.
import type { TenantIssue } from '../types.ts';
import { pageSource, rechecked } from './sources.ts';

const rentIncreaseNotice: TenantIssue = {
  id: 'rent-increase-notice',
  relatedIssueIds: ['rent-increase', 'ca-rent-cap'],
  category: 'rent',
  jurisdiction: 'CA',
  title: 'My landlord raised my rent by text, or without enough notice',
  shortDescription:
    'California landlords must give written notice: 30 days for increases of 10% or less, 90 days for more.',
  summary:
    'For periodic residential tenancies covered by Civil Code § 827, a rent increase requires written notice delivered personally or by mail. The current thresholds are at least 30 days for an increase of 10% or less and at least 90 days for more than 10%, counting other increases in the preceding 12 months. Mailing rules can extend the notice period. A required income or family-composition recertification has a 30-day exception. Notice does not override rent limits or your lease.',
  keywords: [
    'rent increase notice',
    '30 day notice',
    '90 day notice',
    'rent increase text',
    'rent increase email',
    'notice',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a California home under a week-to-week, month-to-month or other periodic tenancy covered by § 827.',
  ],
  exceptions: [
    'Section 827(b) addresses periodic tenancies; ask a counselor about a fixed-term lease.',
    'A rent change caused by an income or family-composition recertification required by law has a 30-day notice exception.',
    'Mail service follows Code of Civil Procedure § 1013; do not count only from the date you received a mailed notice.',
    'A law, regulation, recorded regulatory agreement or contract may require a longer notice period.',
    'Proper notice does not authorize an increase above an applicable rent limit.',
  ],
  sources: [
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
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Check the notice was in writing',
      description:
        'A call, text or email that the rent is going up is not a formal written notice.',
      sourceIds: ['oag-rent-increase-written'],
    },
    {
      title: 'Check the whole notice period',
      description:
        'For periodic tenancies, check all increases in the preceding 12 months: 10% or less generally requires 30 days; more than 10% generally requires 90 days. Ask a counselor about mailed notices, required recertification and longer contractual notice periods.',
      sourceIds: [
        'oag-rent-increase-timing',
        'civ-827-ten-percent',
        'civ-827-combined',
        'civ-827-over-ten',
        'civ-827-ninety',
        'civ-827-service',
        'civ-827-recertification',
        'civ-827-longer',
      ],
    },
    {
      title: 'Get advice if the notice falls short',
      description:
        'If the notice wasn’t in writing or wasn’t on time, talk to a tenant counselor or lawyer about your rights.',
      sourceIds: ['oag-rent-increase-written'],
    },
  ],
  evidenceChecklist: [
    'The rent increase notice or message, with the date you received it',
    'Your lease and current rent amount',
  ],
  escalationResources: [
    {
      title: 'California Attorney General: Tenants’ Rights',
      description:
        'Plain-language summary of statewide tenant protections, with links to Know Your Rights guides.',
      url: 'https://oag.ca.gov/tenants',
    },
    {
      title: 'SF Rent Board counseling',
      description:
        'Free general information from Rent Board counselors by phone at 415-252-4600, or in person at 25 Van Ness Avenue, Suite 700.',
      url: 'https://www.sf.gov/departments--rent-board',
    },
    {
      title: 'LawHelpCA: find free legal aid',
      description:
        'Search for free or low-cost legal aid near you. Recommended by the California Attorney General.',
      url: 'https://www.lawhelpca.org/',
    },
  ],
};

const statewideRentCap: TenantIssue = {
  id: 'ca-rent-cap',
  relatedIssueIds: ['rent-increase', 'rent-increase-notice'],
  category: 'rent',
  jurisdiction: 'CA',
  title: 'My unit isn’t rent-controlled. Is there any limit on increases?',
  shortDescription:
    'California’s Tenant Protection Act caps yearly increases for many units not covered by local rent control.',
  summary:
    'For covered homes, Civil Code § 1947.12 (AB 1482) limits increases over any 12-month period using the formula “5 percent plus the percentage change in the cost of living, or 10 percent, whichever is lower,” applied to the lowest gross rental rate in the preceding 12 months. Coverage has detailed exemptions, including ownership and written-notice requirements for separately alienable homes. More protective local rent control is separate. This entry does not calculate a cap or determine coverage. The current section is operative April 1, 2024 and is scheduled to be repealed January 1, 2030.',
  keywords: [
    'AB 1482',
    'tenant protection act',
    'rent cap',
    'statewide rent control',
    'not rent controlled',
    'new building',
    'single family home',
    'rent increase',
  ],
  workflow: 'information',
  eligibility: [
    'You rent in California and your unit is not covered by a more protective local rent control law.',
    'Your unit is not in one of the Act’s exempt categories.',
  ],
  exceptions: [
    'Deed-, regulatory- or agreement-restricted affordable housing described in § 1947.12(d)(1). A tenant’s Section 8 voucher alone does not make market-rate housing exempt.',
    'Dormitories owned and operated by an institution of higher education or a kindergarten through grade 12 school.',
    'Housing under a valid local rent or price control law that restricts annual increases to less than the state cap.',
    'Housing issued a certificate of occupancy within the previous 15 years, unless it is a mobilehome.',
    'Separately alienable property (such as some houses or condos) only if the owner meets § 1947.12(d)(5)(A) and the tenant received the required written exemption notice. Excluded owners include REITs, corporations, LLCs with a corporate member, and mobilehome park management. Notice belongs in the rental agreement for tenancies commenced or renewed on or after July 1, 2020 (July 1, 2022 for mobilehomes).',
    'A two-unit single structure where the owner occupied one unit as a principal residence at the start of the tenancy and continues living there; neither unit may be an ADU or junior ADU.',
    'Section 1947.12 does not apply to a mobilehome homeowner; renting a mobilehome is different.',
  ],
  sources: [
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
        'oag-rent-cap-new-tenant',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(b)',
        'For a new tenancy in which no tenant from the prior tenancy remains in lawful possession of the residential real property, the owner may establish the initial rental rate not subject to subdivision (a).',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'oag-rent-cap-single-family',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(5)',
        'Residential real property that is alienable separate from the title to any other dwelling unit, including a mobilehome, provided that both of the following apply:',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'oag-rent-cap-15-years',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(4)',
        'Housing that has been issued a certificate of occupancy within the previous 15 years, unless the housing is a mobilehome.',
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
        'civ-cap-owner',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(5)(A)',
        '(i) A real estate investment trust, as defined in Section 856 of the Internal Revenue Code.\n\n(ii) A corporation.\n\n(iii) A limited liability company in which at least one member is a corporation.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-park',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(5)(A)',
        '(iv) Management of a mobilehome park, as defined in Section 798.2.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-exempt-notice',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(5)(B)(i)',
        'The tenants have been provided written notice that the residential real property is exempt from this section using the following statement:',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-lease-notice',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(5)(B)(iii)',
        'For a tenancy commenced or renewed on or after July 1, 2020, or July 1, 2022, if the lease is for a tenancy in a mobilehome',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-lease-notice-required',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(5)(B)(iii)',
        'the notice required under clause (i) must be provided in the rental agreement.',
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
        'civ-cap-affordable',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(1)',
        'Housing restricted by deed, regulatory restriction contained in an agreement with a government agency, or other recorded document as affordable housing',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-affordable-subsidy',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(1)',
        'or subject to an agreement that provides housing subsidies for affordable housing',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-dorms',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(2)',
        'Dormitories owned and operated by an institution of higher education or a kindergarten and grades 1 to 12, inclusive, school.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-duplex',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(6)',
        'A property containing two separate dwelling units within a single structure in which the owner occupied one of the units as the owner’s principal place of residence at the beginning of the tenancy',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-duplex-conditions',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(d)(6)',
        'so long as the owner continues in occupancy, and neither unit is an accessory dwelling unit or a junior accessory dwelling unit.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-cap-mobilehome',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12.',
        'Cal. Civ. Code § 1947.12',
        'Cal. Civ. Code § 1947.12(j)',
        'This section shall not apply to a homeowner of a mobilehome, as defined in Section 798.9.',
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
        'oag-cap-vouchers',
        'CA',
        'https://oag.ca.gov/tenants',
        'California Attorney General: Tenants’ Rights',
        'Cal. Civ. Code § 1947.12(d)(1) (Attorney General summary)',
        'Market-rate tenancies subsidized by Section 8 Housing Choice Vouchers are therefore not exempt from the Act’s rent increase and just cause eviction protections.',
      ),
      '2026-12-08',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Check local rent control first',
      description:
        'Ask the Rent Board whether a more protective San Francisco rent limit applies to your unit.',
      sourceIds: ['civ-cap-local'],
    },
    {
      title: 'Check every exemption condition',
      description:
        'Ask a counselor to review the ownership, exemption notice, certificate of occupancy and any affordable housing restriction. A house or condo is not automatically exempt.',
      sourceIds: [
        'oag-rent-cap-single-family',
        'oag-rent-cap-15-years',
        'civ-cap-owner',
        'civ-cap-exempt-notice',
        'civ-cap-duplex',
        'civ-cap-duplex-conditions',
      ],
    },
    {
      title: 'Collect your rent history',
      description:
        'Bring every increase notice and your rent records for the preceding 12 months to a counselor. The statute uses the lowest gross rental rate in that period; this page does not calculate your allowed increase.',
      sourceIds: ['oag-rent-cap', 'civ-cap-period', 'civ-cap-baseline'],
    },
    {
      title: 'Get advice about a questionable increase',
      description:
        'Ask a tenant counselor or legal aid to check coverage and the applicable formula before deciding how to respond.',
      sourceIds: ['oag-rent-cap'],
    },
  ],
  evidenceChecklist: [
    'Every rent increase notice from the last 12 months',
    'Your lease and rent payment records',
    'Information about who owns the property (a person, LLC or corporation)',
  ],
  escalationResources: [
    {
      title: 'California Attorney General: Tenants’ Rights',
      description:
        'Plain-language summary of statewide tenant protections, with links to Know Your Rights guides.',
      url: 'https://oag.ca.gov/tenants',
    },
    {
      title: 'SF Rent Board counseling',
      description:
        'Free general information from Rent Board counselors by phone at 415-252-4600, or in person at 25 Van Ness Avenue, Suite 700.',
      url: 'https://www.sf.gov/departments--rent-board',
    },
    {
      title: 'LawHelpCA: find free legal aid',
      description:
        'Search for free or low-cost legal aid near you. Recommended by the California Attorney General.',
      url: 'https://www.lawhelpca.org/',
    },
  ],
};

export const rentIssues: TenantIssue[] = [rentIncreaseNotice, statewideRentCap];
