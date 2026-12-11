import type { LegalSource, TenantIssue } from '../types.ts';
import { repairLetter } from './repairLetter.ts';

const OAG_TENANTS = 'https://oag.ca.gov/tenants';
const SF_REPAIRS = 'https://www.sf.gov/information--handling-repair-problems';
const SF_BUILDING_COMPLAINT = 'https://www.sf.gov/report-building-problem';
const SF_RENT_INCREASES =
  'https://www.sf.gov/learn-about-rent-increases-san-francisco';
const SF_RENT_PETITION =
  'https://www.sf.gov/report-unlawful-rent-increase-or-request-review-your-rent-history';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-08',
  verifiedBy: 'ai-only',
};

const rentBoardCounselors = {
  title: 'San Francisco Rent Board counselors',
  description:
    'Free information on San Francisco Rent Ordinance topics at 415-252-4600. Counselors cannot give legal advice.',
  url: 'https://www.sf.gov/speak-rent-board-counselor',
};

const repairsNotMade: TenantIssue = {
  id: 'repairs-not-made',
  relatedIssueIds: ['sf-no-heat', 'mold', 'pests', 'retaliation'],
  category: 'repairs',
  jurisdiction: 'CA',
  title: "My landlord won't make repairs",
  shortDescription:
    'If your home has mold, leaks, no heat, or another serious repair problem, you can request repairs in writing and ask the city to inspect.',
  summary:
    'If a repair problem threatens your health or safety, get medical or emergency help right away and contact a local building inspector. Under California Civil Code § 1941.1, your landlord must meet basic habitability (safe and livable housing) standards—including weather protection, working plumbing, and working heat. For leases entered into, amended, or extended on or after January 1, 2026, California law (AB 628) also requires a safe, working stove and refrigerator, though some housing types are excluded and you have a conditional option to supply your own refrigerator. For serious problems, ask your local housing or code enforcement agency to inspect—in San Francisco, contact the Department of Building Inspection. California Civil Code § 1942.4 provides additional protections when certain serious conditions are cited by an inspector and left unfixed, and an attorney can review whether its requirements apply to you.',
  keywords: [
    'repairs',
    'mold',
    'leak',
    'water damage',
    'heat',
    'heater',
    'plumbing',
    'hot water',
    'rats',
    'roaches',
    'broken',
    'habitability',
    'building inspection',
  ],
  ...repairLetter(
    'For example: The kitchen ceiling has been leaking since about November 20, and the bathroom sink does not drain.',
  ),
  eligibility: [
    'You rent a home in California.',
    'Your home has a health or safety problem that needs repair.',
  ],
  exceptions: [
    'If you caused the damage, you may have to pay for the repair.',
    'The stove and refrigerator rules do not apply to permanent supportive housing, qualifying single-room occupancy (SRO) units, residential hotel units, or units in buildings with shared or communal kitchens (including assisted living facilities).',
    'When signing a lease, you and your landlord may agree that you will supply and maintain your own refrigerator, but only if the lease meets the conditions required by law. Your landlord cannot require you to supply your own refrigerator as a condition of renting the unit.',
  ],
  sources: [
    {
      id: 'civ-1941.1-stove',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(10)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Except as provided in subdivision (b), a stove that is maintained in good working order and capable of safely generating heat for cooking purposes.',
    },
    {
      id: 'civ-1941.1-refrigerator',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(11)(A)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Except as provided in subdivision (b) and subparagraph (B), a refrigerator that is maintained in good working order and capable of safely storing food.',
    },
    {
      id: 'civ-1941.1-appliance-date',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(10), (a)(11)(C)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'This paragraph shall only apply to a lease entered into, amended, or extended on or after January 1, 2026.',
    },
    {
      id: 'civ-1941.1-supportive-exception',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(b)(1)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Permanent supportive housing, as that term is defined in paragraph (2) of subdivision (c) of Section 8698.4 of the Government Code.',
    },
    {
      id: 'civ-1941.1-sro-exception',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(b)(2)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'A single-room occupancy unit that provides living and sleeping space for the exclusive use of the occupant, including those in which occupants share food preparation facilities with occupants.',
    },
    {
      id: 'civ-1941.1-hotel-exception',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(b)(3)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'A unit in a residential hotel, as that term is defined in paragraph (1) of subdivision (b) of Section 50519 of the Health and Safety Code.',
    },
    {
      id: 'civ-1941.1-kitchen-exception',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(b)(4)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'A dwelling unit within a housing facility that offers shared or communal kitchen spaces to its residents, including a dwelling unit within an assisted living facility.',
    },
    {
      id: 'civ-1941.1-own-refrigerator',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(11)(B)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'A tenant and landlord may mutually agree when the lease is signed if the tenant chooses to provide and maintain their own refrigerator, provided that all of the following apply:',
    },
    {
      id: 'civ-1941.1-refrigerator-statement',
      title:
        'California Civil Code: Tenant-supplied refrigerator lease statement',
      citation: 'Cal. Civ. Code § 1941.1(a)(11)(B)(i)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'The lease contains a statement in substantially the following form:',
    },
    {
      id: 'civ-1941.1-refrigerator-notice',
      title: 'California Civil Code: Request a landlord-provided refrigerator',
      citation: 'Cal. Civ. Code § 1941.1(a)(11)(B)(ii)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'The lease provides that the tenant may, with 30 days written notice, inform the landlord that they no longer wish to keep their own refrigerator in the unit,',
    },
    {
      id: 'civ-1941.1-refrigerator-return',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(11)(B)(ii)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'at the end of the 30-day notice period, the landlord shall install a refrigerator in good working order in the unit.',
    },
    {
      id: 'civ-1941.1-refrigerator-choice',
      title: 'California Civil Code: Stove and refrigerator standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(11)(B)(iii)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'A landlord shall not condition a tenancy upon the tenant providing their own refrigerator.',
    },
    {
      id: 'civ-1942.4-danger',
      title: 'California Civil Code: Cited substandard conditions',
      citation: 'Cal. Civ. Code § 1942.4(a)(1)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.4.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'conditions listed in that section exist to an extent that endangers the life, limb, health, property, safety, or welfare of the public or the occupants of the dwelling.',
    },
    {
      id: 'civ-1941.1-weather',
      title: 'California Civil Code: Habitability standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(1)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Effective waterproofing and weather protection of roof and exterior walls, including unbroken windows and doors.',
    },
    {
      id: 'civ-1941.1-heat',
      title: 'California Civil Code: Habitability standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(4)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Heating facilities that conformed with applicable law at the time of installation, maintained in good working order.',
    },
    {
      id: 'civ-1941.1-plumbing',
      title: 'California Civil Code: Habitability standards',
      citation: 'Cal. Civ. Code § 1941.1(a)(2)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Plumbing or gas facilities that conformed to applicable law in effect at the time of installation, maintained in good working order.',
    },
    {
      id: 'civ-1942.4-notice',
      title: 'California Civil Code: Cited substandard conditions',
      citation: 'Cal. Civ. Code § 1942.4(a)(2)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.4.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'has notified the landlord or the landlord’s agent in writing of his or her obligations to abate the nuisance or repair the substandard conditions.',
    },
    {
      id: 'civ-1942.4-delay',
      title: 'California Civil Code: Cited substandard conditions',
      citation: 'Cal. Civ. Code § 1942.4(a)(3)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.4.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'The conditions have existed and have not been abated 35 days beyond the date of service of the notice specified in paragraph (2) and the delay is without good cause.',
    },
    {
      id: 'civ-1942.4-tenant',
      title: 'California Civil Code: Cited substandard conditions',
      citation: 'Cal. Civ. Code § 1942.4(a)(4)',
      url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.4.',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'The conditions were not caused by an act or omission of the tenant or lessee in violation of Section 1929 or 1941.2.',
    },
    {
      id: 'oag-habitability',
      title: 'California Attorney General: Landlord-Tenant Issues',
      citation:
        'California Attorney General tenant summary (secondary guidance)',
      url: OAG_TENANTS,
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Landlords are required to keep residential units safe and well-maintained.',
    },
    {
      id: 'oag-mold',
      title: 'California Attorney General: Know Your Rights, Habitability',
      citation: 'California Attorney General tenant guide',
      url: 'https://oag.ca.gov/system/files/media/Know-Your-Rights-Habitability-English.pdf',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'Repairs to prevent and fix health hazards, such as fire hazards, visible mold, or dampness.',
    },
    {
      id: 'sf-repair-steps',
      title: 'San Francisco Rent Board: Handling Repair Problems',
      citation: 'Rent Board Topics 260 and 261',
      url: SF_REPAIRS,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Write a letter to the landlord and list the problems you want fixed.',
    },
    {
      id: 'sf-building-complaint',
      title:
        'San Francisco Department of Building Inspection: Report a building problem',
      citation: 'Department of Building Inspection complaint process',
      url: SF_BUILDING_COMPLAINT,
      jurisdiction: 'SF',
      ...checked,
      quote:
        'After you file a complaint, we will send an inspector to investigate within 72 hours.',
    },
  ],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get help right away for dangerous conditions',
      description:
        'If a repair problem threatens your health or safety, contact your local housing or code enforcement agency right away and get medical or emergency help if needed. Ask a tenant counselor or attorney to help you with housing decisions.',
      sourceIds: ['civ-1941.1-heat', 'sf-building-complaint'],
    },
    {
      title: 'Ask for repairs in writing',
      description:
        'Write to your landlord listing each problem you want fixed and ask for a repair date. Keep a copy of your message, and take dated photos or videos.',
      sourceIds: [
        'civ-1941.1-weather',
        'civ-1941.1-heat',
        'civ-1941.1-plumbing',
        'oag-mold',
        'sf-repair-steps',
      ],
    },
    {
      title: 'Follow up if the problem is not fixed',
      description:
        'Follow up with your landlord in writing and ask for a city inspection if the repairs are not made. How long it is reasonable to wait depends on the problem—do not wait for a routine repair schedule if there is a health or safety danger.',
      sourceIds: ['sf-repair-steps'],
    },
    {
      title: 'Check the stove and refrigerator rules',
      description:
        'If your lease was entered into, amended, or extended on or after January 1, 2026, ask about a safe, working stove and refrigerator. These rules do not apply to permanent supportive housing, qualifying single-room occupancy (SRO) units, residential hotel units, or units in buildings with shared or communal kitchens (including assisted living). When you sign a lease, you and your landlord may agree that you will supply and maintain your own refrigerator only if the lease includes the required written statement and gives you the right to request a landlord-provided refrigerator with 30 days’ written notice. If you give that 30-day notice, your landlord must install a working refrigerator at the end of the 30 days. Your landlord cannot require you to supply your own refrigerator in order to rent the unit. Ask a tenant counselor to review your lease and check whether any exception applies.',
      sourceIds: [
        'civ-1941.1-stove',
        'civ-1941.1-refrigerator',
        'civ-1941.1-appliance-date',
        'civ-1941.1-supportive-exception',
        'civ-1941.1-sro-exception',
        'civ-1941.1-hotel-exception',
        'civ-1941.1-kitchen-exception',
        'civ-1941.1-own-refrigerator',
        'civ-1941.1-refrigerator-statement',
        'civ-1941.1-refrigerator-notice',
        'civ-1941.1-refrigerator-return',
        'civ-1941.1-refrigerator-choice',
      ],
    },
    {
      title: 'Ask your local agency to inspect',
      description:
        'Contact your local housing or code enforcement agency and ask for an inspection. In San Francisco, you can file a complaint with the Department of Building Inspection (DBI) online or by calling 311. You can file a San Francisco complaint anonymously, though complaint records are public.',
      sourceIds: ['sf-building-complaint'],
    },
    {
      title: 'Ask an attorney to review cited, unfixed problems',
      description:
        'California Civil Code § 1942.4 applies only when several strict conditions are all met: a qualifying serious condition exists, a housing or code enforcement officer has inspected and sent written notice to your landlord, the problem is still unfixed 35 days after that notice was served with no good cause for delay, and you did not cause the problem by violating your tenant duties under the law. Ask an attorney whether every requirement applies in your case. This 35-day rule is not a general repair deadline and is not permission to stop paying rent.',
      sourceIds: [
        'civ-1942.4-danger',
        'civ-1942.4-notice',
        'civ-1942.4-delay',
        'civ-1942.4-tenant',
      ],
    },
    {
      title: 'Ask a tenant counselor about your options',
      description:
        'Talk to a local tenant counselor or attorney about your repair options. In San Francisco, you can also ask a Rent Board counselor whether your unit is covered by the Rent Ordinance and whether you can file a decrease-in-services petition. Repair-and-deduct (under Civil Code § 1942) and withholding rent each have strict state-law rules—this guide does not recommend either one, and does not say they are illegal. Get advice for your specific situation before changing how much rent you pay.',
      sourceIds: ['sf-repair-steps'],
    },
  ],
  evidenceChecklist: [
    'Dated photos or videos of the repair problem',
    'Copies of your written repair requests and any replies from your landlord',
    'A log of phone calls, including dates and what was said',
    'Any city inspection report or Notice of Violation',
  ],
  escalationResources: [
    {
      title: 'California Attorney General: Tenants’ Rights',
      description:
        'Statewide information on safe housing conditions and links to legal help.',
      url: OAG_TENANTS,
    },
    {
      title: 'San Francisco Department of Building Inspection complaints',
      description: 'Report unsafe living conditions online or by calling 311.',
      url: SF_BUILDING_COMPLAINT,
    },
    rentBoardCounselors,
  ],
};

