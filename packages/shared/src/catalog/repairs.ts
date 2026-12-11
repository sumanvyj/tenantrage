// Repair and habitability issues. Dangerous cold uses urgent help first. Never
// recommend rent withholding or repair-and-deduct; point tenants to a
// counselor instead.

import type { TenantIssue } from '../types.ts';
import { repairLetter } from './repairLetter.ts';
import {
  lawHelpCA,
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
  featured: {
    rank: 4,
    hook: "Your San Francisco landlord must provide permanent heat. A space heater doesn't count.",
  },
  relatedIssueIds: ['repairs-not-made', 'mold'],
  category: 'repairs',
  jurisdiction: 'SF',
  title: 'My apartment doesn’t have enough heat (San Francisco)',
  shortDescription:
    'Your San Francisco landlord must provide a permanent heater that can keep rooms warm enough (70°F in most apartments). Portable space heaters do not count.',
  summary:
    'If unsafe cold puts your health or safety in immediate danger, get medical or emergency help right away. In San Francisco, your landlord must provide heat—it is a required housing service. Most rental units must have a permanent heater that can keep habitable rooms (living spaces) at least 70°F. For units other than residential hotel rooms, the SF Rent Board says your landlord must provide heat 24 hours a day if you do not control it. Residential hotel rooms have a different rule: at least 68°F from 5 AM to 11 AM and 3 PM to 10 PM (13 hours a day), measured three feet above the floor midway between the heater and the farthest wall. Portable space heaters do not count. If your home is not warm enough, you can report it to the Department of Building Inspection. You can also ask a tenant counselor whether your unit is covered by the Rent Ordinance before asking the Rent Board for a rent reduction.',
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
  ...repairLetter(
    'For example: The wall heater in the living room has not turned on since about November 20.',
  ),
  eligibility: [
    'You rent a home in San Francisco, and the heat your landlord provides cannot keep it warm enough.',
  ],
  exceptions: [
    'Residential hotel rooms have a different rule: at least 68°F for 13 hours a day (from 5 AM to 11 AM and 3 PM to 10 PM).',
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
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get help right away for unsafe cold',
      description:
        'If the cold threatens your health or safety, get medical or emergency help right away and contact a city building inspector as soon as possible. A tenant counselor can also help you explore your housing options.',
      sourceIds: ['sf-heat-dbi'],
    },
    {
      title: 'Ask your landlord for heat in writing',
      description:
        'Write to your landlord describing the heating problem and keep a copy. The SF Rent Board says that if you do not control the heat, your landlord must provide it 24 hours a day (residential hotel rooms follow the separate schedule below). A portable space heater does not meet the law.',
      sourceIds: [
        'sf-heat-70',
        'sf-heat-24-hours',
        'sf-heat-hotel-hours',
        'sf-heat-space-heaters',
        'sf-heat-permanent',
      ],
    },
    {
      title: 'Track the temperature in your home',
      description:
        'Write down temperature readings with the date and time. In apartments, measure three feet above the floor in habitable rooms (living spaces); the minimum is 70°F. In residential hotel rooms, measure three feet above the floor midway between the heater and the farthest wall; the minimum is 68°F from 5 AM to 11 AM and 3 PM to 10 PM.',
      sourceIds: [
        'sf-heat-70',
        'sf-heat-hotel',
        'sf-heat-hotel-location',
        'sf-heat-hotel-hours',
      ],
    },
    {
      title: 'Report the problem to the Department of Building Inspection',
      description:
        'Contact a building inspector at the Department of Building Inspection (DBI). An inspector can issue a Notice of Violation ordering your landlord to provide proper heat.',
      sourceIds: ['sf-heat-dbi'],
    },
    {
      title: 'Ask the Rent Board about a rent reduction',
      description:
        'If your landlord still does not provide enough heat after you ask, talk to the Rent Board or a tenant counselor. They can check whether your unit is covered by rent control and whether you can file a decrease-in-services petition.',
      sourceIds: ['sf-heat-petition'],
    },
  ],
  evidenceChecklist: [
    'Copies of your written requests for heat and any replies from your landlord',
    'A log of temperature readings with the date and time',
    'Any Notice of Violation from the Department of Building Inspection',
  ],
  escalationResources: [
    {
      title: 'SF Rent Board: Minimum heat requirements',
      description: 'Read the official heat rules and learn how to get help.',
      url: `${SF_GOV}${SF_HEAT}`,
    },
    {
      title:
        'SF Rent Board: Request a rent reduction for decreased housing services',
      description:
        'Learn how to file a petition for lower rent when your landlord does not provide enough heat.',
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
    'Record mold, leaks, or dampness, ask your landlord in writing to fix them, and request a city inspection.',
  summary:
    'You can ask your landlord in writing to fix mold, leaks, or dampness, and ask the city to inspect your home. Under California Health and Safety Code § 17920.3, dampness in habitable rooms and certain visible mold are substandard (unsafe or unlivable) building conditions when they endanger the health, safety, or welfare of residents or the public. A health officer or code enforcement officer decides whether visible mold meets this legal standard. Minor mold on surfaces that collect moisture during their normal, proper use does not count as a violation. In San Francisco, you can report the problem to the Department of Building Inspection and ask for an inspection. If the mold or dampness is dangerous or makes someone sick, get medical or emergency help right away and talk to a tenant counselor.',
  keywords: [
    'mold',
    'mould',
    'dampness',
    'leak',
    'water damage',
    'SB 655',
    'inspection',
  ],
  ...repairLetter(
    'For example: Mold on the bedroom wall by the window since about October. The window leaks when it rains.',
  ),
  eligibility: [
    'You rent a home with mold, dampness, or an ongoing leak or moisture problem.',
  ],
  exceptions: [
    'Not every patch of mold is a building-code violation. California law excludes minor mold on surfaces that normally collect moisture when they are working and used as intended.',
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
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get help right away if conditions are dangerous',
      description:
        'If the mold or dampness creates an immediate danger or makes someone sick, get medical or emergency help right away. Talk to a tenant counselor about your housing options—do not wait for a routine repair timeline in an emergency.',
      sourceIds: ['hsc-substandard-danger'],
    },
    {
      title: 'Record the problem and ask for repairs in writing',
      description:
        'Take dated photos and keep notes about leaks and ongoing moisture. Write to your landlord listing the problems you want fixed, and ask them to fix both the moisture source and the visible mold or dampness. Keep copies of your messages and any replies.',
      sourceIds: ['hsc-dampness', 'mold-written-request'],
    },
    {
      title: 'Request a city inspection',
      description:
        'Report the problem to the San Francisco Department of Building Inspection (DBI) online or by calling 311. A code enforcement or health officer can inspect and decide whether there is a code violation—a photo alone cannot establish the legal standard for mold.',
      sourceIds: [
        'mold-dbi-complaint',
        'hsc-mold-standard',
        'hsc-mold-exception',
      ],
    },
  ],
  evidenceChecklist: [
    'Dated photos of visible mold, dampness, and water damage',
    'Copies of your written repair requests, your landlord’s replies, and notes on past leaks',
    'Any city inspection reports or notices of violation',
  ],
  escalationResources: [
    {
      title: 'SF Department of Building Inspection complaints',
      description:
        'Ask for a city inspection of living conditions online or by calling 311.',
      url: 'https://www.sf.gov/report-building-problem',
    },
    rentBoardCounseling,
    lawHelpCA,
  ],
};

export const repairsIssues: TenantIssue[] = [noHeat, mold];
