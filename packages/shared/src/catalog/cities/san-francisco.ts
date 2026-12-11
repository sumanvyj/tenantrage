// What San Francisco adds to the statewide guides. Guides that rest on San
// Francisco law alone are ordinary guides in the other catalog files.

import type { CitySection, LegalSource } from '../../types.ts';
import { rentCheckSources } from '../rentCheck.ts';
import { rentBoardCounselors } from '../repairs-rent.ts';
import {
  evictionNoticeHelp,
  pageSource,
  rechecked,
  rentBoardCounseling,
  sfSource,
} from '../sources.ts';
import { translations } from '../translations/san-francisco.ts';

const SF_REPAIRS = 'https://www.sf.gov/information--handling-repair-problems';
const SF_BUILDING_COMPLAINT = 'https://www.sf.gov/report-building-problem';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-08',
  verifiedBy: 'ai-only',
};

const rentBoardPhone = {
  title: 'SF Rent Board counseling',
  description:
    'Free general information from Rent Board counselors by phone at 415-252-4600, or in person at 25 Van Ness Avenue, Suite 700.',
  url: 'https://www.sf.gov/departments--rent-board',
};

const evictionHelp = rechecked(
  sfSource(
    'sf-eviction-help',
    'information--what-do-eviction-notice',
    'SF Rent Board: What to do with an Eviction Notice',
    'SF Rent Board referral guidance',
    'If you receive an Unlawful Detainer you should immediately contact the Eviction Defense Collaborative at 415-659-9184.',
  ),
  '2026-12-08',
);

