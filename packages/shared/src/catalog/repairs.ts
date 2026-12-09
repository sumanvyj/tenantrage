// Repair and habitability issues. Dangerous cold uses urgent help first. Never
// recommend rent withholding or repair-and-deduct; point tenants to a
// counselor instead. Owned by the legal catalog workstream.

import type { TenantIssue } from '../types.ts';
import {
  rentBoardCounseling,
  sfSource,
  SF_GOV,
  rechecked,
  pageSource,
} from './sources.ts';

const SF_HEAT = 'information--minimum-heat-requirements';
const DECREASED_SERVICES_URL =
  'https://sf.gov/request-rent-reduction-decreased-housing-services';

const heatSource = (id: string, quote: string) =>
  rechecked(
    sfSource(
      id,
      SF_HEAT,
      'SF Rent Board: Minimum heat requirements',
      'S.F. Housing Code (as summarized by the SF Rent Board)',
      quote,
    ),
    '2026-12-08',
  );

const heatCode = (id: string, citation: string, quote: string) =>
  rechecked(
    pageSource(
      id,
      'SF',
      'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_building/0-0-0-494',
      'San Francisco Housing Code § 701',
      citation,
      quote,
    ),
    '2026-12-08',
  );

const noHeat: TenantIssue = {
  id: 'sf-no-heat',
  relatedIssueIds: ['repairs-not-made', 'mold'],
  category: 'repairs',
  jurisdiction: 'SF',
  title: 'My apartment doesn’t have enough heat (San Francisco)',
  shortDescription:
    'San Francisco landlords must provide a permanent heat source that can keep rooms at 70°F. Space heaters don’t count.',
  summary:
    'Heat is a required housing service in San Francisco. Most rental units must have a permanent heating source that can keep habitable rooms at 70°F. For units other than residential hotel rooms, the SF Rent Board says that if you don’t control the heat, the landlord must provide it 24 hours a day. Residential hotel rooms have a different standard: 68°F from 5 AM to 11 AM and 3 PM to 10 PM, measured three feet above the floor midway between the heater and the furthest wall. Providing portable space heaters doesn’t meet the requirement. If you don’t get enough heat, contact the Department of Building Inspection. Ask a tenant counselor to check Rent Ordinance coverage before seeking a Rent Board rent reduction. If the cold creates an immediate health or safety danger, seek qualified help promptly.',
  keywords: [
    'heat',
    'heating',
    'cold',
    'no heat',
    'heater',
    'space heater',
    'temperature',
    'radiator',
  ],
  workflow: 'urgent',
  eligibility: [
    'You rent in San Francisco and your unit can’t be kept warm enough with the heat the landlord provides.',
  ],
  exceptions: [
    'Residential hotel rooms have a different standard: 68°F for 13 hours a day.',
  ],
  sources: [
    heatSource(
      'sf-heat-required',
      'Heat is an essential housing service that a landlord is required by law to provide to all tenants.',
    ),
    heatCode(
      'sf-heat-70',
      'S.F. Housing Code § 701(a)(1)',
      'heating facilities capable of maintaining a minimum room temperature of 70 degrees Fahrenheit (21.1 degrees Centigrade) at a point three feet above the floor in all habitable rooms.',
    ),
    heatSource(
      'sf-heat-24-hours',
      'When the heating facilities are not under the control of the tenant, the landlord must provide that heat 24 hours a day.',
    ),
    heatCode(
      'sf-heat-hotel',
      'S.F. Housing Code § 701(c)',
      'heating facilities capable of maintaining a room temperature of 68 degrees Fahrenheit (20 degrees Centigrade)',
    ),
    heatCode(
      'sf-heat-hotel-location',
      'S.F. Housing Code § 701(c)',
      'at a point midway between the heating unit and the furthest wall and which point is three feet above the floor',
    ),
    heatCode(
      'sf-heat-hotel-hours',
      'S.F. Housing Code § 701(c)',
      'shall be made available to each occupied habitable room for a total of 13 hours, between the hours of 5:00 a.m. and 11:00 a.m. and 3:00 p.m. and 10:00 p.m.',
    ),
    heatCode(
      'sf-heat-permanent',
      'S.F. Housing Code § 701(b)',
      'All individual heaters installed in dwelling units, guest rooms, and guest room suites must be permanently attached and properly wired.',
    ),
    heatSource(
      'sf-heat-space-heaters',
      'The landlord does not comply with these heating requirements by allowing or providing portable space heaters.',
    ),
    heatSource(
      'sf-heat-dbi',
      'If the landlord does not provide the minimum amount of heat and/or an approved heating system, the tenant should contact a building inspector at the Department of Building Inspection.',
    ),
    heatSource(
      'sf-heat-petition',
      'the tenant may file a Tenant Petition at the Rent Board for a rent reduction based on a substantial decrease in housing services.',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified help for unsafe cold',
      description:
        'If the cold threatens health or safety, seek medical or emergency help as appropriate and contact a city inspector promptly. A tenant counselor can help with housing options.',
      sourceIds: ['sf-heat-dbi'],
    },
    {
      title: 'Ask your landlord for heat in writing',
      description:
        'Describe the problem and keep a copy. The SF Rent Board says that if you don’t control the heat, the landlord must provide it 24 hours a day; residential hotel rooms have the separate schedule described below. A portable space heater doesn’t meet the requirement.',
      sourceIds: [
        'sf-heat-70',
        'sf-heat-24-hours',
        'sf-heat-hotel-hours',
        'sf-heat-space-heaters',
        'sf-heat-permanent',
      ],
    },
    {
      title: 'Measure the temperature',
      description:
        'Write down readings with the date and time. For apartments, measure three feet above the floor in habitable rooms; the standard is 70°F. For residential hotel rooms, measure three feet above the floor midway between the heater and the furthest wall; the standard is 68°F from 5 AM to 11 AM and 3 PM to 10 PM.',
      sourceIds: [
        'sf-heat-70',
        'sf-heat-hotel',
        'sf-heat-hotel-location',
        'sf-heat-hotel-hours',
      ],
    },
    {
      title: 'Contact the Department of Building Inspection',
      description:
        'A building inspector can issue a Notice of Violation ordering the landlord to provide adequate heat.',
      sourceIds: ['sf-heat-dbi'],
    },
    {
      title: 'Consider a Rent Board petition',
      description:
        'If the landlord still doesn’t provide adequate heat after being asked, consult the Rent Board about rent-control coverage and a decrease-in-services petition.',
      sourceIds: ['sf-heat-petition'],
    },
  ],
  evidenceChecklist: [
    'Your written requests for heat and any replies',
    'Dated temperature readings',
    'Any Notice of Violation from the Department of Building Inspection',
  ],
  escalationResources: [
    {
      title: 'SF Rent Board: Minimum heat requirements',
      description: 'The heat standard and how to get help.',
      url: `${SF_GOV}${SF_HEAT}`,
    },
    {
      title:
        'SF Rent Board: Request a rent reduction for decreased housing services',
      description:
        'Petition for lower rent when the landlord doesn’t provide heat.',
      url: DECREASED_SERVICES_URL,
    },
    rentBoardCounseling,
  ],
};

