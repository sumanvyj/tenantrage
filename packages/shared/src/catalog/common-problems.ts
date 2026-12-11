import type { LegalSource, TenantIssue } from '../types.ts';
import { repairLetter } from './repairLetter.ts';
import {
  agTenantsResource,
  courtsEvictionHelp,
  courtsSelfHelp,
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

const escalationResources = [lawHelpCA, agTenantsResource];

const evictionNotice: TenantIssue = {
  id: 'eviction-notice',
  relatedIssueIds: [
    'retaliation',
    'sf-buyout-offer',
    'sf-rental-fee-disclosures',
  ],
  category: 'harassment',
  jurisdiction: 'CA',
  title: 'I got an eviction notice or court papers',
  shortDescription:
    'Your landlord gave you a notice to pay or move out, or you got eviction court papers.',
  summary:
    'Get local legal help today, and do not ignore any notice or court papers. If someone handed you eviction court papers (a Summons and Complaint for an unlawful detainer), you usually have 10 court days to respond. Court days do not include weekends or court holidays. Ask a lawyer to confirm your exact deadline and what defenses you may have.',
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
  workflow: 'information',
  urgent: true,
  eligibility: [
    'You rent your home in California.',
    'You got a written notice to pay, fix something or move out, or you got eviction court papers.',
  ],
  exceptions: [
    'Not every home has the same eviction protections. California’s statewide just-cause law has occupancy rules and exempts some properties. If a local just-cause law covers your home, it applies instead of the state law if it was adopted on or before September 1, 2019, or if it was adopted or amended later and meets the state’s rules for being more protective. If no local just-cause law covers your home, the state law may. The two never apply to the same home. Ask a lawyer which law applies to you.',
  ],
  sources: [
    {
      id: 'oag-legal-aid',
      citation: 'California Attorney General tenant guidance',
      ...oag,
      checkedOn: '2026-12-10',
      quote:
        'To find a legal aid office near where you live, please visit www.LawHelpCA.org.',
    },
    rechecked(
      pageSource(
        'state-local-older',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.',
        'California Civil Code § 1946.2',
        'Cal. Civ. Code § 1946.2(i)(1)(A)',
        'Residential real property subject to a local ordinance requiring just cause for termination of a residential tenancy adopted on or before September 1, 2019, in which case the local ordinance shall apply.',
      ),
      '2026-12-10',
    ),
    rechecked(
      pageSource(
        'state-local-protective',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.',
        'California Civil Code § 1946.2',
        'Cal. Civ. Code § 1946.2(i)(1)(B)',
        'adopted or amended after September 1, 2019, that is more protective than this section, in which case the local ordinance shall apply.',
      ),
      '2026-12-10',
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
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified help today',
      description:
        'Call a legal aid office or a lawyer. To find free or low-cost legal aid near you, go to www.LawHelpCA.org. Tell them the date you got the notice or court papers.',
      sourceIds: ['oag-legal-aid', 'courts-notice-days', 'ccp-answer-days'],
    },
    {
      title: 'Respond on time if you got court papers',
      description:
        'If someone handed you eviction court papers (a Summons and Complaint), you usually have 10 court days to file your response papers. Saturdays, Sundays and court holidays do not count. If you got the papers another way, your deadline may be different. Contact local legal help right away to confirm your deadline. Negotiating with your landlord does not replace filing your response on time.',
      sourceIds: ['courts-answer', 'ccp-answer-days', 'courts-service'],
    },
    {
      title: 'Ask a lawyer if the eviction reason is allowed',
      description:
        'Ask a lawyer whether California Civil Code § 1946.2 or a local just-cause law covers your home, and whether your landlord’s reason and notice follow that law. California’s law has occupancy rules and exempts some properties. The state law and a local just-cause law do not both apply to the same property.',
      sourceIds: [
        'state-just-cause',
        'state-local-relationship',
        'state-local-older',
        'state-local-protective',
      ],
    },
  ],
  evidenceChecklist: [
    'Every page of the notice or court papers',
    'The date you got the papers and how they were delivered',
    'Your lease and proof of rent payments',
    'Messages with your landlord',
  ],
  escalationResources: [...escalationResources, courtsEvictionHelp],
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
    'Your landlord may not retaliate against you (punish you or get back at you) for lawfully using your tenant rights, such as asking for repairs, questioning a rent increase or joining a tenants’ group. Retaliation can include raising your rent, cutting services, trying to evict you or threatening to do any of those things. Write down what happened and talk to a tenant counselor or lawyer.',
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
    'An action your landlord takes after you speak up is not automatically retaliation. Your landlord can still act for a lawful reason, so you need evidence showing they acted to punish you. Extra protections for complaints about unlivable conditions (habitability) have added requirements. Ask a lawyer to review your facts.',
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
        'Write down the date you asked for repairs or used your rights, and the date of each action or threat your landlord made after that.',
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
    'Any city or county inspection reports',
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
    'California law does not allow housing discrimination based on protected traits, such as race, religion, gender, disability, family status or source of income (including Section 8 housing vouchers). You can write down what happened and talk to a lawyer or file a complaint with the California Civil Rights Department.',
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
    'You believe a landlord refused to rent to you, gave you worse terms or treated you worse because of a protected trait.',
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
        'Write down dates, names and exact words. Save rental listings, applications and messages.',
      sourceIds: ['feha-discrimination', 'feha-vouchers', 'oag-discrimination'],
    },
    {
      title: 'Talk to a lawyer or file a complaint',
      description:
        'Talk to a lawyer, or file a complaint with the California Civil Rights Department. Act soon, because filing deadlines may apply.',
      sourceIds: ['oag-discrimination-help'],
    },
  ],
  evidenceChecklist: [
    'Texts, emails, voicemails and letters',
    'The rental listing and your application',
    'Names of anyone who saw or heard what happened',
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
    'Your home has pests and your landlord has not fixed the problem.',
  summary:
    'Get qualified local help right away if pests threaten your health or safety. Rats, roaches and other pests can make a home unlivable (uninhabitable). California law requires clean, pest-free conditions at the start of a tenancy and in areas your landlord controls. An infestation that meets the legal requirements can also make a building substandard.',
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
  ...repairLetter(
    'For example: Mouse droppings under the kitchen sink since early October. Roaches in the bathroom.',
  ),
  eligibility: [
    'You rent a home in California.',
    'Your home has rats, mice, roaches or other pests.',
  ],
  exceptions: [
    'You are responsible for keeping your own unit clean and sanitary.',
  ],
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
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified local help first',
      description:
        'Contact a tenant counselor or lawyer right away, especially if the pests threaten your health or safety. Ask how to request an inspection and safe pest treatment.',
      sourceIds: ['habitability-vermin', 'substandard-infestation'],
    },
    {
      title: 'Tell your landlord in writing',
      description:
        'Describe what pests you saw, where and when you saw them, and ask for a date when they will be treated. Keep a copy of your message.',
      sourceIds: [
        'habitability-vermin',
        'substandard-infestation',
        'oag-vermin',
      ],
    },
    {
      title: 'Ask your city or county for help',
      description:
        'If your landlord does not act, contact your local health department or code enforcement office and ask how to request an inspection.',
      sourceIds: ['oag-repair-report'],
    },
  ],
  evidenceChecklist: [
    'Dated photos or videos of pests, droppings or damage',
    'Your messages to your landlord and any replies',
  ],
  escalationResources: [...escalationResources, courtsSelfHelp],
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
    'A landlord is charging you move-in, pet, cleaning or application screening fees.',
  summary:
    'Ask what each move-in fee pays for. Even if a landlord calls something a move-in, pet or cleaning fee, it can still count as a security deposit ("security" under California law) depending on its purpose. See our related guide on excessive security deposits for deposit limits. A lease cannot call a security deposit "nonrefundable." Application screening fees are not treated as security deposits; they follow separate rules under California Civil Code § 1950.6.',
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
    'A landlord asked you to pay a move-in, pet or cleaning fee, or an application screening fee.',
  ],
  exceptions: [
    'Whether a fee counts as a security deposit depends on what it pays for, not just what the landlord calls it. Check our related guide on excessive security deposits for deposit caps and exceptions. Ask a tenant counselor to review how each charge is classified and check the application screening process.',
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
      title: 'List every fee you were charged',
      description:
        'Write down each move-in, pet or cleaning charge, along with its date and what it pays for. Ask a tenant counselor which charges count as a security deposit, then check our related guide on excessive security deposits for the legal cap. Keep application screening fees on a separate list, because they follow California Civil Code § 1950.6.',
      sourceIds: ['deposit-security-definition', 'screening-fee-separate'],
    },
    {
      title: 'Ask for a written explanation and receipt',
      description:
        'Ask the landlord in writing what each fee pays for. If you paid an application screening fee, ask for an itemized receipt showing their out-of-pocket costs and time spent. Save the reply and ask a tenant counselor to review the charges and the screening process.',
      sourceIds: ['screening-fee-receipt'],
    },
  ],
  evidenceChecklist: [
    'Your lease and the list of move-in charges',
    'Receipts or bank statements showing what you paid',
    'Messages about the fees',
  ],
  escalationResources,
};

