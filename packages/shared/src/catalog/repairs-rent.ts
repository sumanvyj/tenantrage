import type { LegalSource, TenantIssue } from '../types.ts';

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
    'Free counseling on Rent Ordinance topics at 415-252-4600. They cannot give legal advice.',
  url: 'https://www.sf.gov/speak-rent-board-counselor',
};

const repairsNotMade: TenantIssue = {
  id: 'repairs-not-made',
  relatedIssueIds: ['sf-no-heat', 'mold', 'pests', 'retaliation'],
  category: 'repairs',
  jurisdiction: 'CA',
  title: "My landlord won't make repairs",
  shortDescription:
    'Your home has mold, leaks, no heat or another serious problem, and your landlord has not fixed it.',
  summary:
    'California Civil Code § 1941.1 sets minimum habitability standards, including weather protection, working plumbing and heating. For leases entered into, amended or extended on or after January 1, 2026, AB 628 adds working, safe stoves and refrigerators, with housing exceptions and a conditional option to supply your own refrigerator. Ask your local housing or code enforcement agency to inspect serious problems; in San Francisco, contact the Department of Building Inspection. Civil Code § 1942.4 provides protections in certain cited, uncorrected substandard conditions; an attorney should assess its requirements. If conditions threaten health or safety, seek qualified help promptly.',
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
  workflow: 'urgent',
  eligibility: [
    'You rent a home in California.',
    'Your home has a health or safety problem that needs repair.',
  ],
  exceptions: [
    'If you caused the damage, you may have to pay for the repair.',
    'The new stove and refrigerator standards do not apply to permanent supportive housing, qualifying single-room occupancy units, residential hotel units, or units in housing facilities offering shared or communal kitchens, including assisted living facilities.',
    'A tenant may choose to supply and maintain their own refrigerator by mutual agreement at lease signing only under the statutory lease conditions. A landlord cannot require this as a condition of tenancy.',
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
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified help for dangerous conditions',
      description:
        'Contact your local housing or code enforcement agency promptly and seek emergency or medical help as appropriate if the condition threatens health or safety. Ask a tenant counselor or attorney for help with housing decisions.',
      sourceIds: ['civ-1941.1-heat', 'sf-building-complaint'],
    },
    {
      title: 'Ask for repairs in writing',
      description:
        'List each problem and ask for a repair date. Keep a copy, and take photos or videos.',
      sourceIds: [
        'civ-1941.1-weather',
        'civ-1941.1-heat',
        'civ-1941.1-plumbing',
        'oag-mold',
        'sf-repair-steps',
      ],
    },
    {
      title: 'Follow up if nothing happens',
      description:
        'Follow up with the landlord and request an inspection if the problem remains unresolved. The appropriate response time depends on the condition; do not wait for a routine repair schedule when there is a health or safety danger.',
      sourceIds: ['sf-repair-steps'],
    },
    {
      title: 'Check the stove and refrigerator standards',
      description:
        'For a lease entered into, amended or extended on or after January 1, 2026, ask about a working, safe stove and refrigerator. The appliance standards exclude permanent supportive housing, qualifying single-room occupancy units, residential hotel units and units in facilities with shared or communal kitchens, including assisted living. At lease signing, you may choose to supply and maintain your own refrigerator only by mutual agreement with the required lease statement and a right to request a landlord-provided refrigerator with 30 days written notice. The landlord must install it at the end of that notice period and cannot make supplying your own refrigerator a condition of tenancy. Ask a counselor to review your lease and any exception.',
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
        'Contact your local housing or code enforcement agency for an inspection. In San Francisco, file a complaint with the Department of Building Inspection online or by calling 311. SF complaints may be anonymous, but complaint records are public.',
      sourceIds: ['sf-building-complaint'],
    },
    {
      title: 'Have an attorney review cited, unresolved conditions',
      description:
        'Civil Code § 1942.4 has multiple requirements, including a qualifying serious condition, an inspection and written notice from an enforcement officer, an uncorrected condition 35 days after service without good cause for delay, and conditions not caused by the tenant in violation of the specified duties. Ask an attorney whether all requirements apply. This is not a general 35-day repair deadline or permission to stop paying rent.',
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
        'Ask a local tenant counselor or attorney about repair options. In San Francisco, ask a Rent Board counselor about Rent Ordinance coverage and a decrease-in-services petition. Repair-and-deduct under Civil Code § 1942 and rent withholding have specific state-law requirements; this tool does not recommend or condemn either. Get individualized advice before changing what you pay.',
      sourceIds: ['sf-repair-steps'],
    },
  ],
  evidenceChecklist: [
    'Dated photos or videos of the problem',
    'Your repair requests and any replies',
    'A log of calls and what was said',
    'Any city inspection report or notice of violation',
  ],
  escalationResources: [
    {
      title: 'California Attorney General: Tenants’ Rights',
      description:
        'Statewide housing-condition information and links to legal assistance.',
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
    'Your landlord raised your rent by a lot, or did not give you proper notice.',
  summary:
    'San Francisco rent control and the state Tenant Protection Act are separate protections. For homes subject to SF annual rent limits, the annual allowable increase is 1.6% from March 1, 2026 through February 28, 2027, then 2.3% from March 1, 2027 through February 29, 2028. Landlords must report to the Rent Board Housing Inventory and have a rent increase license before imposing annual or banked increases. Banked increases and capital-improvement passthroughs have separate rules that can change; check the Rent Board’s rent-increase page or ask a counselor. See the related California rent cap guide for AB 1482.',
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
    'Your landlord has raised your rent or told you they will.',
  ],
  exceptions: [
    'Not every home is rent controlled. A separate state limit may apply if yours is not.',
    'An increase above the yearly limit can be allowed. For example, a landlord may add increases saved from earlier years or pass on some costs.',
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
      title: 'Check your notice',
      description:
        'Keep the written notice and envelope. Have a counselor check the timing, service method, and whether the notice separates the annual increase, banked increases and other charges. See the related rent increase notice guide.',
      sourceIds: ['sf-increase-notice', 'sf-rent-ordinance'],
    },
    {
      title: 'Find out which limit applies',
      description:
        'Ask a Rent Board counselor whether SF annual rent limits apply to your tenancy. For the separate state protection, use the related California rent cap guide; the SF annual percentage is not the AB 1482 cap.',
      sourceIds: ['sf-allowed-increase', 'sf-rent-ordinance'],
    },
    {
      title: 'Compare the increase with the limit',
      description:
        'Use the SF annual percentage in effect when the increase starts. Banked increases and capital-improvement passthroughs have separate rules that can change; check the Rent Board’s rent-increase page or ask a counselor.',
      sourceIds: ['sf-allowed-increase', 'sf-allowed-increase-2027'],
    },
    {
      title: 'Check Housing Inventory reporting and the license',
      description:
        'For SF annual or banked increases, the landlord must report required unit information to the Rent Board Housing Inventory and have a rent increase license before imposing the increase. Ask the Rent Board to check the license and your notice; get individualized advice about any reporting or licensing problem.',
      sourceIds: [
        'sf-increase-license',
        'sf-inventory-reporting',
        'sf-inventory-license',
      ],
    },
    {
      title: 'Ask the Rent Board to review it',
      description:
        'If your home is rent controlled and the increase looks wrong, you can file a free petition.',
      sourceIds: ['sf-rent-petition'],
    },
  ],
  evidenceChecklist: [
    'Lease or rental agreement',
    'The rent increase notice, and the envelope if it was mailed',
    'Earlier rent increase notices',
    'Proof of the rent you have paid',
  ],
  escalationResources: [
    {
      title: 'Rent Board: Current rent increase rules',
      description:
        'Check annual increases, banking, passthroughs and licensing requirements.',
      url: SF_RENT_INCREASES,
    },
    rentBoardCounselors,
    {
      title: 'Rent Board petition for an unlawful rent increase',
      description: 'Forms and instructions for asking for a review.',
      url: SF_RENT_PETITION,
    },
  ],
};

export const repairsRentIssues: TenantIssue[] = [repairsNotMade, rentIncrease];
