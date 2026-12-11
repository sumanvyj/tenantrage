// AI-rechecked legal information; every source still requires human verification.
import type { TenantIssue } from '../types.ts';
import { rentCheckSources } from './rentCheck.ts';
import { pageSource, rechecked } from './sources.ts';

const rentIncreaseNotice: TenantIssue = {
  id: 'rent-increase-notice',
  relatedIssueIds: ['rent-increase', 'ca-rent-cap'],
  category: 'rent',
  tool: 'rent-check',
  jurisdiction: 'CA',
  title: 'My landlord raised my rent by text, or without enough notice',
  shortDescription:
    'In California, your landlord must give you written notice before raising your rent: at least 30 days for increases of 10% or less, and at least 90 days for increases over 10%.',
  summary:
    'Check whether your rent increase notice is in writing and gives you enough time. Under Civil Code § 827, if you have a month-to-month, week-to-week, or other periodic tenancy (a rental that renews automatically with no set end date), your landlord must give you written notice in person or by mail—a call, text, or email is not enough. You must get at least 30 days’ notice for an increase of 10% or less, or at least 90 days for more than 10%, counting any other increases in the 12 months before the new rent takes effect. If the notice is mailed, mail rules can add extra days. A rent change from an income or family-composition recertification (an official review of your income or household) required by law has a 30-day exception. Proper notice does not let your landlord break your lease or charge more than a rent limit allows.',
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
    'You rent a home in California on a week-to-week, month-to-month, or other periodic tenancy (one that renews automatically) covered by Civil Code § 827.',
  ],
  exceptions: [
    'Civil Code § 827(b) covers periodic tenancies, like month-to-month rentals. If you have a fixed-term lease (such as a one-year lease), ask a tenant counselor what rules apply.',
    'If your rent changes because of an income or family-composition recertification required by law, the 30-day notice rule applies instead of the 90-day rule.',
    'Mailed notices follow Code of Civil Procedure § 1013, which can add extra days. Do not count only from the date the notice arrived in your mailbox—ask a counselor how to count the days.',
    'Another law, regulation, recorded regulatory agreement, or contract (such as your lease) may require a longer notice period.',
    'Even if the notice is proper and on time, your landlord still cannot raise your rent above any rent limit that applies to your home.',
  ],
  sources: rentCheckSources.CA,
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Check that the notice is in writing',
      description:
        'Your landlord must deliver a formal written notice of the rent increase. A phone call, text, or email saying your rent is going up is not enough.',
      sourceIds: ['oag-rent-increase-written'],
    },
    {
      title: 'Count the notice days carefully',
      description:
        'For periodic tenancies, check the proposed increase together with all other increases in the 12 months before it takes effect. A total increase of 10% or less generally needs at least 30 days’ notice, and more than 10% generally needs at least 90 days. Ask a tenant counselor how to count days for mailed notices, required recertifications, or longer notice periods in your lease or another agreement.',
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
      title: 'Talk to a counselor if the notice falls short',
      description:
        'If the notice was not in writing or did not give enough days, talk to a tenant counselor or lawyer about your options before you decide what to do.',
      sourceIds: ['oag-rent-increase-written'],
    },
  ],
  evidenceChecklist: [
    'The rent increase notice or message, with the date you got it (and the envelope, if it came by mail)',
    'Your lease and proof of your current rent amount',
  ],
  escalationResources: [
    {
      title: 'California Attorney General: Tenants’ Rights',
      description:
        'Plain-language guide to statewide tenant protections, with links to Know Your Rights resources.',
      url: 'https://oag.ca.gov/tenants',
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
  slug: 'rent-cap',
  relatedIssueIds: ['rent-increase', 'rent-increase-notice'],
  category: 'rent',
  tool: 'rent-check',
  jurisdiction: 'CA',
  title: 'My unit isn’t rent-controlled. Is there any limit on rent increases?',
  shortDescription:
    'California’s Tenant Protection Act limits yearly rent increases for many homes that are not covered by stricter local rent control.',
  summary:
    'Check first whether your city or county has its own rent control that covers your home, and ask a tenant counselor if California’s statewide cap applies. For covered homes, Civil Code § 1947.12 (AB 1482) limits rent increases over any 12-month period to 5% plus the percentage change in the cost of living, or 10%, whichever is lower. That limit is based on the lowest gross rent charged for your unit during the 12 months before the increase takes effect. Detailed exemptions apply, including strict owner and written-notice rules for properties that can be sold separately (such as houses and condos). Stricter local rent control laws are separate. This guide does not calculate your cap or confirm whether your home is covered. The current section became operative on April 1, 2024, and is scheduled to be repealed on January 1, 2030.',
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
    'You rent a home in California that is not covered by a local rent control law with stricter limits.',
    'Your home does not fall into one of the law’s exempt categories below.',
  ],
  exceptions: [
    'Affordable housing restricted by a deed, government regulatory agreement, other recorded document, or housing subsidy agreement under Civil Code § 1947.12(d)(1). Having a Section 8 voucher does not by itself make market-rate housing exempt.',
    'Dormitories owned and run by a college, university, or K–12 school.',
    'Housing already covered by a local rent or price control law that limits yearly increases to less than the state cap.',
    'Housing issued a certificate of occupancy within the past 15 years, unless it is a mobilehome.',
    'Homes that can be sold separately from any other unit (such as single-family houses, condos, or some mobilehomes), but only if both rules are met: (1) the owner is not a real estate investment trust (REIT), a corporation, an LLC with at least one corporate member, or mobilehome park management (Civil Code § 1947.12(d)(5)(A)); and (2) you received the required written exemption notice. For leases started or renewed on or after July 1, 2020 (July 1, 2022 for mobilehomes), that notice must be in the rental agreement.',
    'A duplex (two units in one building) where the owner lived in one unit as their main home when your tenancy started and still lives there, as long as neither unit is an accessory dwelling unit (ADU, like an in-law unit) or junior ADU.',
    'People who own their mobilehome (Civil Code § 1947.12 does not cover mobilehome owners, though renting a mobilehome is different).',
  ],
  sources: [
    ...rentCheckSources.CA,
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
        'Ask your city or county, or a tenant counselor, whether a local rent control law—which may give you stronger limits—covers your home.',
      sourceIds: ['civ-cap-local'],
    },
    {
      title: 'Check whether an exemption really applies',
      description:
        'A house or condo is not automatically exempt. Ask a tenant counselor to check who owns the property, whether you got the required written exemption notice, when the housing was issued a certificate of occupancy, and whether any affordable housing rules apply.',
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
      title: 'Gather your rent records from the past 12 months',
      description:
        'Bring every rent increase notice and your rent payment records from the past 12 months to a counselor. The law bases the cap on your lowest gross rent during that time. This guide does not calculate your allowed increase.',
      sourceIds: ['oag-rent-cap', 'civ-cap-period', 'civ-cap-baseline'],
    },
    {
      title: 'Talk to a counselor before you respond',
      description:
        'If an increase looks too high, ask a tenant counselor or legal aid to check whether your home is covered and how the formula applies before you decide what to do.',
      sourceIds: ['oag-rent-cap'],
    },
  ],
  evidenceChecklist: [
    'Every rent increase notice you got in the last 12 months',
    'Your lease and records of your rent payments',
    'Any details about who owns the property (an individual, an LLC, or a corporation)',
  ],
  escalationResources: [
    {
      title: 'California Attorney General: Tenants’ Rights',
      description:
        'Plain-language guide to statewide tenant protections, with links to Know Your Rights resources.',
      url: 'https://oag.ca.gov/tenants',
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