const sfRentalFeeDisclosures: TenantIssue = {
  id: 'sf-rental-fee-disclosures',
  slug: 'rental-fee-disclosures',
  relatedIssueIds: ['move-in-fees', 'eviction-notice', 'deposit-too-high'],
  category: 'rent',
  jurisdiction: 'SF',
  title: 'SF rental fee disclosures (listings and leases from January 1, 2027)',
  shortDescription:
    'San Francisco online rental listings on or after January 1, 2027 must list fees upfront, and leases dated on or after that day must show the total monthly cost.',
  summary:
    'San Francisco online rental listings on or after January 1, 2027 must clearly show any application, screening or similar fees. If a listing shows the rent, it must also show the Total Estimated Monthly Cost right next to the rent in the same size font. Leases dated January 1, 2027 or later must show that total on page one and next to the rent wherever rent appears, and list each fee separately. If a listing’s total-cost disclosure does not substantially follow these rules, or a lease requires a fee without substantially following the disclosure rules, you may have the right to end your lease early. If a covered lease requires a fee without substantially following the disclosure rules, your landlord also cannot evict you or charge late penalties over that unpaid fee. Talk to a tenant counselor or lawyer before acting.',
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
    'You are looking at or renting a home in San Francisco. Ask a tenant counselor whether San Francisco’s Rent Ordinance (Chapter 37) covers the unit.',
    'Online listing rules apply from January 1, 2027. Lease rules apply to leases dated January 1, 2027 or later.',
  ],
  exceptions: [
    'The online listing rules do not apply before January 1, 2027, and the lease rules do not cover leases dated before that day.',
    'Listing a fee does not allow a landlord to charge a fee or raise rent if San Francisco’s Rent Ordinance (Chapter 37) does not allow it for a rent-controlled tenant.',
    'For a fee required by a covered lease without substantially compliant disclosure, Section 37.9G(d) bars eviction for nonpayment of that fee and late charges due to that unpaid fee, but it does not cancel a fee you otherwise lawfully agreed to in your lease or stop your landlord from collecting amounts owed.',
    'Whether a landlord’s disclosure substantially follows the law depends on the details of your case. If you get an eviction notice or court papers, get legal help right away and do not miss any response deadlines.',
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
      title: 'Save and check online listings from January 1, 2027',
      description:
        'Save a copy of the listing with the date visible. Check that any application, screening or similar fees are clearly shown. If the listing shows the rent, check that the Total Estimated Monthly Cost is right next to it in the same size font, with a list showing what each included fee is for and how much it costs. That total covers base rent plus any other lawful ongoing fees you must pay to the landlord, or on the landlord’s behalf, as a condition of renting.',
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
        'Look on page one for the Total Estimated Monthly Cost, and check that it appears right next to the rent in the same size font wherever rent is listed. The lease must list each included fee separately, with its purpose and amount. If a fee changes from month to month, the lease must explain how it is calculated and state the unit’s average monthly cost over the past 12 months.',
      sourceIds: [
        'sf-fee-lease-date',
        'sf-fee-lease-placement',
        'sf-fee-lease-itemization',
        'sf-fee-variable-costs',
      ],
    },
    {
      title: 'Ask a lawyer before ending your lease over missing disclosures',
      description:
        'If an online listing does not substantially follow the total-cost disclosure rules, the tenant who rents the unit has the option to end the lease at any time during the lease term by giving the landlord written notice. The landlord cannot charge penalties or deduct from your security deposit solely because of that early termination. You also have this option under S.F. Admin. Code § 37.9G(c) if your lease requires a fee without substantially following the disclosure rules. Ask a lawyer to review your documents and notice before you act.',
      sourceIds: [
        'sf-fee-listing-noncompliance',
        'sf-fee-termination-notice',
        'sf-fee-termination-penalties',
        'sf-fee-lease-noncompliance',
        'sf-fee-lease-termination',
      ],
    },
    {
      title: 'Get legal advice about an undisclosed lease fee',
      description:
        'If a covered lease requires a fee without substantially following the disclosure rules, S.F. Admin. Code § 37.9G(d) stops your landlord from evicting you for not paying that fee. It also bars late fees, penalties, interest, liquidated damages or similar charges for that unpaid fee. However, it does not cancel a fee you otherwise lawfully agreed to, or stop your landlord from collecting amounts owed. Ask a lawyer how this applies to you, and do not ignore any notice or court papers.',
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
    'Every page of the dated lease, plus any fee lists or extra lease pages (addenda)',
    'Bills or demands for fees, payment records and messages about fee disclosures',
    'Any lease-ending notice, eviction notice or court papers, with the date and how they were delivered',
  ],
  escalationResources: [
    evictionNoticeHelp,
    rentBoardCounseling,
    ...escalationResources,
  ],
};

export const commonProblemIssues: TenantIssue[] = [
  evictionNotice,
  retaliation,
  discrimination,
  pests,
  moveInFees,
  sfRentalFeeDisclosures,
];
