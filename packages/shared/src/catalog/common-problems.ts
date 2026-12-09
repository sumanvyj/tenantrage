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
  relatedIssueIds: ['retaliation', 'sf-buyout-offer'],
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
    'You rent a home in San Francisco.',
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

const depositTooHigh: TenantIssue = {
  id: 'move-in-fees',
  relatedIssueIds: ['deposit-too-high', 'deposit-nonrefundable'],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My move-in fee or deposit seems too high',
  shortDescription:
    'Your landlord wants more than one month of rent as a deposit, or adds move-in, pet or cleaning fees.',
  summary:
    'For most California rentals, a security deposit can be no more than one month of rent. A fee with another name, such as a move-in fee, can count as security. Security cannot be labeled nonrefundable. Application screening fees are governed separately by Civil Code §1950.6.',
  keywords: [
    'move-in fee',
    'move in fee',
    'cleaning fee',
    'pet deposit',
    'pet fee',
    'two months',
    'deposit too high',
    'extra fees',
    'application screening fee',
  ],
  workflow: 'information',
  eligibility: [
    'You rent, or are about to rent, a home in California.',
    'You were asked to pay a deposit, move-in, pet or cleaning charge, or an application screening fee.',
  ],
  exceptions: [
    'The one-month limit generally applies to security demanded or collected on or after July 1, 2024. A qualifying small landlord may charge more, with a service-member exception. Advance rent and tenant-requested alterations have separate provisions. Ask a counselor to check the charge and any exception.',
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
        'deposit-cap',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.',
        'California Civil Code § 1950.5',
        'Cal. Civ. Code § 1950.5(c)(1)',
        'Except as provided in paragraph (2), (3), or (5), a landlord shall not demand or receive security, however denominated, in an amount or value in excess of an amount equal to one month’s rent,',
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
        'deposit-older-security',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.',
        'California Civil Code § 1950.5',
        'Cal. Civ. Code § 1950.5(c)(6)',
        'This subdivision shall not apply to a security collected or demanded by the landlord before July 1, 2024.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'deposit-small-landlord',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.',
        'California Civil Code § 1950.5',
        'Cal. Civ. Code § 1950.5(c)(5)(A)',
        'in an amount or value in excess of an amount equal to two months’ rent, in addition to any rent for the first month paid on or before initial occupancy if the landlord meets both',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'deposit-service-member',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.',
        'California Civil Code § 1950.5',
        'Cal. Civ. Code § 1950.5(c)(5)(B)',
        'Subparagraph (A) shall not apply if the prospective tenant is a service member.',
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
    {
      id: 'oag-deposit-limit',
      citation: 'Cal. Civ. Code § 1950.5',
      ...oag,
      quote:
        'For most residential rental properties, landlords may only charge a security deposit of up to one month’s rent.',
    },
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Add up what you were charged',
      description:
        'List the deposit and every move-in, pet or cleaning charge, with the purpose and date. Ask a counselor which charges count as security and whether the one-month limit or an exception applies. List application screening fees separately; they are governed by §1950.6.',
      sourceIds: [
        'deposit-security-definition',
        'deposit-cap',
        'screening-fee-separate',
        'oag-deposit-limit',
      ],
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

export const commonProblemIssues: TenantIssue[] = [
  evictionNotice,
  retaliation,
  discrimination,
  pests,
  depositTooHigh,
];
