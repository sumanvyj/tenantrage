import type { LegalSource, TenantIssue } from '../types.ts';
import {
  agTenantsResource,
  evictionNoticeHelp,
  lawHelpCA,
  pageSource,
  rechecked,
  rentBoardCounseling,
} from './sources.ts';

const checked: Pick<LegalSource, 'checkedOn' | 'verifiedBy'> = {
  checkedOn: '2026-12-08',
  verifiedBy: 'ai-only',
};

const oag = {
  title: 'California Attorney General: Landlord-Tenant Issues',
  url: 'https://oag.ca.gov/tenants',
  jurisdiction: 'CA',
  ...checked,
} as const;

const escalationResources = [
  evictionNoticeHelp,
  rentBoardCounseling,
  lawHelpCA,
  agTenantsResource,
];

const evictionNotice: TenantIssue = {
  id: 'eviction-notice',
  relatedIssueIds: [
    'retaliation',
    'sf-buyout-offer',
    'sf-rental-fee-disclosures',
  ],
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'I got an eviction notice or court papers',
  shortDescription:
    'Your landlord gave you a notice to pay or move out, or you were served with an eviction case.',
  summary:
    'Get local legal help today and do not ignore any notice or court papers. If handed an unlawful detainer Summons and Complaint, you generally have 10 court days to respond, excluding weekends and court holidays. Ask a lawyer to confirm your exact deadline and available defenses.',
  keywords: [
    'evict',
    'eviction',
    'eviction notice',
    'notice to quit',
    'pay or quit',
    '3-day',
    'three day',
    '30-day',
    '60-day',
    'move out notice',
    'court papers',
    'summons',
    'unlawful detainer',
  ],
  workflow: 'urgent',
  eligibility: [
    'You rent your home in San Francisco.',
    'You got a written notice to pay, fix something or move out, or you got eviction court papers.',
  ],
  exceptions: [
    'Coverage and exceptions matter. San Francisco has a shared-unit exception when the landlord lives with the tenant. State just-cause protection has occupancy requirements and exemptions, and does not apply alongside a local just-cause ordinance covering the property. Ask a lawyer which law applies.',
  ],
  sources: [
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
        'ccp-answer-days',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=1167.',
        'California Code of Civil Procedure § 1167',
        'Cal. Code Civ. Proc. § 1167(a)',
        'the defendant’s response shall be filed within 10 days, excluding Saturdays and Sundays and other judicial holidays, after the complaint is served upon the defendant.',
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
    rechecked(
      pageSource(
        'state-just-cause',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.',
        'California Civil Code § 1946.2',
        'Cal. Civ. Code § 1946.2(a)',
        'the owner of the residential real property shall not terminate a tenancy without just cause, which shall be stated in the written notice to terminate tenancy.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'state-local-relationship',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.',
        'California Civil Code § 1946.2',
        'Cal. Civ. Code § 1946.2(i)(2)',
        'A residential real property shall not be subject to both a local ordinance requiring just cause for termination of a residential tenancy and this section.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'courts-service',
        'CA',
        'https://selfhelp.courts.ca.gov/eviction-tenant/summons-complaint',
        'California Courts: Summons-Unlawful Detainer-Eviction',
        'California Courts eviction guide',
        'You usually have 10 court days to respond, but you may have more, depending on how you were served.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-eviction-help',
        'SF',
        'https://www.sf.gov/information--what-do-eviction-notice',
        'SF Rent Board: What to do with an Eviction Notice',
        'SF Rent Board referral guidance',
        'If you receive an Unlawful Detainer you should immediately contact the Eviction Defense Collaborative at 415-659-9184.',
      ),
      '2026-12-08',
    ),
    {
      id: 'courts-notice-days',
      title: 'California Courts Self-Help: Types of notices',
      citation: 'California Courts eviction guide',
      url: 'https://selfhelp.courts.ca.gov/eviction-tenant/notice-types',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'The number of days in the notice is the deadline for when you have to do what the notice says.',
    },
    {
      id: 'courts-answer',
      title: 'California Courts Self-Help: The eviction process for tenants',
      citation: 'California Courts eviction guide',
      url: 'https://selfhelp.courts.ca.gov/eviction-tenant',
      jurisdiction: 'CA',
      ...checked,
      quote:
        'You must file your response papers within 10 days. If you don’t, the judge can decide the case without hearing from you.',
    },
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
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified help today',
      description:
        'Call the Eviction Defense Collaborative at 415-659-9184. Tell them the date you got the notice or court papers.',
      sourceIds: ['sf-eviction-help', 'courts-notice-days', 'ccp-answer-days'],
    },
    {
      title: 'If you got court papers, respond on time',
      description:
        'If the Summons and Complaint were handed to you, generally file a response within 10 court days, excluding Saturdays, Sundays and court holidays. Other service methods can change the deadline. Contact local legal help immediately to confirm it; negotiations do not replace filing a timely response.',
      sourceIds: ['courts-answer', 'ccp-answer-days', 'courts-service'],
    },
    {
      title: 'Ask if the reason is allowed',
      description:
        'Ask a lawyer whether San Francisco Rent Ordinance §37.9 or state Civil Code §1946.2 applies and whether the reason and notice satisfy that law. State protection has occupancy requirements and exemptions; the two just-cause regimes do not both apply to the same property.',
      sourceIds: [
        'sf-just-cause-law',
        'sf-shared-home',
        'state-just-cause',
        'state-local-relationship',
      ],
    },
    {
      title: 'Have a lawyer check nonpayment amounts and fees',
      description:
        'Effective November 29, 2026, SF §37.9(a)(1)(D) limits nonpayment evictions to amounts exceeding one month of HUD fair market rent for the San Francisco metropolitan area for an equivalent sized unit. The notice required by §37.9(c) must state the number of bedrooms. Ask a lawyer how the rule applies and what to do if that information is missing. This does not cancel rent owed or prevent recovery of rent due. Section 37.9(a)(1)(A) also excludes nonpayment of fees imposed in violation of §37.9G(d) or other law; the new §37.9G(d) disclosures apply to leases dated January 1, 2027 or later. Keep all response deadlines.',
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
  evidenceChecklist: [
    'The notice or court papers, with every page',
    'The date and how you got them',
    'Your lease and proof of rent payments',
    'Messages with your landlord',
  ],
  escalationResources,
};

const retaliation: TenantIssue = {
  id: 'retaliation',
  relatedIssueIds: [
    'repairs-not-made',
    'eviction-notice',
    'sf-landlord-harassment',
  ],
  category: 'harassment',
  jurisdiction: 'CA',
  title: 'My landlord is punishing me for speaking up',
  shortDescription:
    'You asked for repairs or used your rights, and now your landlord is trying to evict you or take things away.',
  summary:
    'A landlord may not retaliate against you for using your rights, such as asking for repairs or questioning a rent increase.',
  keywords: [
    'retaliation',
    'retaliate',
    'retaliating',
    'punish',
    'revenge',
    'getting back at me',
    'after i complained',
    'because i complained',
    'after i asked',
    'after i reported',
  ],
  workflow: 'information',
  eligibility: [
    'You rent your home in California.',
    'Your landlord acted against you after you used your rights as a tenant.',
  ],
  exceptions: [
    'Action taken afterward is not automatically retaliation. The law permits action for a lawful cause, and tenants need evidence of a retaliatory purpose. Special protections for habitability complaints have additional conditions; ask a lawyer to assess the facts.',
    'If you got an eviction notice or court papers, get legal help today. The deadlines are short.',
  ],
  sources: [
    rechecked(
      pageSource(
        'retaliation-law',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.',
        'California Civil Code § 1942.5',
        'Cal. Civ. Code § 1942.5(d)',
        'it is unlawful for a lessor to increase rent, decrease services, cause a lessee to quit involuntarily, bring an action to recover possession, or threaten to do any of those acts,',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'retaliation-protected-rights',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.',
        'California Civil Code § 1942.5',
        'Cal. Civ. Code § 1942.5(d)',
        'because the lessee has lawfully organized or participated in a lessees’ association or an organization advocating lessees’ rights or has lawfully and peaceably exercised any rights under the law.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'retaliation-lawful-cause',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.',
        'California Civil Code § 1942.5',
        'Cal. Civ. Code § 1942.5(f)',
        'or the lessor’s right to do any of the acts described in subdivision (a) or (d) for any lawful cause.',
      ),
      '2026-12-08',
    ),
    {
      id: 'oag-retaliation',
      citation: 'Cal. Civ. Code § 1942.5',
      ...oag,
      quote:
        'Landlords may not retaliate against tenants for exercising their rights.',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Write down what happened, in order',
      description:
        'Note the date you asked for repairs or complained, and the date of each thing your landlord did after that.',
      sourceIds: [
        'retaliation-law',
        'retaliation-protected-rights',
        'oag-retaliation',
      ],
    },
    {
      title: 'Talk to a tenant counselor or lawyer',
      description: 'Bring your dates and messages. Ask what you can do next.',
      sourceIds: [],
    },
  ],
  evidenceChecklist: [
    'Your repair requests or complaints, with dates',
    'Notices and messages your landlord sent afterward',
    'Any city inspection reports',
  ],
  escalationResources,
};

const discrimination: TenantIssue = {
  id: 'discrimination',
  relatedIssueIds: ['retaliation', 'sf-landlord-harassment'],
  category: 'harassment',
  jurisdiction: 'CA',
  title: 'My landlord is discriminating against me',
  shortDescription:
    'You were refused a home or treated worse because of who you are, a disability, or a Section 8 voucher.',
  summary:
    'California housing law prohibits discrimination based on protected characteristics such as race, religion, gender, disability, familial status and source of income, including Section 8 housing vouchers.',
  keywords: [
    'discrimination',
    'discriminate',
    'discriminating',
    'racist',
    'race',
    'disability',
    'immigration status',
    'section 8',
    'voucher',
    'refused to rent',
    'service animal',
  ],
  workflow: 'information',
  eligibility: [
    'You rent, or tried to rent, a home in California.',
    'You think you were treated worse because of a protected characteristic.',
  ],
  exceptions: [
    'Not all unfair treatment is illegal discrimination. A lawyer can tell you whether the law covers what happened.',
  ],
  sources: [
    rechecked(
      pageSource(
        'feha-discrimination',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=12955.',
        'California Government Code § 12955',
        'Cal. Gov. Code § 12955(a)',
        'race, color, religion, sex, gender, gender identity, gender expression, sexual orientation, marital status, national origin, ancestry, familial status, source of income, disability, veteran or military status, or genetic information of that person.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'feha-vouchers',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=12955.',
        'California Government Code § 12955',
        'Cal. Gov. Code § 12955(p)(1)',
        'including, but not limited to, federal housing assistance vouchers issued under Section 8 of the United States Housing Act of 1937 (42 U.S.C. Sec. 1437f).',
      ),
      '2026-12-08',
    ),
    {
      id: 'oag-discrimination',
      citation: 'California Attorney General tenant guidance',
      ...oag,
      quote:
        'Discrimination may take many different forms, but can include refusing to rent to a certain tenant, providing a tenant with less favorable rental terms, targeting certain tenants for eviction, or more.',
    },
    {
      id: 'oag-discrimination-help',
      citation: 'California Attorney General tenant guidance',
      ...oag,
      quote:
        'You can also file a complaint with the California Civil Rights Department.',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Write down what was said and done',
      description:
        'Note dates, names and exact words. Save listings, applications and messages.',
      sourceIds: ['feha-discrimination', 'feha-vouchers', 'oag-discrimination'],
    },
    {
      title: 'Talk to a lawyer or file a complaint',
      description:
        'You can file a complaint with the California Civil Rights Department. Ask soon, because deadlines may apply.',
      sourceIds: ['oag-discrimination-help'],
    },
  ],
  evidenceChecklist: [
    'Texts, emails, voicemails and letters',
    'The rental listing and your application',
    'Names of witnesses',
  ],
  escalationResources,
};

const pests: TenantIssue = {
  id: 'pests',
  relatedIssueIds: ['repairs-not-made', 'mold'],
  category: 'repairs',
  jurisdiction: 'CA',
  title: 'My home has rats, roaches or other pests',
  shortDescription:
    'There are pests in your home and your landlord has not dealt with them.',
  summary:
    'Rodents and vermin can make housing uninhabitable. State law sets sanitation standards for the start of a tenancy and areas under landlord control; a qualifying infestation can make a building substandard. Get qualified local help promptly if conditions threaten your health or safety.',
  keywords: [
    'pests',
    'rats',
    'mice',
    'mouse',
    'rodents',
    'roach',
    'cockroach',
    'vermin',
    'infestation',
    'infested',
    'exterminator',
  ],
  workflow: 'urgent',
  eligibility: [
    'You rent a home in California.',
    'Your home has rats, mice, roaches or other vermin.',
  ],
  exceptions: ['Tenants must keep their own unit clean and sanitary.'],
  sources: [
    rechecked(
      pageSource(
        'habitability-vermin',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.',
        'California Civil Code § 1941.1',
        'Cal. Civ. Code § 1941.1(a)(6)',
        'all areas under control of the landlord, kept in every part clean, sanitary, and free from all accumulations of debris, filth, rubbish, garbage, rodents, and vermin.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'substandard-infestation',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17920.3.',
        'California Health and Safety Code § 17920.3',
        'Cal. Health & Safety Code § 17920.3(a)(12)',
        'Infestation of insects, vermin, or rodents as determined by a health officer',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'oag-repair-report',
        'CA',
        'https://oag.ca.gov/tenants',
        'California Attorney General: Housing conditions',
        'California Attorney General tenant guidance',
        'If a landlord refuses to make repairs, tenants should contact their local code enforcement office or local health department.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'oag-tenant-sanitation',
        'CA',
        'https://oag.ca.gov/tenants',
        'California Attorney General: Housing conditions',
        'California Attorney General tenant guidance',
        'Tenants are responsible for keeping their units clean and sanitary, and for using appliances and fixtures as intended.',
      ),
      '2026-12-08',
    ),
    {
      id: 'oag-vermin',
      citation: 'Cal. Civ. Code § 1941.1',
      ...oag,
      quote: 'keeping the property free from roaches, rats, and other vermin',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified local help first',
      description:
        'Contact a tenant counselor or lawyer promptly, especially if the infestation threatens health or safety. Ask how to get an inspection and safe treatment.',
      sourceIds: ['habitability-vermin', 'substandard-infestation'],
    },
    {
      title: 'Tell your landlord in writing',
      description:
        'Say what you saw, where and when, and ask for a treatment date. Keep a copy.',
      sourceIds: [
        'habitability-vermin',
        'substandard-infestation',
        'oag-vermin',
      ],
    },
    {
      title: 'Ask the city for help',
      description:
        'If your landlord does not act, contact your local health department or code enforcement office and ask how to request an inspection.',
      sourceIds: ['oag-repair-report'],
    },
  ],
  evidenceChecklist: [
    'Dated photos or videos of pests, droppings or damage',
    'Your messages to your landlord and any replies',
  ],
  escalationResources: escalationResources.slice(1),
};

const moveInFees: TenantIssue = {
  id: 'move-in-fees',
  relatedIssueIds: [
    'deposit-too-high',
    'deposit-nonrefundable',
    'sf-rental-fee-disclosures',
  ],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'I was charged move-in or application screening fees',
  shortDescription:
    'Your landlord adds move-in, pet, cleaning or application screening charges.',
  summary:
    'Ask what each non-deposit move-in charge pays for. A fee called a move-in, pet or cleaning fee can count as security depending on its purpose; see the related guide on excessive security deposits for deposit limits. Security cannot be labeled nonrefundable. Application screening fees are governed separately by Civil Code §1950.6.',
  keywords: [
    'move-in fee',
    'move in fee',
    'cleaning fee',
    'pet deposit',
    'pet fee',
    'extra fees',
    'application screening fee',
  ],
  workflow: 'information',
  eligibility: [
    'You rent, or are about to rent, a home in California.',
    'You were asked to pay a move-in, pet or cleaning charge, or an application screening fee.',
  ],
  exceptions: [
    'Whether a charge counts as security depends on its purpose, not just its name. Use the related guide on excessive security deposits for the cap and its exceptions; ask a counselor to classify the charge and check the screening process.',
  ],
  sources: [
    rechecked(
      pageSource(
        'deposit-security-definition',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.',
        'California Civil Code § 1950.5',
        'Cal. Civ. Code § 1950.5(b)',
        '“security” means any payment, fee, deposit, or charge, including, but not limited to, any payment, fee, deposit, or charge, except as provided in Section 1950.6,',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'screening-fee-separate',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.6.',
        'California Civil Code § 1950.6',
        'Cal. Civ. Code § 1950.6(k)',
        'shall not be considered “security” as that term is used in Section 1950.5.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'screening-fee-receipt',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.6.',
        'California Civil Code § 1950.6',
        'Cal. Civ. Code § 1950.6(d)',
        'which receipt shall itemize the out-of-pocket expenses and time spent by the landlord or their agent to obtain and process the information about the applicant.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'deposit-nonrefundable',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.',
        'California Civil Code § 1950.5',
        'Cal. Civ. Code § 1950.5(n)',
        'A lease or rental agreement shall not contain a provision characterizing any security as “nonrefundable.”',
      ),
      '2026-12-08',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Add up what you were charged',
      description:
        'List each move-in, pet or cleaning charge, with its purpose and date. Ask a counselor which charges count as security, then check the related guide on excessive security deposits for the cap. List application screening fees separately; they are governed by §1950.6.',
      sourceIds: ['deposit-security-definition', 'screening-fee-separate'],
    },
    {
      title: 'Ask your landlord to explain in writing',
      description:
        'Ask what each fee is for and request the itemized receipt for any application screening fee. Keep the reply, then ask a tenant counselor to check the charges and the screening process.',
      sourceIds: ['screening-fee-receipt'],
    },
  ],
  evidenceChecklist: [
    'Your lease and the list of move-in charges',
    'Receipts or bank records',
    'Messages about the fees',
  ],
  escalationResources: escalationResources.slice(1),
};

const sfRentalFeeDisclosures: TenantIssue = {
  id: 'sf-rental-fee-disclosures',
  relatedIssueIds: ['move-in-fees', 'eviction-notice', 'deposit-too-high'],
  category: 'rent',
  jurisdiction: 'SF',
  title: 'Starting January 1, 2027: SF rental fee disclosures',
  shortDescription:
    'Starting January 1, 2027, SF online listings must disclose rental fees; leases dated on or after that day must show the total cost.',
  summary:
    'Starting January 1, 2027, San Francisco online rental listings must clearly disclose application, screening and similar charges. If rent is shown, the Total Estimated Monthly Cost must appear beside it in the same size font. Leases dated January 1, 2027 or later must show that total on page one and beside rent wherever rent appears, and itemize fees. Missing substantial compliance can give a tenant an early termination option; lease disclosure failures also limit eviction and late penalties over the undisclosed fee. Ask a counselor or lawyer before acting.',
  keywords: [
    'hidden fees',
    'rental fees',
    'total estimated monthly cost',
    'online listing',
    'application fee',
    'screening fee',
    'lease disclosures',
    'January 2027',
  ],
  workflow: 'information',
  eligibility: [
    'You are considering or renting a San Francisco rental unit; ask a counselor whether Chapter 37 covers it.',
    'For online listing requirements, the start date is January 1, 2027; lease requirements cover agreements dated January 1, 2027 or later.',
  ],
  exceptions: [
    'These disclosure requirements have a future start date as of the AI check on December 8, 2026.',
    'Disclosure does not authorize a fee or rent increase otherwise prohibited for a rent-controlled tenant.',
    'Section 37.9G(d) limits specified remedies and penalties; it does not cancel a fee otherwise lawfully agreed to in the lease or prevent the landlord from recovering amounts due.',
    'Whether a disclosure substantially complies requires individual review. Get legal help immediately for any eviction notice or court papers, and keep all response deadlines.',
  ],
  sources: [
    rechecked(
      pageSource(
        'sf-fee-total',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(b)',
        '“Total Estimated Monthly Cost” shall mean the base rent, plus any other lawful fees or charges that landlord may require the tenant to pay to or on behalf of the landlord',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-ongoing',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(b)',
        'on an ongoing basis as a condition of the tenancy.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-listing-application',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(c)',
        'Commencing January 1, 2027, online listings for rental units shall include a clear and conspicuous disclosure of any application fees, screening fees, or similar charges that will be required of prospective tenants;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-listing-rent',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(c)',
        'if a listing states the rent then it shall also include the Total Estimated Monthly Cost for the unit, in the same sized font as the rent and adjacent to the rent,',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-listing-itemization',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(c)',
        'The listing shall also itemize any fees or charges that are included in the Total Estimated Monthly Cost, with a statement of the purpose and amount of each fee or charge.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-listing-noncompliance',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(c)',
        'If the listing does not disclose the Total Estimated Monthly Cost in substantial compliance with these requirements,',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-termination-notice',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(c)',
        'the subsequent tenant shall have the option during the term of the lease agreement to terminate the tenancy at any time by providing written notice to the landlord.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-termination-penalties',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(c)',
        'The landlord may not impose any penalties on the tenant or deduct from the tenant’s security deposit solely due to such early termination, notwithstanding any lease provision to the contrary.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-lease-date',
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
        'sf-fee-lease-placement',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(d)',
        'in the same size font as the rent and adjacent to the rent wherever the rent appears, so that both figures are presented together.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-lease-itemization',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(d)',
        'The agreement shall also itemize any fees and charges that are included in the Total Estimated Monthly Cost, with a statement of the purpose and amount of each fee or charge;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-variable-costs',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(d)',
        'the itemization shall specify the manner in which the amounts are calculated and shall state the average monthly costs for the unit over the prior 12 months.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-lease-noncompliance',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(d)',
        'If the agreement requires the tenant to pay a fee or charge but does not disclose the fee or charge substantially in compliance with these requirements,',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-lease-termination',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(d)',
        'the tenant shall have the option to terminate the tenancy without penalty as provided in Section 37.9G(c), in addition to any other remedies provided by law;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-no-eviction',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(d)',
        'the landlord may not recover possession of the unit for nonpayment of the fee or charge',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-no-late-penalties',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(d)',
        'the landlord may not impose late fees, penalties, interest, liquidated damages, or similar charges on the tenant due to the unpaid fee or charge.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-still-owed',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(d)',
        'does not relieve a tenant of the obligation to pay a fee or charge that was otherwise lawfully agreed to in the lease agreement or restrict a landlord’s ability to recover any such amounts due.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-fee-not-authorized',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901',
        'San Francisco fee disclosures: 2026 S-97 (current)',
        'S.F. Admin. Code § 37.9G(b)',
        'This Section 37.9G does not authorize a landlord to impose a fee or charge or rent increase on a rent-controlled tenant that is otherwise prohibited under this Chapter 37.',
      ),
      '2026-12-08',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Starting January 1, 2027: save and check the listing',
      description:
        'Save a dated copy. Check for clear application, screening and similar charges. When rent is stated, check for the Total Estimated Monthly Cost beside it in the same size font, and an itemization giving each included fee’s purpose and amount. The total includes base rent and other lawful ongoing fees required as a condition of tenancy, paid to or on behalf of the landlord.',
      sourceIds: [
        'sf-fee-listing-application',
        'sf-fee-listing-rent',
        'sf-fee-listing-itemization',
        'sf-fee-total',
        'sf-fee-ongoing',
      ],
    },
    {
      title: 'Check leases dated January 1, 2027 or later',
      description:
        'Check page one for the total and check that it appears beside rent in the same size font wherever rent appears. Each included fee must have its purpose and amount itemized. For a fee that varies monthly, the itemization must explain how it is calculated and state the unit’s average monthly costs over the prior 12 months.',
      sourceIds: [
        'sf-fee-lease-date',
        'sf-fee-lease-placement',
        'sf-fee-lease-itemization',
        'sf-fee-variable-costs',
      ],
    },
    {
      title: 'Ask a lawyer about missing disclosures before terminating',
      description:
        'If the listing’s total-cost disclosure does not substantially comply, the subsequent tenant may terminate during the lease term at any time by giving the landlord written notice. The landlord cannot impose penalties or deduct from security solely because of that early termination. A lease requiring a fee without substantially compliant disclosure also gives the termination option under §37.9G(c). Ask a lawyer to review the documents and notice before acting.',
      sourceIds: [
        'sf-fee-listing-noncompliance',
        'sf-fee-termination-notice',
        'sf-fee-termination-penalties',
        'sf-fee-lease-noncompliance',
        'sf-fee-lease-termination',
      ],
    },
    {
      title: 'Get advice about an undisclosed lease fee',
      description:
        'For a fee required by a covered lease without substantially compliant disclosure, §37.9G(d) bars recovery of possession for nonpayment of that fee and bars late fees, penalties, interest, liquidated damages or similar charges due to the unpaid fee. It does not cancel an otherwise lawfully agreed fee or prevent recovery of amounts due. Ask a lawyer how this applies; do not ignore any notice or court papers.',
      sourceIds: [
        'sf-fee-lease-noncompliance',
        'sf-fee-no-eviction',
        'sf-fee-no-late-penalties',
        'sf-fee-still-owed',
      ],
    },
  ],
  evidenceChecklist: [
    'Dated screenshots of the entire online listing, including rent and fees',
    'Every page of the dated lease and all fee schedules or addenda',
    'Fee demands, payment records and messages about disclosures',
    'Any termination notice or eviction papers, with the date and method of service',
  ],
  escalationResources,
};

export const commonProblemIssues: TenantIssue[] = [
  evictionNotice,
  retaliation,
  discrimination,
  pests,
  moveInFees,
  sfRentalFeeDisclosures,
];