const rentIncrease: TenantIssue = {
  id: 'rent-increase',
  relatedIssueIds: ['ca-rent-cap', 'rent-increase-notice'],
  category: 'rent',
  jurisdiction: 'SF',
  title: 'My rent increase seems too high',
  shortDescription:
    'Check whether your San Francisco rent increase follows local limits and notice rules, and learn how to ask the Rent Board to review it.',
  summary:
    'If your San Francisco rent is going up, you can check whether your home is covered by local rent limits and ask the Rent Board to review an increase that looks wrong. San Francisco rent control and California’s Tenant Protection Act (AB 1482) are separate laws—see our related California rent cap guide for AB 1482. For homes covered by San Francisco’s yearly rent limits, the allowed annual increase is 1.6% from March 1, 2026 through February 28, 2027, and 2.3% from March 1, 2027 through February 29, 2028. Before raising rent with an annual or banked (saved from earlier years) increase, your landlord must report unit details to the Rent Board Housing Inventory and hold a rent increase license. Banked increases and capital-improvement passthroughs have separate rules that can change, so check the Rent Board’s rent-increase page or ask a tenant counselor.',
  keywords: [
    'rent increase',
    'raise rent',
    'raised my rent',
    'rent too high',
    'rent control',
    'rent notice',
    'allowable increase',
    'banked increase',
    '30 days',
    '90 days',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in San Francisco.',
    'Your landlord raised your rent or told you they plan to.',
  ],
  exceptions: [
    'Not every San Francisco home is covered by local rent control. If yours is not, a separate California rent limit may still apply.',
    'An increase above the yearly limit can sometimes be allowed—for example, if your landlord adds increases saved from earlier years (“banked” increases) or passes on certain costs.',
  ],
  sources: [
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
      id: 'sf-increase-notice',
      title: 'San Francisco Rent Board: Giving notice of a rent increase',
      citation: 'Rent Board Topic 050',
      url: SF_RENT_INCREASES,
      jurisdiction: 'SF',
      ...checked,
      quote: '30-day written notice of the proposed rent increase',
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
      id: 'sf-inventory-reporting',
      title: 'S.F. Administrative Code: Reporting obligations',
      citation: 'S.F. Admin. Code § 37.15(a)',
      url: 'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16540',
      jurisdiction: 'SF',
      ...checked,
      quote:
        'Owners of residential dwelling units subject to this Chapter 37 shall be required to report certain information about their units to the Rent Board, as set forth in subsections (b) and (c).',
    },
    {
      id: 'sf-inventory-license',
      title: 'S.F. Administrative Code: Rent increase licensing',
      citation: 'S.F. Admin. Code § 37.15(e)',
      url: 'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16540',
      jurisdiction: 'SF',
      ...checked,
      quote:
        'the landlord shall receive a license to impose rent increases on tenants in that unit under Sections 37.3(a)(1)-(2).',
    },
    {
      id: 'sf-rent-petition',
      title: 'San Francisco Rent Board: Report an unlawful rent increase',
      citation: 'Rent Board Tenant Petition, Form C',
      url: SF_RENT_PETITION,
      jurisdiction: 'SF',
      ...checked,
      quote: 'There is no charge for filing the petition',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Check your rent increase notice',
      description:
        'Save the written notice and the envelope it came in. Ask a tenant counselor to check the timing, how it was delivered, and whether it separates the yearly increase, banked increases, and any other charges. See our related rent increase notice guide for more details.',
      sourceIds: ['sf-increase-notice', 'sf-rent-ordinance'],
    },
    {
      title: 'Find out which rent limit applies to your home',
      description:
        'Ask a Rent Board counselor whether San Francisco’s yearly rent limits cover your unit. If you want to check the separate state protection, see our related California rent cap guide—the San Francisco yearly percentage is not the same as the AB 1482 state cap.',
      sourceIds: ['sf-allowed-increase', 'sf-rent-ordinance'],
    },
    {
      title: 'Compare your increase with the yearly limit',
      description:
        'Check the San Francisco yearly percentage that is in effect on the date your increase starts (1.6% from March 1, 2026 through February 28, 2027, or 2.3% from March 1, 2027 through February 29, 2028). Banked increases and capital-improvement passthroughs follow separate rules that can change, so check the Rent Board’s rent-increase page or ask a tenant counselor.',
      sourceIds: ['sf-allowed-increase', 'sf-allowed-increase-2027'],
    },
    {
      title: 'Check Housing Inventory reporting and the landlord’s license',
      description:
        'Before imposing a San Francisco yearly or banked rent increase, your landlord must report required unit details to the Rent Board Housing Inventory and have a rent increase license. Ask the Rent Board to check whether your landlord has a license and review your notice. If there is a reporting or licensing problem, get individualized advice from a tenant counselor or attorney.',
      sourceIds: [
        'sf-increase-license',
        'sf-inventory-reporting',
        'sf-inventory-license',
      ],
    },
    {
      title: 'Ask the Rent Board to review the increase',
      description:
        'If your unit is covered by San Francisco rent control and the increase looks wrong, you can file a free petition with the Rent Board to have it reviewed.',
      sourceIds: ['sf-rent-petition'],
    },
  ],
  evidenceChecklist: [
    'Your lease or rental agreement',
    'The rent increase notice, plus the envelope if it came by mail',
    'Any earlier rent increase notices you received',
    'Proof of the rent you have paid (such as receipts or bank statements)',
  ],
  escalationResources: [
    {
      title: 'Rent Board: Current rent increase rules',
      description:
        'Check current yearly rent limits, banked increases, passthroughs, and licensing rules.',
      url: SF_RENT_INCREASES,
    },
    rentBoardCounselors,
    {
      title: 'Rent Board: Petition for an unlawful rent increase',
      description:
        'Get forms and instructions to ask the Rent Board to review your rent increase.',
      url: SF_RENT_PETITION,
    },
  ],
};

export const repairsRentIssues: TenantIssue[] = [repairsNotMade, rentIncrease];