const mold: TenantIssue = {
  id: 'mold',
  relatedIssueIds: ['repairs-not-made', 'pests'],
  category: 'repairs',
  jurisdiction: 'CA',
  title: 'There is mold or dampness in my home',
  shortDescription:
    'Document mold, leaks or dampness and ask for repairs and an inspection.',
  summary:
    'California Health and Safety Code § 17920.3 lists dampness and certain visible mold growth as substandard conditions when they endanger occupants or the public. A health officer or code enforcement officer determines qualifying visible mold. Minor mold on surfaces that collect moisture during their proper intended use is excluded. In San Francisco, report the condition to the Department of Building Inspection and ask for an inspection. If conditions are dangerous or someone is unwell, seek qualified medical or emergency help promptly and contact a tenant counselor.',
  keywords: [
    'mold',
    'mould',
    'dampness',
    'leak',
    'water damage',
    'SB 655',
    'inspection',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home with mold, dampness or a recurring moisture problem.',
  ],
  exceptions: [
    'Not every patch of mold establishes a code violation. The statute excludes minor mold on surfaces that accumulate moisture as part of their properly functioning and intended use.',
  ],
  sources: [
    rechecked(
      pageSource(
        'hsc-mold-standard',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17920.3.',
        'California substandard building conditions',
        'Cal. Health & Safety Code § 17920.3(a)(13) (mold provision added by SB 655)',
        'Visible mold growth, as determined by a health officer or a code enforcement officer',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'hsc-mold-exception',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17920.3.',
        'California substandard building conditions',
        'Cal. Health & Safety Code § 17920.3(a)(13)',
        'excluding the presence of mold that is minor and found on surfaces that can accumulate moisture as part of their properly functioning and intended use.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'hsc-substandard-danger',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17920.3.',
        'California substandard building conditions',
        'Cal. Health & Safety Code § 17920.3',
        'to an extent that endangers the life, limb, health, property, safety, or welfare of the occupants of the building, nearby residents, or the public',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'hsc-dampness',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17920.3.',
        'California substandard building conditions',
        'Cal. Health & Safety Code § 17920.3(a)(11)',
        'Dampness of habitable rooms.',
      ),
      '2026-12-08',
    ),
    rechecked(
      sfSource(
        'mold-dbi-complaint',
        'report-building-problem',
        'SF Department of Building Inspection: Report a building problem',
        'DBI complaint process',
        'File a complaint about construction, electrical, plumbing, living conditions, or disability access.',
      ),
      '2026-12-08',
    ),
    rechecked(
      sfSource(
        'mold-written-request',
        'information--handling-repair-problems',
        'SF Rent Board: Handling Repair Problems',
        'Rent Board Topic 260',
        'Write a letter to the landlord and list the problems you want fixed.',
      ),
      '2026-12-08',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Seek qualified help if conditions are dangerous',
      description:
        'For immediate danger or illness, seek medical or emergency help as appropriate. Get a tenant counselor’s help with housing decisions; do not wait for an ordinary repair schedule in an emergency.',
      sourceIds: ['hsc-substandard-danger'],
    },
    {
      title: 'Document the problem and request repairs',
      description:
        'Keep dated photos, notes about leaks and recurring moisture, and copies of written requests and replies. Ask the landlord to address the moisture source as well as the visible problem.',
      sourceIds: ['hsc-dampness', 'mold-written-request'],
    },
    {
      title: 'Ask for a city inspection',
      description:
        'Report living conditions to DBI online or through 311. An inspector can assess whether there is a code violation; a photo alone does not determine the statutory mold standard.',
      sourceIds: [
        'mold-dbi-complaint',
        'hsc-mold-standard',
        'hsc-mold-exception',
      ],
    },
  ],
  evidenceChecklist: [
    'Dated photos of visible mold and water damage',
    'Repair requests, replies and leak history',
    'Inspection reports or notices of violation',
  ],
  escalationResources: [
    {
      title: 'SF Department of Building Inspection complaints',
      description:
        'Request an inspection of living conditions online or through 311.',
      url: 'https://www.sf.gov/report-building-problem',
    },
    rentBoardCounseling,
  ],
};

export const repairsIssues: TenantIssue[] = [noHeat, mold];
