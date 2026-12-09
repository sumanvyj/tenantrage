// AI-rechecked legal information; every source still requires human verification.
import type { TenantIssue } from '../types.ts';
import { pageSource, rechecked } from './sources.ts';

const entryWithoutNotice: TenantIssue = {
  id: 'entry-without-notice',
  relatedIssueIds: ['sf-landlord-harassment', 'lockout-or-threats'],
  category: 'privacy',
  jurisdiction: 'CA',
  title: 'My landlord comes in without notice',
  shortDescription:
    'Your landlord enters without reasonable notice or a permitted purpose.',
  summary:
    'Civil Code § 1954 permits entry only for specified purposes, such as emergencies, necessary or agreed repairs and services, certain showings, abandonment or surrender, a court order, and specified statutory inspections. Usually the landlord must give reasonable written notice stating the date, approximate time and purpose, and enter during normal business hours. Twenty-four hours is presumed reasonable absent contrary evidence; it is not an absolute minimum in every case. Entry cannot be abused or used to harass you.',
  keywords: [
    'privacy',
    'entry',
    'enter',
    'entered',
    'came in',
    'walked in',
    'without notice',
    'without permission',
    '24 hours',
    'inspection',
    'showing',
  ],
  workflow: 'information',
  eligibility: [
    'You rent your home in California.',
    'Your landlord or their agent came in without proper notice.',
  ],
  exceptions: [
    'No notice is required for an emergency, after abandonment or surrender, or when you are present and consent at the time of entry.',
    'For purchaser showings, oral notice is allowed if the required written sale notice was given within 120 days; 24 hours is presumed reasonable, and written evidence must be left inside after entry.',
    'You may orally agree to entry for agreed repairs or services, including the date and approximate time within one week of the agreement.',
    'Mailing at least six days before entry is presumed reasonable absent contrary evidence; it is not an absolute rule for all mailed notices.',
    'Entry outside normal business hours requires consent at the time of entry, except for emergency or abandonment or surrender.',
  ],
  sources: [
    rechecked(
      pageSource(
        'sf-entry-notice',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(1)',
        'Twenty-four hours shall be presumed to be reasonable notice in absence of evidence to the contrary.',
      ),
      '2026-12-08',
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
    rechecked(
      pageSource(
        'civ-entry-purpose',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(a)',
        'A landlord may enter the dwelling unit only in the following cases:',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-repairs',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(a)(2)',
        'To make necessary or agreed repairs, decorations, alterations or improvements, supply necessary or agreed services',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-showings',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(a)(2)',
        'or exhibit the dwelling unit to prospective or actual purchasers, mortgagees, tenants, workers, or contractors or to make an inspection pursuant to subdivision (f) of Section 1950.5.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-other-purposes',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(a)(3)–(5)',
        '(3) When the tenant has abandoned or surrendered the premises.\n\n(4) Pursuant to court order.\n\n(5) For the purposes set forth in Chapter 2.5 (commencing with Section 1954.201).',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-balconies',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(a)(6)',
        'To comply with the provisions of Article 2.2 (commencing with Section 17973) of Chapter 5 of Part 1.5 of Division 13 of the Health and Safety Code.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-written',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(1)',
        'the landlord shall give the tenant reasonable notice in writing of his or her intent to enter and enter only during normal business hours. The notice shall include the date, approximate time, and purpose of the entry.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-mail',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(1)',
        'Mailing of the notice at least six days prior to an intended entry is presumed reasonable notice in the absence of evidence to the contrary.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-no-notice',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(e)',
        '(1) To respond to an emergency.\n\n(2) If the tenant is present and consents to the entry at the time of entry.\n\n(3) After the tenant has abandoned or surrendered the unit.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-sale',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(2)',
        'has notified the tenant in writing within 120 days of the oral notice that the property is for sale',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-sale-oral',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(2)',
        'the notice may be given orally, in person or by telephone',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-sale-proof',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(2)',
        'At the time of entry, the landlord or agent shall leave written evidence of the entry inside the unit.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-agreed',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(3)',
        'The tenant and the landlord may agree orally to an entry to make agreed repairs or supply agreed services. The agreement shall include the date and approximate time of the entry, which shall be within one week of the agreement.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-hours',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(b)',
        'unless the tenant consents to an entry during other than normal business hours at the time of entry.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-entry-harass',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(c)',
        'The landlord may not abuse the right of access or use it to harass the tenant.',
      ),
      '2026-12-08',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Write down each entry',
      description:
        'Note the date, time, who came in, the reason they gave and any notice you received.',
      sourceIds: ['civ-entry-purpose'],
    },
    {
      title: 'Ask for reasonable written notice',
      description:
        'Ask for notice stating the date, approximate time and permitted purpose of entry. Twenty-four hours is presumed reasonable absent contrary evidence; exceptions apply. Keep a copy of your request.',
      sourceIds: [
        'sf-entry-notice',
        'civ-entry-written',
        'civ-entry-no-notice',
        'civ-entry-agreed',
      ],
    },
    {
      title: 'If it keeps happening, talk to a tenant counselor',
      description:
        'Get advice before you refuse entry. Unreasonably refusing a proper request could put your housing at risk.',
      sourceIds: ['sf-entry-refusal'],
    },
  ],
  evidenceChecklist: [
    'A log of each entry, with dates and times',
    'Any entry notices you received',
    'Messages with your landlord about entry',
    'Photos or video of the entry, if you have them',
  ],
  escalationResources: [
    {
      title: 'San Francisco Rent Board counselors',
      description:
        'Free counseling on Rent Ordinance topics at 415-252-4600, weekdays 9 am to 12 pm and 1 pm to 4 pm. They cannot give legal advice.',
      url: 'https://www.sf.gov/speak-rent-board-counselor',
    },
    {
      title: 'Housing Rights Committee of San Francisco',
      description:
        'Tenant counseling at 415-703-8644. Check the page for current hours. They do not give legal advice.',
      url: 'https://www.hrcsf.org/tenant-counseling-services',
    },
  ],
};

export const lockoutOrThreats: TenantIssue = {
  id: 'lockout-or-threats',
  relatedIssueIds: ['eviction-notice', 'sf-landlord-harassment'],
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'My landlord locked me out, cut my utilities or is threatening me',
  shortDescription:
    'Your landlord changed the locks, shut off utilities, removed your things or is threatening you.',
  summary:
    'Get local legal help today. Civil Code § 789.3 prohibits willful utility interruptions and lockouts intended to terminate a residential tenancy, and also addresses removing doors, windows or belongings. San Francisco law also prohibits bad-faith threats of physical harm. A landlord must use the legal eviction process. A court may award damages for a violation; ask a lawyer about urgent relief and returning to your home.',
  keywords: [
    'locked out',
    'lockout',
    'changed the locks',
    'utilities',
    'shut off',
    'water',
    'electricity',
    'power',
    'threat',
    'threatening',
    'harassment',
    'intimidation',
    'illegal eviction',
    'belongings',
  ],
  workflow: 'urgent',
  eligibility: [
    'You rent your home in San Francisco.',
    'Your landlord locked you out, shut off utilities, removed your things or is threatening you.',
  ],
  exceptions: [
    'A sheriff can remove a tenant after a court judgment. If you have court papers or a sheriff notice, get legal help right away.',
    'Ask a counselor or lawyer whether the San Francisco harassment rules cover your home.',
    'Section 789.3 has specific intent requirements, a personal-property procedure exception, and exclusions for occupancies defined in § 1940(b); ask a lawyer how they apply.',
  ],
  sources: [
    rechecked(
      pageSource(
        'oag-lockouts',
        'CA',
        'https://oag.ca.gov/tenants',
        'California Attorney General: Landlord-Tenant Issues',
        'Cal. Civ. Code § 789.3',
        'A tenant who has been locked out should consult a lawyer about their rights, including returning to their unit and getting damages from the landlord.',
      ),
      '2026-12-08',
    ),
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
        'civ-lockout-utilities',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(a)',
        'willfully cause, directly or indirectly, the interruption or termination of any utility service furnished the tenant',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-lockout-intent',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(a)',
        'A landlord shall not with intent to terminate the occupancy',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-lockout-access',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(b)(1)',
        'Prevent the tenant from gaining reasonable access to the property by changing the locks or using a bootlock or by any other similar method or device;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-lockout-doors',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(b)(2)',
        'Remove outside doors or windows;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-lockout-property',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(b)(3)',
        'Remove from the premises the tenant’s personal property, the furnishings, or any other items without the prior written consent of the tenant',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-lockout-property-procedure',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(b)(3)',
        'except when done pursuant to the procedure set forth in Chapter 5 (commencing with Section 1980) of Title 5 of Part 4 of Division 3.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-lockout-exceptions',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(b)',
        'Nothing in this subdivision shall be construed to prevent the lawful eviction of a tenant by appropriate legal authorities, nor shall anything in this subdivision apply to occupancies defined by subdivision (b) of Section 1940.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-lockout-damages',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(c)',
        'Any landlord who violates this section shall be liable to the tenant in a civil action for all of the following:\n\n(1) Actual damages of the tenant.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'civ-lockout-injunction',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.',
        'Cal. Civ. Code § 789.3',
        'Cal. Civ. Code § 789.3(d)',
        'the tenant may seek appropriate injunctive relief to prevent continuing or further violation of the provisions of this section during the pendency of the action.',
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
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get qualified help today',
      description:
        'If you are in danger, call 911 first. Then call the Eviction Defense Collaborative at 415-659-9184. Tell them you are locked out, without utilities or being threatened.',
      sourceIds: [
        'oag-lockouts',
        'sf-evictions',
        'civ-lockout-intent',
        'civ-lockout-utilities',
        'civ-lockout-access',
        'civ-lockout-injunction',
      ],
    },
    {
      title: 'Save proof if it is safe',
      description:
        'Take photos of the locks, shutoffs or damage. Keep every message and write down what happened and when.',
      sourceIds: ['sf-harassment'],
    },
    {
      title: 'Report it to the Rent Board',
      description:
        'You can file a Report of Alleged Wrongful Eviction. This does not replace getting legal help today. A Rent Board report does not delay or prevent a court eviction.',
      sourceIds: ['sf-report', 'sf-report-no-delay'],
    },
  ],
  evidenceChecklist: [
    'Lease, mail or bills showing you live there',
    'Photos or video of changed locks, shutoffs or damage',
    'Texts, emails, voicemails or notices from your landlord',
    'Dates, times and names of witnesses',
    'Any court papers or sheriff notices',
  ],
  escalationResources: [
    {
      title: 'Eviction Defense Collaborative',
      description:
        'Free legal help for San Francisco tenants facing eviction. Call 415-659-9184 or check the page for drop-in hours at 976 Mission Street.',
      url: 'https://evictiondefense.org/legal-assistance-services/',
    },
    {
      title: 'Housing Rights Committee of San Francisco',
      description:
        'Tenant counseling at 415-703-8644. Check the page for current hours. They do not give legal advice.',
      url: 'https://www.hrcsf.org/tenant-counseling-services',
    },
    {
      title: 'San Francisco Rent Board counselors',
      description:
        'Free counseling on Rent Ordinance topics at 415-252-4600, weekdays 9 am to 12 pm and 1 pm to 4 pm. They cannot give legal advice.',
      url: 'https://www.sf.gov/speak-rent-board-counselor',
    },
  ],
};

export const entryLockoutIssues: TenantIssue[] = [
  entryWithoutNotice,
  lockoutOrThreats,
];
