// AI-rechecked legal information; every source still requires human verification.
import type { Condition, TenantIssue } from '../types.ts';
import {
  agTenantsResource,
  AG_TENANTS_URL,
  courtsEvictionHelp,
  lawHelpCA,
  pageSource,
  rechecked,
} from './sources.ts';

const agRechecked = (id: string, quote: string) =>
  rechecked(
    pageSource(
      id,
      'CA',
      AG_TENANTS_URL,
      'California Attorney General: Landlord-Tenant Issues',
      'California Attorney General tenant guidance',
      quote,
    ),
    '2026-12-10',
  );

/** Not one of the entries that need no notice. */
const needsNotice: Condition[] = [
  { questionId: 'inCalifornia', operator: 'eq', value: true },
  { questionId: 'emergency', operator: 'eq', value: false },
  { questionId: 'consented', operator: 'eq', value: false },
];
const gotNotice = (value: string): Condition => ({
  questionId: 'noticeGiven',
  operator: 'eq',
  value,
});
const outsideHours: Condition = {
  questionId: 'outsideHours',
  operator: 'eq',
  value: true,
};

const entryWithoutNotice: TenantIssue = {
  id: 'entry-without-notice',
  relatedIssueIds: ['sf-landlord-harassment', 'lockout-or-threats'],
  category: 'privacy',
  jurisdiction: 'CA',
  title: 'My landlord comes in without notice',
  shortDescription:
    'Your landlord may only enter your home for specific legal reasons and usually must give you reasonable written notice first.',
  summary:
    'Write down every entry and ask your landlord for proper written notice—but talk to a tenant counselor before refusing entry. Under Civil Code § 1954, your landlord may enter your home only for specific reasons: emergencies, necessary or agreed repairs or services, certain showings, after you abandon or give up the unit, a court order, or specific inspections allowed by law. In most cases, your landlord must give you reasonable written notice with the date, approximate time, and reason, and may enter only during normal business hours. Twenty-four hours’ notice is presumed reasonable unless evidence shows otherwise, though it is not a strict minimum in every case. Your landlord may not abuse the right to enter or use it to harass you.',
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
  workflow: 'guided',
  eligibility: [
    'You rent your home in California.',
    'Your landlord, or someone acting for them, came into your home without proper notice.',
  ],
  exceptions: [
    'No notice is required in an emergency, after you abandon or move out and turn over (surrender) the unit, or when you are home and agree to let them in at the time.',
    'If the landlord is showing the home to buyers, spoken notice (in person or by phone) is allowed if the landlord gave you written notice within 120 days before the spoken notice that the property is for sale and that the landlord or agent may contact you orally to arrange showings. Twenty-four hours is presumed reasonable, and the landlord or agent must leave written proof of the visit inside your unit at the time of entry.',
    'You and your landlord can agree out loud (orally) to an entry for agreed repairs or services, as long as you agree on the date and approximate time and the visit is within one week of your agreement.',
    'If the landlord mails the notice, mailing it at least 6 days before the visit is presumed reasonable unless evidence shows otherwise; it is not an absolute rule for every mailed notice.',
    'To enter outside normal business hours, your landlord needs your consent at the time of entry, except in an emergency or after you abandon or surrender the unit.',
  ],
  sources: [
    rechecked(
      pageSource(
        'civ-entry-refusal',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.',
        'Cal. Civ. Code § 1946.2',
        'Cal. Civ. Code § 1946.2(b)(1)(H)',
        'The tenant’s refusal to allow the owner to enter the residential real property as authorized by Sections 1101.5 and 1954 of this code',
      ),
      '2026-12-10',
    ),
    rechecked(
      pageSource(
        'civ-entry-local-law',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.',
        'Cal. Civ. Code § 1946.2',
        'Cal. Civ. Code § 1946.2(i)(1)(A)',
        'Residential real property subject to a local ordinance requiring just cause for termination of a residential tenancy adopted on or before September 1, 2019, in which case the local ordinance shall apply.',
      ),
      '2026-12-10',
    ),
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
    rechecked(
      pageSource(
        'civ-entry-delivery',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(1)',
        'The notice may be personally delivered to the tenant, left with someone of a suitable age and discretion at the premises, or, left on, near, or under the usual entry door of the premises',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'civ-entry-agreed-no-notice',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(d)(3)',
        'In this case, the landlord is not required to provide the tenant a written notice.',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'pen-recording',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=632.',
        'Cal. Penal Code § 632',
        'Cal. Penal Code § 632(a)',
        'without the consent of all parties to a confidential communication, uses an electronic amplifying or recording device to eavesdrop upon or record the confidential communication',
      ),
      '2026-12-11',
    ),
    rechecked(
      pageSource(
        'civ-entry-business-hours',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.',
        'Cal. Civ. Code § 1954',
        'Cal. Civ. Code § 1954(b)',
        'entry may not be made during other than normal business hours',
      ),
      '2026-12-11',
    ),
  ],
  questions: [
    { id: 'tenantName', label: 'Your full name', type: 'text', required: true },
    {
      id: 'landlordName',
      label: 'Landlord or property manager name',
      type: 'text',
    },
    {
      id: 'unitAddress',
      label: 'Address of your home',
      type: 'text',
      required: true,
    },
    {
      id: 'inCalifornia',
      label: 'Is the rental home in California?',
      type: 'boolean',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'emergency',
      label:
        'Think of the most recent entry you want to write about. Was it to deal with an emergency, such as a fire, flood or gas leak?',
      type: 'boolean',
      required: true,
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'consented',
      label:
        'For that entry, were you home, and did you agree to let them in at that moment?',
      type: 'boolean',
      required: true,
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'noticeGiven',
      label: 'For that entry, what notice did you get beforehand?',
      helpText:
        'A proper notice gives the date, the approximate time and the reason.',
      type: 'select',
      options: [
        { label: 'None that I know of', value: 'none' },
        {
          label: 'Only a text, email, call or conversation',
          value: 'informal',
        },
        {
          label:
            'A call or visit to arrange a showing to buyers, after a written notice that the home is for sale',
          value: 'sale-call',
        },
        {
          label:
            'A written notice that came late, or left out the date, time or reason',
          value: 'written-short',
        },
        {
          label:
            'A written notice with the date, time and reason, given at least 24 hours before or mailed at least 6 days before',
          value: 'written-ok',
        },
        {
          label:
            'We agreed on the date and time, for a repair or service, no more than a week ahead',
          value: 'agreed',
        },
      ],
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'outsideHours',
      label:
        'Was that entry outside normal business hours, without your agreement at the time?',
      type: 'boolean',
      allowUnsure: true,
    },
    {
      id: 'entryDetails',
      label:
        'Describe that entry and any earlier ones: the date, about what time, who came in, and what notice you got.',
      helpText:
        'Separate them with semicolons; you can tidy the list in the letter.',
      type: 'text',
      required: true,
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'inCalifornia', operator: 'eq', value: false },
      ],
      outcome: 'exception',
      explanation: 'This guide only covers homes rented in California.',
    },
    {
      conditions: [{ questionId: 'emergency', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'No notice is required to respond to an emergency. If “emergencies” keep happening that don’t look like one, keep a log and talk to a tenant counselor.',
    },
    {
      conditions: [{ questionId: 'consented', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'No notice is required when you are home and agree to the entry at that time.',
    },
    {
      conditions: [gotNotice('written-ok')],
      outcome: 'uncertain',
      explanation:
        'Written notice 24 hours ahead (or mailed 6 days ahead) is presumed reasonable. The entry must still be for a reason the law allows and during normal business hours, unless you agree otherwise at the time.',
    },
    {
      conditions: [gotNotice('agreed')],
      outcome: 'uncertain',
      explanation:
        'You and your landlord can agree out loud to an entry for agreed repairs or services, if you agree on the date and approximate time and it is within one week. No written notice is required then.',
    },
    {
      conditions: [gotNotice('sale-call')],
      outcome: 'uncertain',
      explanation:
        'To show the home to buyers, notice by phone or in person is allowed if your landlord told you in writing, in the 120 days before it, that the home is for sale and that you may be contacted this way. Twenty-four hours is presumed reasonable. They must leave written proof of the entry inside your home.',
    },
    {
      conditions: [...needsNotice, gotNotice('none')],
      outcome: 'possible',
      explanation:
        'Outside the exceptions, your landlord must give you reasonable written notice before entering, with the date, approximate time and purpose.',
    },
    {
      conditions: [...needsNotice, gotNotice('informal')],
      outcome: 'possible',
      explanation:
        'Outside the exceptions, the law asks for notice in writing. It lists handing it to you, leaving it with a suitable person at your home, leaving it at your door, or mailing it. It does not mention text or email.',
    },
    {
      conditions: [...needsNotice, gotNotice('written-short')],
      outcome: 'possible',
      explanation:
        'A notice should give the date, approximate time and purpose. Twenty-four hours is presumed to be reasonable notice. Shorter notice is not automatically improper, but you can ask for 24 hours.',
    },
    {
      conditions: [...needsNotice, outsideHours],
      outcome: 'possible',
      explanation:
        'Unless it is an emergency or you have moved out, entry outside normal business hours needs your agreement at the time.',
    },
  ],
  // Shown in full on the guide too, so each says when it applies.
  actionSteps: [
    {
      title: 'Keep a log of each entry',
      description:
        'Write down the date, time, who came in, the reason they gave, and what notice (if any) you got.',
      sourceIds: ['civ-entry-purpose'],
      when: [{ questionId: 'inCalifornia', operator: 'eq', value: true }],
    },
    {
      title: 'If you did not get proper notice: ask for it in writing',
      description:
        'Ask your landlord for reasonable written notice with the date, approximate time, and legal reason before entering. Twenty-four hours is presumed reasonable unless evidence shows otherwise, though exceptions apply. You can use the letter in your plan. Save a copy.',
      sourceIds: [
        'sf-entry-notice',
        'civ-entry-written',
        'civ-entry-delivery',
        'civ-entry-no-notice',
        'civ-entry-agreed',
        'civ-entry-agreed-no-notice',
      ],
      when: [
        ...needsNotice,
        ...['written-ok', 'agreed', 'sale-call'].map((value): Condition => ({
          questionId: 'noticeGiven',
          operator: 'neq',
          value,
        })),
      ],
    },
    {
      title: 'If entries come outside business hours: ask for that to stop',
      description:
        'Ask your landlord in writing to keep entries to normal business hours unless you agree otherwise at the time. The letter in your plan asks for this. Emergencies are an exception.',
      sourceIds: ['civ-entry-business-hours', 'civ-entry-hours'],
      when: [...needsNotice, outsideHours],
    },
    {
      title: 'Talk to a tenant counselor before refusing entry',
      description:
        'Get advice before you refuse entry. Refusing an entry the law allows could be a reason for eviction, even if your refusal seems reasonable to you.',
      sourceIds: ['civ-entry-refusal'],
      when: [{ questionId: 'inCalifornia', operator: 'eq', value: true }],
    },
    {
      title: 'If entries feel like harassment: get help',
      description:
        'Your landlord may not abuse the right to enter or use it to harass you. Keep your log and talk to a tenant counselor. If you are being threatened or locked out, get help today: see the guide “My landlord locked me out, cut my utilities, or is threatening me.”',
      sourceIds: ['civ-entry-harass'],
      when: [{ questionId: 'inCalifornia', operator: 'eq', value: true }],
    },
  ],
  evidenceChecklist: [
    'A log of every entry, with dates and times',
    'Any entry notices your landlord gave you',
    'Texts, emails, or letters with your landlord about entering your unit',
    'Photos or video of the entry, if you have them. Don’t secretly record conversations: California law generally requires everyone’s consent to record a private one.',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Notice before entering {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I am your tenant at {{unitAddress}}. I am writing about entry into my home:',
    '',
    '{{entryDetails}}',
    '',
    'My understanding is that California Civil Code section 1954 generally calls for reasonable written notice before a landlord enters, giving the date, approximate time and purpose, with exceptions the section lists, and says that 24 hours’ notice, or mailing the notice six days ahead, is presumed reasonable.',
    '',
    'From now on, please give me written notice whenever section 1954 requires it, before you or anyone working for you enters, and keep entries to normal business hours unless I agree otherwise at the time. I will continue to allow entry that follows section 1954, and I am glad to arrange times for repairs or showings.',
    '',
    'I would appreciate a written reply.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [lawHelpCA, agTenantsResource],
};

export const lockoutOrThreats: TenantIssue = {
  id: 'lockout-or-threats',
  relatedIssueIds: ['eviction-notice', 'sf-landlord-harassment'],
  category: 'harassment',
  jurisdiction: 'CA',
  title: 'My landlord locked me out, cut my utilities, or is threatening me',
  shortDescription:
    'Your landlord changed the locks, shut off your utilities, took your belongings, or is threatening you. Get legal help today.',
  summary:
    'Get local legal help today—and call 911 first if you are in danger. Your landlord cannot force you out on their own; they must use the legal eviction process in court. Under Civil Code § 789.3, a landlord may not willfully shut off your utilities, lock you out, or remove outside doors or windows in order to make you move out. The law also addresses taking your belongings without your prior written consent for that purpose, subject to the personal-property procedure exception below. Under Civil Code § 1940.2, a landlord also may not try to make you move out with a pattern of force, threats or menacing behavior that interferes with your right to live peacefully in your home and would make a reasonable person fear harm. They also may not threaten, for that purpose, to reveal the immigration or citizenship status of you, another occupant or someone associated with you. A court may order your landlord to pay you money if they break these laws. Ask a lawyer right away about getting back into your home and asking a court for urgent protection.',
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
  workflow: 'information',
  urgent: true,
  eligibility: [
    'You rent your home in California.',
    'Your landlord locked you out, shut off your utilities, removed your belongings, or is threatening you.',
  ],
  exceptions: [
    'A sheriff can remove a tenant after a court judgment. If you received court papers or a sheriff’s notice, get legal help right away.',
    'Civil Code § 789.3 has specific rules about the landlord’s intent to end your tenancy, an exception for legal personal-property procedures, and exclusions for certain occupancies defined in Civil Code § 1940(b). Ask a lawyer how they apply to you.',
  ],
  sources: [
    agRechecked(
      'oag-lawful-eviction',
      'The only lawful way to evict a tenant is to file a case in court and go through the legal process.',
    ),
    agRechecked(
      'oag-legal-aid',
      'To find a legal aid office near where you live, please visit www.LawHelpCA.org.',
    ),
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
        'civ-threats-purpose',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1940.2.',
        'Cal. Civ. Code § 1940.2',
        'Cal. Civ. Code § 1940.2(a)',
        'It is unlawful for a landlord to do any of the following for the purpose of influencing a tenant to vacate a dwelling:',
      ),
      '2026-12-10',
    ),
    rechecked(
      pageSource(
        'civ-threats-force',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1940.2.',
        'Cal. Civ. Code § 1940.2',
        'Cal. Civ. Code § 1940.2(a)(3)',
        'Use, or threaten to use, force, willful threats, or menacing conduct constituting a course of conduct that interferes with the tenant’s quiet enjoyment of the premises in violation of Section 1927 that would create an apprehension of harm in a reasonable person.',
      ),
      '2026-12-10',
    ),
    rechecked(
      pageSource(
        'civ-threats-immigration',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1940.2.',
        'Cal. Civ. Code § 1940.2',
        'Cal. Civ. Code § 1940.2(a)(5)',
        'Threaten to disclose information regarding or relating to the immigration or citizenship status of a tenant, occupant, or other person known to the landlord to be associated with a tenant or occupant.',
      ),
      '2026-12-10',
    ),
    rechecked(
      pageSource(
        'civ-threats-penalty',
        'CA',
        'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1940.2.',
        'Cal. Civ. Code § 1940.2',
        'Cal. Civ. Code § 1940.2(b)',
        'is entitled to a civil penalty in an amount not to exceed two thousand dollars ($2,000) for each violation.',
      ),
      '2026-12-10',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Get legal help today',
      description:
        'If you are in immediate danger, call 911 first. Then call a legal aid office or a lawyer right away. To find free or low-cost legal aid near you, go to www.LawHelpCA.org. Tell them you are locked out, without utilities, or being threatened.',
      sourceIds: [
        'oag-lockouts',
        'oag-legal-aid',
        'oag-lawful-eviction',
        'civ-lockout-intent',
        'civ-lockout-utilities',
        'civ-lockout-access',
        'civ-lockout-injunction',
        'civ-threats-purpose',
        'civ-threats-force',
        'civ-threats-immigration',
        'civ-threats-penalty',
      ],
    },
    {
      title: 'Save proof, only if it is safe',
      description:
        'If you can do so safely, take photos or video of changed locks, utility shutoffs, or damage. Save every text, email, or voicemail, and write down what happened and when.',
      sourceIds: [],
    },
  ],
  evidenceChecklist: [
    'Your lease, mail, or utility bills showing you live there',
    'Photos or video of changed locks, utility shutoffs, or damage',
    'Texts, emails, voicemails, or notices from your landlord',
    'Dates, times, and names of any witnesses',
    'Any court papers or sheriff’s notices you received',
  ],
  escalationResources: [lawHelpCA, agTenantsResource, courtsEvictionHelp],
};

export const entryLockoutIssues: TenantIssue[] = [
  entryWithoutNotice,
  lockoutOrThreats,
];