const sections: Record<string, Omit<CitySection, 'translations'>> = {
  'eviction-notice': {
    resources: [evictionNoticeHelp, rentBoardCounseling],
    firstStep: {
      title: 'Get qualified help today',
      description:
        'Call the Eviction Defense Collaborative at 415-659-9184. Tell them the date you got the notice or court papers.',
      sourceIds: ['sf-eviction-help', 'courts-notice-days', 'ccp-answer-days'],
    },
    notes: [
      'S.F. Admin. Code § 37.9(b) has an exception to § 37.9(a)’s just-cause requirement when the landlord lives in the same rental unit with the tenant.',
    ],
    steps: [
      {
        title: 'Ask a lawyer if San Francisco’s eviction law covers your home',
        description:
          'Ask whether San Francisco Rent Ordinance § 37.9 covers your home, and whether your landlord’s reason and notice follow that law. The San Francisco and state just-cause laws do not both apply to the same property.',
        sourceIds: [
          'sf-just-cause-law',
          'sf-just-cause',
          'sf-shared-home',
          'state-local-relationship',
        ],
      },
      {
        title: 'Ask a lawyer to check unpaid rent amounts and fees',
        description:
          'Starting November 29, 2026, San Francisco law (S.F. Admin. Code § 37.9(a)(1)(D)) limits nonpayment evictions to unpaid amounts over one month of fair market rent for a unit your size in the San Francisco metropolitan area, set each year by the U.S. Department of Housing and Urban Development (HUD). The written notice required under § 37.9(c) must state how many bedrooms your unit has. Ask a lawyer how this rule applies and what to do if that information is missing. This rule does not cancel rent you owe or stop your landlord from collecting rent that is due. Section 37.9(a)(1)(A) also does not allow eviction for unpaid fees charged in violation of § 37.9G(d) or other law; the new § 37.9G(d) fee disclosures apply to leases dated January 1, 2027 or later. Meet all response deadlines.',
        sourceIds: [
          'sf-nonpayment-amendments',
          'sf-fee-disclosure-start',
          'sf-nonpayment-threshold',
          'sf-nonpayment-unit-size',
          'sf-nonpayment-bedrooms',
          'sf-nonpayment-rent-owed',
          'sf-nonpayment-fees',
        ],
      },
    ],
    sources: [
      evictionHelp,
      rechecked(
        pageSource(
          'sf-nonpayment-amendments',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco eviction amendments: 2026 S-97 (current)',
          'S.F. Admin. Code § 37.9 amendment history',
          'Ord. 219-26, File No. 260680, App. 10/29/2026, Eff. 11/29/2026; Ord. 220-26, File No. 260962, App. 10/29/2026, Eff. 11/29/2026)',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-fee-disclosure-start',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
          'San Francisco fee disclosures: 2026 S-97 (current)',
          'S.F. Admin. Code § 37.9G(d)',
          'Lease agreements dated January 1, 2027 or later shall disclose the Total Estimated Monthly Cost for the unit on the first page of the lease',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-nonpayment-threshold',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco Rent Ordinance: Evictions: 2026 S-97 (current)',
          'S.F. Admin. Code § 37.9(a)(1)(D)',
          'subsection (a)(1) is limited to defaults in payment where the amount due exceeds one month of fair market rent for the San Francisco metropolitan area',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-nonpayment-unit-size',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco Rent Ordinance: Evictions: 2026 S-97 (current)',
          'S.F. Admin. Code § 37.9(a)(1)(D)',
          'set annually by the U.S. Department of Housing and Urban Development for an equivalent sized rental unit as that occupied by the tenant.',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-nonpayment-bedrooms',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco Rent Ordinance: Evictions: 2026 S-97 (current)',
          'S.F. Admin. Code § 37.9(a)(1)(D)',
          'The written notice to the tenant required under Section 37.9(c) shall state the number of bedrooms in the tenant’s rental unit.',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-nonpayment-rent-owed',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco Rent Ordinance: Evictions: 2026 S-97 (current)',
          'S.F. Admin. Code § 37.9(a)(1)(D)',
          'Nothing in this subsection (a)(1)(D) shall relieve a tenant of the obligation to pay rent, nor restrict a landlord’s ability to recover rent due.',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-nonpayment-fees',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco Rent Ordinance: Evictions: 2026 S-97 (current)',
          'S.F. Admin. Code § 37.9(a)(1)(A)',
          'or to the nonpayment of fees or charges imposed in violation of Section 37.9G(d) or any other law.',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-just-cause-law',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco Rent Ordinance: Evictions',
          'S.F. Admin. Code § 37.9(a)',
          'A landlord shall not endeavor to recover possession of a rental unit unless:',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-shared-home',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco Rent Ordinance: Shared-unit exception',
          'S.F. Admin. Code § 37.9(b)',
          'A landlord who resides in the same rental unit with his or her tenant may evict said tenant without just cause as required under Section 37.9(a) above.',
        ),
        '2026-12-08',
      ),
      {
        id: 'sf-just-cause',
        title: 'San Francisco Rent Board: Overview of Just Cause Evictions',
        citation: 'S.F. Admin. Code § 37.9(a)',
        url: 'https://www.sf.gov/information--overview-just-cause-evictions',
        jurisdiction: 'SF',
        ...checked,
        quote:
          'In order to evict a tenant from a rental unit covered by the Rent Ordinance, a landlord must have a "just cause" reason',
      },
    ],
  },
  'lockout-or-threats': {
    resources: [
      {
        title: 'Eviction Defense Collaborative',
        description:
          'Free legal help for San Francisco tenants facing eviction. Call 415-659-9184 or check their page for drop-in hours at 976 Mission Street.',
        url: 'https://evictiondefense.org/legal-assistance-services/',
      },
      {
        title: 'Housing Rights Committee of San Francisco',
        description:
          'Tenant counseling at 415-703-8644. Check their page for current hours. They do not give legal advice.',
        url: 'https://www.hrcsf.org/tenant-counseling-services',
      },
      {
        title: 'San Francisco Rent Board counselors',
        description:
          'Free counseling on San Francisco Rent Ordinance topics at 415-252-4600, weekdays 9 am to 12 pm and 1 pm to 4 pm. They cannot give legal advice.',
        url: 'https://www.sf.gov/speak-rent-board-counselor',
      },
    ],
    firstStep: {
      title: 'Get legal help today',
      description:
        'If you are in immediate danger, call 911 first. Then call the Eviction Defense Collaborative at 415-659-9184 right away. Tell them you are locked out, without utilities, or being threatened.',
      sourceIds: [
        'oag-lockouts',
        'sf-evictions',
        'sf-eviction-help',
        'civ-lockout-intent',
        'civ-lockout-utilities',
        'civ-lockout-access',
        'civ-lockout-injunction',
      ],
    },
    notes: [
      'San Francisco law bans landlords from threatening you with physical harm in bad faith. A court may award damages if your landlord breaks this law.',
      'Ask a tenant counselor or lawyer whether San Francisco’s tenant harassment law covers your home.',
    ],
    steps: [
      {
        title: 'Report it to the Rent Board',
        description:
          'You can file a Report of Alleged Wrongful Eviction with the SF Rent Board. Do this in addition to—not instead of—calling a lawyer today. Filing a Rent Board report does not stop or delay a court eviction.',
        sourceIds: ['sf-report', 'sf-report-no-delay'],
      },
    ],
    sources: [
      evictionHelp,
      rechecked(
        pageSource(
          'sf-evictions',
          'SF',
          'https://www.sf.gov/evictions-san-francisco',
          'San Francisco Rent Board: Evictions in San Francisco',
          'San Francisco Rent Board guidance',
          'shut off utilities, or engage in harassing behavior to remove a tenant. They must follow the legal process.',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-harassment',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
          'S.F. Admin. Code § 37.10B',
          'S.F. Admin. Code § 37.10B(a)(8)',
          'Threaten the tenant, by word or gesture, with physical harm;',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-report',
          'SF',
          'https://www.sf.gov/report-wrongful-eviction',
          'San Francisco Rent Board: Report a wrongful eviction',
          'San Francisco Rent Board guidance',
          'If a tenant believes an eviction or attempted eviction is unlawful, the tenant may file a Report of Alleged Wrongful Eviction',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-report-no-delay',
          'SF',
          'https://www.sf.gov/report-wrongful-eviction',
          'SF Rent Board: Report a wrongful eviction',
          'SF Rent Board reporting procedure',
          'The filing of a Report of Alleged Wrongful Eviction with the Rent Board DOES NOT delay or prevent the landlord from pursuing an eviction through the courts.',
        ),
        '2026-12-08',
      ),
      rechecked(
        pageSource(
          'sf-harassment-damages',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
          'S.F. Admin. Code § 37.10B',
          'S.F. Admin. Code § 37.10B(c)(5)',
          'is liable for each and every such offense for money damages',
        ),
        '2026-12-10',
      ),
    ],
  },
  'repairs-not-made': {
    resources: [
      {
        title: 'San Francisco Department of Building Inspection complaints',
        description:
          'Report unsafe living conditions online or by calling 311.',
        url: SF_BUILDING_COMPLAINT,
      },
      rentBoardCounselors,
    ],
    notes: [],
    steps: [
      {
        title: 'Ask the Department of Building Inspection to inspect',
        description:
          'For serious problems, file a complaint with the Department of Building Inspection (DBI) online or by calling 311. You can file anonymously, though complaint records are public.',
        sourceIds: ['sf-building-complaint'],
      },
      {
        title: 'Ask a Rent Board counselor about a petition',
        description:
          'Ask whether your unit is covered by the Rent Ordinance and whether you can file a decrease-in-services petition.',
        sourceIds: ['sf-repair-steps'],
      },
    ],
    sources: [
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
  },
  mold: {
    resources: [
      {
        title: 'SF Department of Building Inspection complaints',
        description:
          'Ask for a city inspection of living conditions online or by calling 311.',
        url: SF_BUILDING_COMPLAINT,
      },
      rentBoardCounseling,
    ],
    notes: [],
    steps: [
      {
        title: 'Report it to the Department of Building Inspection',
        description:
          'Report the problem to the San Francisco Department of Building Inspection (DBI) online or by calling 311, and ask for an inspection.',
        sourceIds: ['mold-dbi-complaint'],
      },
    ],
    sources: [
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
  },
  pests: {
    resources: [rentBoardCounseling],
    notes: [],
    steps: [],
    sources: [],
  },
  'entry-without-notice': {
    resources: [
      {
        title: 'San Francisco Rent Board counselors',
        description:
          'Free counseling on San Francisco Rent Ordinance topics at 415-252-4600, weekdays 9 am to 12 pm and 1 pm to 4 pm. They cannot give legal advice.',
        url: 'https://www.sf.gov/speak-rent-board-counselor',
      },
      {
        title: 'Housing Rights Committee of San Francisco',
        description:
          'Tenant counseling at 415-703-8644. Check their page for current hours. They do not give legal advice.',
        url: 'https://www.hrcsf.org/tenant-counseling-services',
      },
    ],
    notes: [],
    steps: [
      {
        title: 'Know San Francisco’s rule on refusing entry',
        description:
          'If San Francisco’s Rent Ordinance covers your home, its eviction rules apply instead of the state’s. Under S.F. Admin. Code § 37.9(a)(6), refusing your landlord access that state or local law requires, after a written notice to stop refusing, can be a reason for eviction. Do not wait for that notice to get advice.',
        sourceIds: [
          'sf-entry-just-cause',
          'sf-entry-refusal',
          'civ-entry-local-law',
        ],
      },
    ],
    sources: [
      rechecked(
        pageSource(
          'sf-entry-just-cause',
          'SF',
          'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273',
          'San Francisco Administrative Code § 37.9',
          'S.F. Admin. Code § 37.9(a)(6)',
          'The tenant has, after written notice to cease, refused the landlord access to the rental unit as required by State or local law;',
        ),
        '2026-12-10',
      ),
      rechecked(
        pageSource(
          'sf-entry-refusal',
          'SF',
          'https://www.sf.gov/information--landlord-access-unit',
          'San Francisco Rent Board: Landlord Access to a Unit',
          'Cal. Civ. Code § 1954',
          'If a tenant unreasonably refuses to give the landlord access to the unit, that could be the basis for a “just cause” eviction.',
        ),
        '2026-12-08',
      ),
    ],
  },
  'ca-rent-cap': {
    resources: [rentBoardPhone],
    firstStep: {
      title: 'Check San Francisco rent control first',
      description:
        'Ask the SF Rent Board whether San Francisco’s rent control law—which may give you stronger limits—covers your home.',
      sourceIds: ['civ-cap-local'],
    },
    notes: [],
    steps: [],
    sources: rentCheckSources.SF,
  },
  'rent-increase-notice': {
    resources: [rentBoardPhone],
    notes: [],
    steps: [],
    sources: rentCheckSources.SF,
  },
  retaliation: {
    resources: [evictionNoticeHelp, rentBoardCounseling],
    notes: [],
    steps: [],
    sources: [],
  },
  discrimination: {
    resources: [evictionNoticeHelp, rentBoardCounseling],
    notes: [],
    steps: [],
    sources: [],
  },
  'move-in-fees': {
    resources: [rentBoardCounseling],
    notes: [],
    steps: [],
    sources: [],
  },
};

/** By the statewide guide's id. */
export const sanFrancisco: Record<string, CitySection> = Object.fromEntries(
  Object.entries(sections).map(([id, section]) => [
    id,
    { ...section, translations: translations[id] },
  ]),
);
