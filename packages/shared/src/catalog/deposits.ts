// Workflows 1 (Civ. Code §1950.5 deposit return) and 3 (SF Admin. Code
// Chapter 49 deposit interest).
//
// Every source stays 'ai-only' until a human opens the URL and matches the
// quote. Statute quotes were copied from leginfo / amlegal in a browser on the
// checkedOn date; agency quotes come from CA AG, CA Courts and SF Rent Board.

import type { Condition, LegalSource, TenantIssue } from '../types.ts';
import {
  agTenantsResource,
  lawHelpCA,
  pageSource,
  rechecked,
} from './sources.ts';

const CHECKED_ON = '2026-12-08';

const CIV_1950_5_URL =
  'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.';

const civ1950_5 = (
  id: string,
  subdivision: string,
  quote: string,
): LegalSource => ({
  id,
  title: 'California Civil Code § 1950.5 (security deposits)',
  citation: `Cal. Civ. Code § 1950.5${subdivision}`,
  url: CIV_1950_5_URL,
  jurisdiction: 'CA',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const civDeadline = civ1950_5(
  'civ-1950.5-h1',
  '(h)(1)',
  'No later than 21 calendar days after the tenant has vacated the premises',
);

const civWearAndTear = civ1950_5(
  'civ-1950.5-e2',
  '(e)(2)(A)',
  'The landlord shall not assert a claim against the tenant or the security for damages to the premises or any defective conditions that preexisted the tenancy, for ordinary wear and tear or the effects thereof',
);

const civReceipts = civ1950_5(
  'civ-1950.5-h5',
  '(h)(5)',
  'the landlord shall comply with paragraphs (2) and (3) when a tenant makes a request for documentation within 14 calendar days after receiving the itemized statement',
);

const civPhotos = civ1950_5(
  'civ-1950.5-h2d',
  '(h)(2)(D)',
  'If a deduction is made for repairs or cleanings allowed by this section, the landlord shall provide photographs taken pursuant to subdivision (g)',
);

const civMailingAddress = civ1950_5(
  'civ-1950.5-h6',
  '(h)(6)',
  'Any mailings to the tenant pursuant to this subdivision shall be sent to the address provided by the tenant.',
);

const civBadFaith = civ1950_5(
  'civ-1950.5-m',
  '(m)',
  'may subject the landlord or the landlord’s successors in interest to statutory damages of up to twice the amount of the security, in addition to actual damages',
);

const civProof = civ1950_5(
  'civ-1950.5-p',
  '(p)',
  'Proof of the existence of and the amount of a security deposit may be established by any credible evidence',
);

const civSmallClaims = civ1950_5(
  'civ-1950.5-o',
  '(o)',
  'An action under this section may be maintained in small claims court',
);

const civAllowed = civ1950_5(
  'civ-1950.5-e1',
  '(e)(1)',
  'the landlord may claim of the security only those amounts as are reasonably necessary for the purposes specified in subdivision (b).',
);
const civRent = civ1950_5(
  'civ-1950.5-b1',
  '(b)(1)',
  'The compensation of a landlord for a tenant’s default in the payment of rent.',
);
const civCleaning = civ1950_5(
  'civ-1950.5-b3',
  '(b)(3)',
  'The cleaning of the premises upon termination of the tenancy necessary to return the unit to the same level of cleanliness it was in at the inception of the tenancy.',
);
const civMailReturn = civ1950_5(
  'civ-1950.5-h1-mail',
  '(h)(1)(A)(i)',
  'the landlord shall return the remainder of the security by personal delivery or by a check made payable to the tenant and mailed by first-class mail, postage prepaid.',
);
const civElectronic = civ1950_5(
  'civ-1950.5-h1-electronic',
  '(h)(1)(A)(ii)(I)',
  'the landlord shall return the remainder of the security electronically to a bank account or other financial institution designated by the tenant in writing',
);
const civStatement = civ1950_5(
  'civ-1950.5-h1-statement',
  '(h)(1)',
  'a copy of an itemized statement indicating the basis for, and the amount of, any security received and the disposition of the security, and shall return any remaining portion of the security',
);
const civReceiptException = civ1950_5(
  'civ-1950.5-h4',
  '(h)(4)(A)',
  'The deductions for repairs and cleaning together do not exceed one hundred twenty-five dollars ($125).',
);
const civEstimate = civ1950_5(
  'civ-1950.5-h3',
  '(h)(3)',
  'the landlord may deduct the amount of a good faith estimate of the charges that will be incurred and provide that estimate with the itemized statement.',
);
const civRequestResponse = civ1950_5(
  'civ-1950.5-h5-response',
  '(h)(5)',
  'The landlord shall comply within 14 calendar days after receiving the request from the tenant.',
);
const civMoveInPhotos = civ1950_5(
  'civ-1950.5-g1',
  '(g)(1)',
  'For tenancies that begin on or after July 1, 2025, the landlord shall take photographs of the unit immediately before, or at the inception of, the tenancy.',
);
const civMoveOutPhotos = civ1950_5(
  'civ-1950.5-g2',
  '(g)(2)',
  'Beginning April 1, 2025, the landlord shall take photographs of the unit within a reasonable time after the possession of the unit is returned to the landlord',
);
const civAfterPhotos = civ1950_5(
  'civ-1950.5-g2-after',
  '(g)(2)',
  'and shall also take photographs of the unit within a reasonable time after such repairs or cleanings are completed.',
);

const civDamage = civ1950_5(
  'civ-1950.5-b2',
  '(b)(2)',
  'The repair of damages to the premises, exclusive of ordinary wear and tear, caused by the tenant or by a guest or licensee of the tenant.',
);
const civProperty = civ1950_5(
  'civ-1950.5-b4',
  '(b)(4)',
  'to restore, replace, or return personal property or appurtenances, exclusive of ordinary wear and tear, if the security deposit is authorized to be applied thereto by the rental agreement.',
);
const civWaiverDocs = civ1950_5(
  'civ-1950.5-h4-waiver',
  '(h)(4)(B)',
  'The tenant waived the rights specified in paragraphs (2) and (3).',
);
const civEstimateFollowup = civ1950_5(
  'civ-1950.5-h3-followup',
  '(h)(3)',
  'Within 14 calendar days of completing the repair or receiving the documentation, the landlord shall complete the requirements in paragraphs (1) and (2) in the manner specified.',
);
const civBeforePhotos = civ1950_5(
  'civ-1950.5-g2-before',
  '(g)(2)',
  'but prior to any repairs or cleanings for which the landlord will make a deduction from or claim against the security deposit pursuant to this section',
);
const civCure = civ1950_5(
  'civ-1950.5-f3',
  '(f)(3)',
  'The tenant shall have the opportunity during the period following the initial inspection until termination of the tenancy to remedy identified deficiencies',
);
const civInspectionException = civ1950_5(
  'civ-1950.5-f7',
  '(f)(7)',
  'The requirements of this subdivision do not apply when the tenancy is terminated pursuant to subdivision (2), (3), or (4) of Section 1161 of the Code of Civil Procedure.',
);
const civHidden = civ1950_5(
  'civ-1950.5-f6',
  '(f)(6)',
  'or that was not identified during the initial inspection due to the presence of a tenant’s possessions.',
);
const civFirstMonth = civ1950_5(
  'civ-1950.5-c1-first-month',
  '(c)(1)',
  'in addition to any rent for the first month paid on or before initial occupancy.',
);

const oagTenants: LegalSource = {
  id: 'oag-tenants-deposits',
  title: 'California Attorney General: Tenants’ Rights (Security Deposits)',
  citation: 'Cal. Civ. Code § 1950.5 (as summarized by the Attorney General)',
  url: 'https://oag.ca.gov/tenants',
  jurisdiction: 'CA',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'Within 21 days of the tenant moving out, the landlord must return the security deposit',
};

const oagWearAndTear: LegalSource = {
  id: 'oag-tenants-wear-and-tear',
  title: 'California Attorney General: Tenants’ Rights (Security Deposits)',
  citation: 'Cal. Civ. Code § 1950.5 (as summarized by the Attorney General)',
  url: 'https://oag.ca.gov/tenants',
  jurisdiction: 'CA',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote: 'repair of damage caused by the tenant beyond normal wear and tear',
};

const courtsSmallClaims: LegalSource = {
  id: 'courts-small-claims',
  title: 'California Courts Self-Help: Small claims in California',
  citation: 'California Courts Self-Help Guide',
  url: 'https://selfhelp.courts.ca.gov/small-claims-california',
  jurisdiction: 'CA',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'Generally, you can only sue for up to $12,500 in small claims court (or up to $6,250 if you’re a business).',
};

const smallClaimsResource = {
  title: 'California Courts: Small claims',
  description:
    'How small claims court works in California, including filing fees and how to collect if you win.',
  url: 'https://selfhelp.courts.ca.gov/small-claims-california',
};

const depositNotReturned: TenantIssue = {
  id: 'deposit-not-returned',
  relatedIssueIds: [
    'deposit-unfair-deductions',
    'deposit-pre-move-out-inspection',
    'deposit-interest-unpaid',
  ],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My landlord kept my security deposit',
  shortDescription:
    'You moved out, and your landlord has not sent back your deposit or a list of charges.',
  summary:
    'You can ask for your security deposit in writing if more than 21 days have passed since you moved out. In California, your landlord has 21 calendar days after you move out to send you a list of any charges (an itemized statement) and return the rest of your deposit using an allowed method. Your landlord may mail a check by first-class mail with postage paid within those 21 days, so getting it after day 21 does not by itself prove it was late. Rules for electronic payments and multiple tenants can also affect how the refund is sent. Deductions are limited: your landlord can deduct unpaid rent, damage beyond normal wear and tear, and needed cleaning—never normal wear and tear itself. If repair and cleaning charges total more than $125, your landlord generally must include receipts or other documents and required photos with the statement. A valid waiver, or a good-faith estimate while repairs or documents are still pending, can affect what must be sent at first. If you still do not get your deposit after writing to your landlord, you can file a claim in small claims court. If a court finds your landlord kept your deposit in bad faith, it may award up to twice the deposit in addition to actual damages.',
  keywords: [
    'security deposit',
    'deposit',
    'refund',
    'move out',
    'moved out',
    'itemized statement',
    'deductions',
    'kept my deposit',
    '21 days',
    'small claims',
  ],
  workflow: 'guided',
  eligibility: [
    'You paid a security deposit for a home you rented in California.',
    'You have moved out.',
    'More than 21 calendar days have passed since you moved out, and you have not received your deposit or a list of charges (an itemized statement).',
  ],
  exceptions: [
    'If 21 calendar days or fewer have passed since you moved out, your landlord may still have time to send your deposit.',
    'Your landlord can deduct unpaid rent, damage beyond normal wear and tear, and cleaning needed to make the home as clean as when you moved in, as long as they list each charge.',
    'Your landlord does not have to send receipts or photos at first if repair and cleaning charges total $125 or less, or if you signed an allowed waiver. You can still ask for those documents within 14 calendar days after you get the statement. If your landlord sends an allowed good-faith estimate because repairs are not finished or bills are not ready yet, they must follow up with final documents within 14 calendar days after the work is done or they get the bills.',
  ],
  sources: [
    civDeadline,
    civStatement,
    civAllowed,
    civDamage,
    civProperty,
    civRent,
    civCleaning,
    civReceiptException,
    civEstimate,
    civWaiverDocs,
    civEstimateFollowup,
    civMailReturn,
    civElectronic,
    civRequestResponse,
    civMoveInPhotos,
    civMoveOutPhotos,
    civAfterPhotos,
    civBeforePhotos,
    civWearAndTear,
    civReceipts,
    civPhotos,
    civMailingAddress,
    civBadFaith,
    civProof,
    civSmallClaims,
    oagTenants,
    oagWearAndTear,
    courtsSmallClaims,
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
      label: 'Address of the unit you rented',
      type: 'text',
      required: true,
    },
    {
      id: 'inCalifornia',
      label: 'Is the rental home in California?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'moveOutDate',
      label: 'Date you moved out and returned the keys',
      helpText:
        'The law counts from the day you moved out, not the date your lease ended. If you moved out and returned the keys on different days, ask a tenant counselor which date counts.',
      type: 'date',
      required: true,
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'depositAmount',
      label: 'Security deposit amount',
      helpText: 'The total deposit you paid when you moved in, in dollars.',
      type: 'number',
    },
    {
      id: 'receivedSoFar',
      label: 'What have you received from your landlord since moving out?',
      type: 'select',
      options: [
        {
          label: 'Nothing — no refund and no list of charges',
          value: 'nothing',
        },
        {
          label: 'Part of my deposit, with no list of charges',
          value: 'partial-no-statement',
        },
        {
          label: 'A list of charges (with or without a refund)',
          value: 'itemized-statement',
        },
        { label: 'My full deposit', value: 'full-refund' },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'returnedAmount',
      label: 'Amount of your deposit returned so far, in dollars',
      type: 'number',
    },
    {
      id: 'forwardingAddress',
      label: 'Your current mailing address',
      helpText:
        'Where you want your landlord to send your deposit or list of charges.',
      type: 'text',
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
      conditions: [
        { questionId: 'receivedSoFar', operator: 'eq', value: 'full-refund' },
      ],
      outcome: 'exception',
      explanation:
        'You said you got your full deposit back, so there is nothing left to ask for.',
    },
    // The 21-day framing only fits while nothing final has arrived. Two
    // rules because conditions can't say "unanswered or neither of these".
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
        {
          questionId: 'receivedSoFar',
          operator: 'neq',
          value: 'itemized-statement',
        },
        { questionId: 'receivedSoFar', operator: 'neq', value: 'full-refund' },
      ],
      outcome: 'uncertain',
      explanation:
        'It has been 21 days or fewer since you moved out, so your landlord may still be within the legal deadline.',
      landlordDeadline: 'Deadline to return your deposit',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
        { questionId: 'receivedSoFar', operator: 'unanswered' },
      ],
      outcome: 'uncertain',
      explanation:
        'It has been 21 days or fewer since you moved out, so your landlord may still be within the legal deadline.',
      landlordDeadline: 'Deadline to return your deposit',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'inCalifornia', operator: 'eq', value: true },
        { questionId: 'receivedSoFar', operator: 'eq', value: 'nothing' },
      ],
      outcome: 'possible',
      explanation:
        'More than 21 days have passed since you moved out, and you have not received your deposit or a list of charges. Ask your landlord if and when they sent them—if they mailed them on time, getting them after day 21 does not by itself prove they missed the deadline.',
      landlordDeadline: 'Deadline to return your deposit',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'inCalifornia', operator: 'eq', value: true },
        {
          questionId: 'receivedSoFar',
          operator: 'eq',
          value: 'partial-no-statement',
        },
      ],
      outcome: 'possible',
      explanation:
        'More than 21 days have passed, and your landlord kept part of your deposit without sending you a list of charges (an itemized statement).',
      landlordDeadline: 'Deadline to return your deposit',
    },
    {
      conditions: [
        {
          questionId: 'receivedSoFar',
          operator: 'eq',
          value: 'itemized-statement',
        },
      ],
      outcome: 'uncertain',
      explanation:
        'You received a list of charges. Check each one carefully—your landlord cannot charge you for normal wear and tear. For a plan and a letter about those charges, use the guide “My landlord took money from my deposit for normal wear and tear.”',
    },
  ],
  actionSteps: [
    {
      title: 'Gather your records',
      description:
        'Collect your lease, proof that you paid the deposit, move-in and move-out photos, and any messages with your landlord about moving out. You can prove your deposit with a lease, receipt, canceled check, or other reliable proof.',
      sourceIds: ['civ-1950.5-p'],
      when: [{ questionId: 'inCalifornia', operator: 'eq', value: true }],
    },
    {
      title: 'Wait for the 21-day deadline',
      description:
        'If you moved out 21 days ago or less, your landlord may still be on time. They have 21 calendar days after you move out to send a list of charges and return any remaining deposit using an allowed method. If they mail a check by first-class mail on time, it does not have to arrive by day 21. If you paid rent or your deposit electronically, give your landlord a bank account in writing or agree in writing on another way to get your refund. Give them your current mailing address in writing; if you do not, mailings go to the home you just left.',
      sourceIds: [
        'civ-1950.5-h1',
        'civ-1950.5-h6',
        'civ-1950.5-h1-mail',
        'civ-1950.5-h1-electronic',
        'civ-1950.5-h1-statement',
      ],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
        { questionId: 'inCalifornia', operator: 'eq', value: true },
        {
          questionId: 'receivedSoFar',
          operator: 'neq',
          value: 'itemized-statement',
        },
        { questionId: 'receivedSoFar', operator: 'neq', value: 'full-refund' },
      ],
    },
    {
      title: 'Send a written request',
      description:
        'If you moved out more than 21 days ago and haven’t gotten a list of charges or a full refund, ask your landlord if and when they sent them, and save the envelope and postmark if they arrive. Send the letter in your plan to ask for your remaining deposit or an itemized statement. Keep a copy and write down the date you sent it. The 14-day reply time in the letter is a polite request, not a legal deadline.',
      sourceIds: [
        'civ-1950.5-h1',
        'civ-1950.5-h6',
        'civ-1950.5-h1-mail',
        'civ-1950.5-h1-electronic',
        'civ-1950.5-h1-statement',
      ],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'inCalifornia', operator: 'eq', value: true },
        { questionId: 'receivedSoFar', operator: 'neq', value: 'full-refund' },
        {
          questionId: 'receivedSoFar',
          operator: 'neq',
          value: 'itemized-statement',
        },
      ],
    },
    {
      title: 'Check each charge',
      description:
        'If you got a list of charges, compare every charge on it with your move-in and move-out photos. Your landlord cannot charge you for normal wear and tear or for damage that was already there before you moved in. The guide “My landlord took money from my deposit for normal wear and tear” has a letter you can send.',
      sourceIds: ['civ-1950.5-e2'],
      when: [
        { questionId: 'inCalifornia', operator: 'eq', value: true },
        {
          questionId: 'receivedSoFar',
          operator: 'eq',
          value: 'itemized-statement',
        },
      ],
    },
    {
      title: 'Ask for receipts and photos',
      description:
        'If you ask within 14 calendar days after you get the list of charges, your landlord must send copies of the required proof for repairs and cleaning. This includes applicable bills, invoices, receipts, or a statement of the landlord’s own work and hourly rate, plus required photos. Your landlord must send these within 14 calendar days after receiving your request. Allowed good-faith estimates have a separate follow-up timeline.',
      sourceIds: ['civ-1950.5-h5', 'civ-1950.5-h5-response', 'civ-1950.5-h2d'],
      when: [
        { questionId: 'inCalifornia', operator: 'eq', value: true },
        {
          questionId: 'receivedSoFar',
          operator: 'eq',
          value: 'itemized-statement',
        },
      ],
    },
    {
      title: 'Consider small claims court',
      description:
        'If you moved out more than 21 days ago and your landlord does not respond, you can file a claim in small claims court. Individuals can generally sue for up to $12,500 there. If the court finds your landlord kept your deposit in bad faith, it may award up to twice the deposit in addition to your actual damages.',
      sourceIds: ['civ-1950.5-o', 'courts-small-claims', 'civ-1950.5-m'],
      when: [
        { questionId: 'moveOutDate', operator: 'daysSinceGt', value: 21 },
        { questionId: 'inCalifornia', operator: 'eq', value: true },
        { questionId: 'receivedSoFar', operator: 'neq', value: 'full-refund' },
      ],
    },
  ],
  evidenceChecklist: [
    'Your lease or rental agreement',
    'Proof of the deposit you paid (a canceled check, receipt, bank record, or lease term)',
    'Your own photos or video of the home at move-in and move-out',
    'Proof of the day you moved out (key return, messages, or moving receipts)',
    'Proof you gave your landlord your new mailing address',
    'Any list of charges (itemized statement), receipts, partial refund, and envelopes or postmarks showing when they were mailed',
    'Photos from your landlord: for tenancies starting on or after July 1, 2025, move-in photos; starting April 1, 2025, photos taken before and after any repairs or cleaning charged to your deposit (Civil Code § 1950.5(g), (h)(2)(D))',
    'Copies of every letter or message you send your landlord, with the dates',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Security deposit for {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I moved out of {{unitAddress}} and returned the keys on {{moveOutDate}}. I paid a security deposit of {{depositAmount}}. The amount I have received back so far is {{returnedAmount}}.',
    '',
    'Under California Civil Code section 1950.5(h), please send me an update on my security deposit. Please include any deductions, any remaining balance, and the date and method of any refund or itemized statement you have already sent.',
    '',
    'Please send the itemized statement along with any required supporting documents and photographs. Please also contact me to confirm how you will send the refund. My current mailing address is:',
    '',
    '{{forwardingAddress}}',
    '',
    'I would appreciate a reply within 14 days of this letter. If I do not hear back, I may bring a claim in small claims court.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [smallClaimsResource],
};

// --- Chapter 49: interest on security deposits (SF) ---

const sfDepositsPage = 'https://www.sf.gov/reports--security-deposits/';

const ch49 = (id: string, section: string, quote: string): LegalSource => ({
  id,
  title:
    'S.F. Administrative Code Chapter 49 (Security Deposits for Residential Rental Property)',
  citation: `S.F. Admin. Code § ${section}`,
  url:
    section === '49.4'
      ? 'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18293'
      : 'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277',
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const ch49Statute = ch49(
  'sf-admin-49.2a',
  '49.2(a)',
  'shall pay simple interest on all security deposits held for at least one year for his/her tenants;',
);

const ch49Annual = ch49(
  'sf-admin-49.2b',
  '49.2(b)',
  "a credit against the tenant's rent. The landlord shall choose between these two methods of payment.",
);

const ch49Vacate = ch49(
  'sf-admin-49.2c',
  '49.2(c)',
  'shall be entitled to a direct pro-rata payment of any unpaid accrued interest no later than two weeks after the tenant has vacated the premises',
);

const ch49Waiver = ch49(
  'sf-admin-49.4',
  '49.4',
  'Any waiver by a tenant of rights under this Chapter shall be void as contrary to public policy.',
);

const ch49FeeDeduction = ch49(
  'sf-admin-49.2e',
  '49.2(e)',
  'the landlord may deduct said fee from the next interest payment owed to the tenant pursuant to this Chapter.',
);
const ch49SubsidyLaw = ch49(
  'sf-admin-49.2a-subsidy',
  '49.2(a)',
  'this requirement shall not apply where the rent is assisted or subsidized by any government unit, agency or authority.',
);
const ch49AnnualLaw = ch49(
  'sf-admin-49.2b-annual',
  '49.2(b)',
  'and annually thereafter on the same month and day, a tenant shall be given the unpaid accrued interest',
);
const ch49Retain = ch49(
  'sf-admin-49.2c-retain',
  '49.2(c)',
  'a landlord may retain any portion of the unpaid accrued interest, subject to the limitations and requirements set forth in Section 1950.5(e) of the California Civil Code, where the security deposit alone is insufficient',
);
const ch49Rate = ch49(
  'sf-admin-49.2f',
  '49.2(f)',
  'to be effective on March 1 of each year.',
);

const ch49Duty: LegalSource = {
  id: 'sf-rentboard-deposit-interest',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code ch. 49 (as summarized by the SF Rent Board)',
  url: sfDepositsPage,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'requires landlords to pay interest annually on deposits held over one year, regardless of what the deposit is called.',
};

const ch49Subsidized: LegalSource = {
  id: 'sf-rentboard-deposit-interest-subsidized',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code ch. 49 (as summarized by the SF Rent Board)',
  url: sfDepositsPage,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'where the rent for the unit is assisted or subsidized by a government agency',
};

const ch49MoveOut: LegalSource = {
  id: 'sf-rentboard-deposit-interest-move-out',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code ch. 49 (as summarized by the SF Rent Board)',
  url: sfDepositsPage,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'Security Deposit interest must be paid within two weeks of the date the tenant vacates.',
};

const ch49SmallClaims: LegalSource = {
  id: 'sf-rentboard-deposit-interest-disputes',
  title: 'SF Rent Board: Security Deposits',
  citation: 'S.F. Admin. Code ch. 49 (as summarized by the SF Rent Board)',
  url: sfDepositsPage,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote:
    'Generally, disputes concerning security deposits or security deposit interest issues are decided in Small Claims Court.',
};

const depositInterestUnpaid: TenantIssue = {
  id: 'deposit-interest-unpaid',
  featured: {
    rank: 1,
    hook: "San Francisco landlords owe you interest every year on a deposit they've held for a year or more.",
  },
  relatedIssueIds: ['deposit-not-returned', 'deposit-too-high'],
  category: 'deposits',
  jurisdiction: 'SF',
  title: 'My landlord never paid interest on my deposit',
  shortDescription:
    'San Francisco landlords must pay yearly interest on deposits held for at least a year.',
  summary:
    'You can ask your landlord in writing for an accounting and payment of any unpaid interest on your security deposit. In San Francisco, landlords must pay simple interest (interest on the deposit itself) on any security deposit they hold for at least one year. They must pay it every year on the annual due date—usually the anniversary of when they received your deposit, for deposits received after September 1, 1983—either as a direct payment or as a credit toward your rent. This covers almost every rental home in the city, including homes that are not rent-controlled. The exception is housing where a government agency assists or subsidizes your rent. The San Francisco Rent Board sets the interest rate each year, starting March 1. A landlord seeking the allowed Rent Board fee reimbursement may deduct that fee from your next interest payment. Once your deposit has been held for at least one year, any unpaid interest you earned is due within two weeks after you move out, though your landlord may keep part of it for allowed deductions if the deposit alone is not enough. Any lease term that gives up these rights is not valid (void). Disputes over deposit interest generally go to small claims court, not the Rent Board.',
  keywords: [
    'deposit interest',
    'security deposit interest',
    'interest',
    'chapter 49',
    'annual interest',
    'rent credit',
    'deposit',
  ],
  workflow: 'guided',
  eligibility: [
    'You rent a home in San Francisco.',
    'Your landlord has held your security deposit for at least one year.',
    'Your rent is not assisted or subsidized by a government agency.',
  ],
  exceptions: [
    'Homes where a government agency assists or subsidizes your rent (such as Section 8) are not covered.',
    'No interest is owed if your landlord has held your deposit for less than one year.',
    'If your landlord seeks the allowed annual Rent Board fee reimbursement, they may deduct it from your next interest payment. You can ask for a breakdown showing both the fee and the unpaid interest.',
  ],
  sources: [
    ch49Statute,
    ch49SubsidyLaw,
    ch49AnnualLaw,
    ch49Retain,
    ch49Rate,
    ch49Annual,
    ch49Vacate,
    ch49Waiver,
    ch49FeeDeduction,
    ch49Duty,
    ch49Subsidized,
    ch49MoveOut,
    ch49SmallClaims,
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
      label: 'Address of your San Francisco unit',
      type: 'text',
      required: true,
    },
    {
      id: 'depositDate',
      label: 'Date your landlord received your security deposit',
      helpText:
        'Usually the day you moved in or signed your lease. For deposits received after September 1, 1983, this usually sets the yearly due date. Earlier deposits use September 1.',
      type: 'date',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'depositAmount',
      label: 'Security deposit amount',
      type: 'number',
    },
    {
      id: 'inSanFrancisco',
      label: 'Is the rental home in San Francisco?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'heldOneYear',
      label:
        'Has your landlord held your deposit for at least one full calendar year?',
      helpText:
        'Count to the same date the next year, not a fixed number of days. If you moved out before a full year passed, answer no.',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'subsidized',
      label:
        'Does a government agency help pay or subsidize your rent (for example, Section 8)?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'interestReceived',
      label:
        'Have you received deposit interest (as a payment or a rent credit)?',
      type: 'select',
      options: [
        { label: 'Never', value: 'never' },
        { label: 'Some years, but not every year', value: 'some-years' },
        { label: 'Every year', value: 'every-year' },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'tenancyStatus',
      label: 'Do you still live there?',
      type: 'select',
      options: [
        { label: 'Yes, I still live there', value: 'current' },
        { label: 'No, I moved out', value: 'moved-out' },
      ],
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'inSanFrancisco', operator: 'eq', value: false },
      ],
      outcome: 'exception',
      explanation:
        'This rule (S.F. Administrative Code Chapter 49) only applies to rentals in San Francisco.',
    },
    {
      conditions: [{ questionId: 'subsidized', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'San Francisco deposit interest rules do not apply when a government agency assists or subsidizes your rent.',
    },
    {
      conditions: [{ questionId: 'heldOneYear', operator: 'eq', value: false }],
      outcome: 'exception',
      explanation:
        'Your landlord has held your deposit for less than one year, so no interest is due yet.',
    },
    {
      // 364 days is under a year even across a leap day, so this never
      // overrules a true "held one year" answer.
      conditions: [
        { questionId: 'depositDate', operator: 'daysSinceLte', value: 364 },
      ],
      outcome: 'exception',
      explanation:
        'The date you gave for when your landlord received your deposit is less than one year ago. Interest is owed only on deposits held for at least one year, so no interest is due yet.',
    },
    {
      conditions: [
        { questionId: 'interestReceived', operator: 'eq', value: 'every-year' },
      ],
      outcome: 'uncertain',
      explanation:
        'You said you have received interest every year. You can still ask for a written breakdown (an accounting) to check the amounts.',
    },
    {
      conditions: [
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'inSanFrancisco', operator: 'eq', value: true },
        { questionId: 'heldOneYear', operator: 'eq', value: true },
        { questionId: 'depositDate', operator: 'daysSinceGt', value: 364 },
        {
          questionId: 'interestReceived',
          operator: 'neq',
          value: 'every-year',
        },
      ],
      outcome: 'possible',
      explanation:
        'Your landlord has held your deposit for at least one year, your rent is not government-subsidized, and you have not received interest every year.',
    },
  ],
  actionSteps: [
    {
      title: 'Find your deposit records',
      description:
        'Gather your lease and proof of how much your deposit was and when your landlord received it. Check your rent records for any interest payments or rent credits.',
      sourceIds: ['sf-admin-49.2a', 'sf-admin-49.2b'],
    },
    {
      title: 'Ask for a written breakdown',
      description:
        'If your landlord has held your deposit for at least a year, your rent is not government-subsidized, and you haven’t gotten interest every year, send the letter in your plan asking your landlord for a written breakdown (an accounting) of the interest owed on your deposit and payment of any unpaid interest. The Rent Board publishes each year’s rate; the letter does not name a dollar amount.',
      sourceIds: ['sf-admin-49.2a', 'sf-admin-49.2e'],
      when: [
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'inSanFrancisco', operator: 'eq', value: true },
        { questionId: 'heldOneYear', operator: 'eq', value: true },
        { questionId: 'depositDate', operator: 'daysSinceGt', value: 364 },
        {
          questionId: 'interestReceived',
          operator: 'neq',
          value: 'every-year',
        },
      ],
    },
    {
      title: 'If you have moved out',
      description:
        'If your landlord held your deposit for at least one year, any unpaid interest you earned—including a partial amount (pro-rated) for your final part-year—is due within two weeks after you move out. Your landlord may keep part of it for allowed deductions if the deposit alone is not enough.',
      sourceIds: ['sf-admin-49.2c', 'sf-admin-49.2c-retain'],
      when: [
        { questionId: 'tenancyStatus', operator: 'eq', value: 'moved-out' },
        { questionId: 'heldOneYear', operator: 'eq', value: true },
        { questionId: 'depositDate', operator: 'daysSinceGt', value: 364 },
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'inSanFrancisco', operator: 'eq', value: true },
      ],
    },
    {
      title: 'Consider small claims court',
      description:
        'If your landlord does not pay, deposit interest disputes generally go to small claims court. The Rent Board does not decide these disputes.',
      sourceIds: ['sf-rentboard-deposit-interest-disputes'],
      when: [
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'inSanFrancisco', operator: 'eq', value: true },
        { questionId: 'heldOneYear', operator: 'eq', value: true },
        { questionId: 'depositDate', operator: 'daysSinceGt', value: 364 },
      ],
    },
  ],
  evidenceChecklist: [
    'Your lease showing the deposit amount',
    'Proof of the date your landlord received your deposit',
    'Rent receipts or bank records showing any interest payments or rent credits',
    'Copies of any letters you send your landlord, with the dates',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Interest on security deposit for {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I paid a security deposit of {{depositAmount}} for {{unitAddress}}, which you received on {{depositDate}}.',
    '',
    'Please review my deposit under San Francisco Administrative Code section 49.2, including the one-year holding rule and the exception for government-assisted or subsidized rent. If interest is owed, please check the payments or rent credits against the annual Rent Board rates.',
    '',
    'Please send me a written accounting showing the interest owed for each year you have held my deposit, any payments or rent credits already applied, and any deductions taken. Please also pay any unpaid interest.',
    '',
    'I would appreciate a reply within 14 days of this letter.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [
    {
      title: 'SF Rent Board: Security Deposits',
      description:
        'Current and past deposit interest rates, how interest is calculated, and when it is due.',
      url: sfDepositsPage,
    },
    smallClaimsResource,
  ],
};

// --- Informational deposit issues (all from Civ. Code §1950.5) ---

const civSecurityDefinition = civ1950_5(
  'civ-1950.5-b',
  '(b)',
  '“security” means any payment, fee, deposit, or charge',
);

const civNonrefundable = civ1950_5(
  'civ-1950.5-n',
  '(n)',
  'A lease or rental agreement shall not contain a provision characterizing any security as “nonrefundable.”',
);

const civCarpet = civ1950_5(
  'civ-1950.5-e2c',
  '(e)(2)(C)',
  'professional carpet cleaning or other professional cleaning services, unless reasonably necessary to return the premises to the condition it was in at the inception of tenancy, exclusive of ordinary wear and tear.',
);

const civInspection = civ1950_5(
  'civ-1950.5-f1',
  '(f)(1)',
  'the landlord shall notify the tenant in writing of the tenant’s option to request an initial inspection and of the tenant’s right to be present at the inspection.',
);

const civInspectionTiming = civ1950_5(
  'civ-1950.5-f1-timing',
  '(f)(1)',
  'no earlier than two weeks before the termination or the end of lease date',
);

const civInspectionStatement = civ1950_5(
  'civ-1950.5-f2',
  '(f)(2)',
  'Based on the inspection, the landlord shall give the tenant an itemized statement specifying repairs or cleanings that are proposed to be the basis of any deductions from the security',
);

const civInspectionLimit = civ1950_5(
  'civ-1950.5-f4',
  '(f)(4)',
  'the landlord shall not use the security for deductions for repairs or cleanings that are not identified in the itemized statement described in paragraph (2).',
);

const CHECKED_FOR_PLANS = '2026-12-11';
const civPlan = (id: string, subdivision: string, quote: string) =>
  rechecked(civ1950_5(id, subdivision, quote), CHECKED_FOR_PLANS);

const civBurden = civPlan(
  'civ-1950.5-m-burden',
  '(m)',
  'shall have the burden of proof as to the reasonableness of the amounts claimed',
);
const civReasonableAmount = civPlan(
  'civ-1950.5-e2b',
  '(e)(2)(B)',
  'shall be limited to a reasonable amount necessary to restore the premises back to the condition it was in at the inception of the tenancy, exclusive of ordinary wear and tear.',
);
const civDocuments = civPlan(
  'civ-1950.5-h2',
  '(h)(2)',
  'copies of documents showing charges incurred and deducted by the landlord to repair or clean the premises',
);
const civInspectionMutual = civPlan(
  'civ-1950.5-f1-mutual',
  '(f)(1)',
  'the parties shall attempt to schedule the inspection at a mutually acceptable date and time.',
);
const civInspection48Hours = civPlan(
  'civ-1950.5-f1-48h',
  '(f)(1)',
  'The landlord shall give at least 48 hours’ prior written notice of the date and time of the inspection',
);
const civInspectionWaiver = civPlan(
  'civ-1950.5-f1-waiver',
  '(f)(1)',
  'The tenant and landlord may agree to forgo the 48-hour prior written notice by both signing a written waiver.',
);
const civInspectionAbsent = civPlan(
  'civ-1950.5-f1-absent',
  '(f)(1)',
  'The landlord shall proceed with the inspection whether the tenant is present or not, unless the tenant previously withdrew their request for the inspection.',
);
const civInspectionLeft = civPlan(
  'civ-1950.5-f2-left',
  '(f)(2)',
  'The statement shall be given to the tenant, if the tenant is present for the inspection, or shall be left inside the premises.',
);
const civNoAddress = civPlan(
  'civ-1950.5-h6-none',
  '(h)(6)',
  'If the tenant does not provide an address, mailings pursuant to this subdivision shall be sent to the unit that has been vacated.',
);

const agDepositNames = rechecked(
  pageSource(
    'oag-deposit-names',
    'CA',
    'https://oag.ca.gov/tenants',
    'California Attorney General: Tenants’ Rights',
    'Cal. Civ. Code § 1950.5 (as summarized by the Attorney General)',
    'A security deposit, which some landlords call a “pet deposit,” “move-in fee,” “cleaning fee,” “damage deposit,” or other term, is money that a landlord can hold during a tenancy.',
  ),
  CHECKED_ON,
);

const nonrefundableDeposit: TenantIssue = {
  id: 'deposit-nonrefundable',
  relatedIssueIds: [
    'deposit-unfair-deductions',
    'deposit-not-returned',
    'deposit-too-high',
    'move-in-fees',
  ],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My lease says part of my deposit is “nonrefundable”',
  shortDescription:
    'In California, a lease cannot call any security deposit “nonrefundable,” no matter what the fee is called.',
  summary:
    'You can still expect a list of charges and any leftover refund when you move out, even if your lease says a deposit or fee is “nonrefundable.” In California, a lease or rental agreement cannot label any part of a security deposit as “nonrefundable.” Security includes any payment, fee, or charge collected at the start of your tenancy to cover things like unpaid rent, damage, or cleaning—even if your landlord calls it a “cleaning fee,” “pet deposit,” or “move-in fee.” After you move out, your landlord can only keep that money for reasons allowed by law, and must give you a list of charges (an itemized statement).',
  keywords: [
    'nonrefundable',
    'non-refundable',
    'cleaning fee',
    'pet deposit',
    'move-in fee',
    'deposit',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in California and paid a deposit or fee when your tenancy started.',
  ],
  exceptions: [
    'Your landlord can still keep amounts reasonably needed for unpaid rent, damage beyond normal wear and tear, or cleaning, as long as they list each charge (an itemized statement).',
  ],
  sources: [
    civNonrefundable,
    civSecurityDefinition,
    agDepositNames,
    civDeadline,
    civStatement,
    civAllowed,
    civDamage,
    civProperty,
    civRent,
    civCleaning,
    civMailReturn,
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Know that a “nonrefundable” clause does not apply',
      description:
        'A lease cannot make any security deposit nonrefundable. This includes upfront fees that work as security, such as cleaning fees, pet deposits, or move-in fees.',
      sourceIds: ['civ-1950.5-n', 'oag-deposit-names'],
    },
    {
      title: 'Expect a list of charges when you move out',
      description:
        'Your landlord has 21 calendar days after you move out to return any remaining money using an allowed method and send you a list of charges (an itemized statement). If they mail a check by first-class mail on time, it does not have to arrive by day 21.',
      sourceIds: [
        'civ-1950.5-h1',
        'civ-1950.5-h1-statement',
        'civ-1950.5-h1-mail',
      ],
    },
    {
      title: 'If your landlord kept the fee after you moved out',
      description:
        'If it is on your list of charges, you can question it. The guide “My landlord took money from my deposit for normal wear and tear” has a letter you can send. If you got no list, use the guide “My landlord kept my security deposit.”',
      sourceIds: ['civ-1950.5-n', 'civ-1950.5-e1'],
    },
  ],
  evidenceChecklist: [
    'Your lease showing the “nonrefundable” term',
    'Receipts for every deposit and fee you paid when you moved in',
  ],
  escalationResources: [agTenantsResource, smallClaimsResource],
};

const gotList: Condition[] = [
  { questionId: 'inCalifornia', operator: 'eq', value: true },
  { questionId: 'statementReceived', operator: 'eq', value: true },
];

const deductionsWearAndTear: TenantIssue = {
  id: 'deposit-unfair-deductions',
  relatedIssueIds: ['deposit-not-returned', 'deposit-pre-move-out-inspection'],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My landlord took money from my deposit for normal wear and tear',
  shortDescription:
    'Your landlord cannot charge your deposit for normal wear and tear or for damage that was already there before you moved in.',
  summary:
    'You can challenge unfair charges in writing, ask for receipts and photos within 14 calendar days after receiving the itemized statement, and take your case to small claims court if needed. In California, your landlord can only use your security deposit for unpaid rent, damage beyond normal wear and tear, cleaning needed to leave the home as clean as when you moved in, and certain personal property items covered by your lease. They cannot charge you for normal wear and tear, for damage that was already there before you moved in, or for professional carpet or other cleaning unless it is reasonably needed to return the home to its move-in condition, not counting normal wear and tear. Your landlord must list every charge (an itemized statement). If a court finds your landlord kept your deposit in bad faith, it may award up to twice the deposit in addition to actual damages.',
  keywords: [
    'wear and tear',
    'deductions',
    'carpet cleaning',
    'painting',
    'cleaning fee',
    'deposit deductions',
    'damage',
  ],
  workflow: 'guided',
  eligibility: [
    'You moved out of a home you rented in California and got a list of charges (an itemized statement) taken from your deposit.',
  ],
  exceptions: [
    'Your landlord can charge for damage beyond normal wear and tear caused by you or your guests, and for cleaning needed to leave the home as clean as when you moved in.',
    'Your landlord does not have to send receipts or photos at first if repair and cleaning charges total $125 or less, or if you signed an allowed waiver. Asking in writing within 14 calendar days after you get the statement brings back your landlord’s duty to send them. If your landlord sends an allowed good-faith estimate because repairs are not finished or bills are not ready yet, they must follow up with final documents within 14 calendar days after the work is done or they get the bills.',
  ],
  sources: [
    civWearAndTear,
    civCarpet,
    civAllowed,
    civDamage,
    civProperty,
    civRent,
    civCleaning,
    civReceiptException,
    civEstimate,
    civWaiverDocs,
    civEstimateFollowup,
    civRequestResponse,
    civReceipts,
    civPhotos,
    civBadFaith,
    civSmallClaims,
    civBurden,
    civReasonableAmount,
    civDocuments,
    civInspectionLimit,
    civNonrefundable,
    civDeadline,
    civStatement,
    civMailReturn,
    courtsSmallClaims,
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
      label: 'Address of the unit you rented',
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
      id: 'statementReceived',
      label:
        'Did your landlord send you the final list of charges taken from your deposit (an itemized statement)?',
      helpText:
        'Not the list from an inspection before you moved out. If you got no list at all, use the guide “My landlord kept my security deposit” instead.',
      type: 'boolean',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'statementDate',
      label: 'Date you received that list',
      helpText:
        'If it came by mail, use the day it arrived and keep the envelope.',
      type: 'date',
      required: true,
      allowUnsure: true,
    },
    {
      id: 'disputedCharges',
      label: 'Which charges do you disagree with or want proof for, and why?',
      helpText:
        'Give the amount and your reason for each. For example: $300 carpet cleaning, the carpet was clean when I left; $150 paint, normal wear after four years; $200 move-in fee my lease called nonrefundable. Separate them with semicolons; you can tidy the list in the letter.',
      type: 'text',
      required: true,
    },
    {
      id: 'forwardingAddress',
      label: 'Your current mailing address',
      type: 'text',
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
      conditions: [
        { questionId: 'statementReceived', operator: 'eq', value: false },
      ],
      outcome: 'exception',
      explanation:
        'This plan is for checking a list of charges. If your landlord kept money without sending a list, use the guide “My landlord kept my security deposit.”',
    },
    {
      conditions: gotList,
      outcome: 'possible',
      explanation:
        'You got a list of charges. Your landlord may keep only amounts reasonably necessary for unpaid rent, damage beyond normal wear and tear, needed cleaning, and certain items your lease covers. You can question charges in writing and ask for the documents behind them.',
    },
    {
      conditions: [
        { questionId: 'statementReceived', operator: 'eq', value: true },
        { questionId: 'statementDate', operator: 'daysSinceLte', value: 14 },
      ],
      outcome: 'uncertain',
      explanation:
        'You got the list 14 days ago or less. If you ask within 14 calendar days after you received it, your landlord must send the documents the law describes for repair and cleaning charges within 14 calendar days of getting your request, even if those charges total $125 or less or you signed a waiver. Send your request today if you can.',
    },
    {
      conditions: [
        { questionId: 'statementReceived', operator: 'eq', value: true },
        { questionId: 'statementDate', operator: 'daysSinceGt', value: 14 },
      ],
      outcome: 'uncertain',
      explanation:
        'More than 14 days have passed since you got the list, so the 14-day request rule may not apply. If repair and cleaning charges total more than $125 and you did not sign a waiver, your landlord generally had to send documents with the list. You can still ask.',
    },
    {
      conditions: [
        { questionId: 'statementReceived', operator: 'eq', value: true },
        { questionId: 'statementDate', operator: 'unanswered' },
      ],
      outcome: 'uncertain',
      explanation:
        'The date matters: if you ask within 14 calendar days after you got the list, your landlord must send the documents the law describes for repair and cleaning charges. Send your request today if you can.',
    },
  ],
  // Shown in full on the guide too, so each says when it applies.
  actionSteps: [
    {
      title:
        'If you got the list 14 days ago or less: ask for receipts and photos now',
      description:
        'Within 14 calendar days after you get the list of charges, write to your landlord asking for the required repair and cleaning documents and photos. The letter in your plan asks for them. Hand it over or email it as well as mailing it, so that it arrives within the 14 days. Your landlord must send them within 14 calendar days after receiving your request. If the list gives an estimate because work or bills were not finished, your landlord has 14 calendar days after finishing the work or getting the bills to send the final documents.',
      sourceIds: [
        'civ-1950.5-h5',
        'civ-1950.5-h5-response',
        'civ-1950.5-h2',
        'civ-1950.5-h2d',
        'civ-1950.5-h3',
        'civ-1950.5-h3-followup',
      ],
      when: [
        ...gotList,
        { questionId: 'statementDate', operator: 'daysSinceLte', value: 14 },
      ],
    },
    {
      title:
        'If you are not sure when you got the list: ask for receipts and photos now',
      description:
        'You may still be within the 14 calendar days after you got it, when asking in writing means your landlord must send the required documents and photos for repairs and cleaning. The letter in your plan asks for them. Hand it over or email it as well as mailing it.',
      sourceIds: ['civ-1950.5-h5', 'civ-1950.5-h2', 'civ-1950.5-h2d'],
      when: [
        ...gotList,
        { questionId: 'statementDate', operator: 'unanswered' },
      ],
    },
    {
      title: 'If the list came more than 21 days after you moved out: say so',
      description:
        'Your landlord had to send the list within 21 calendar days after you moved out. A list mailed on time can arrive after day 21. If yours came later, keep proof of the day you moved out and the day it came (such as the envelope), and add both dates to your letter. Ask a tenant counselor what a late list means for you.',
      sourceIds: [
        'civ-1950.5-h1',
        'civ-1950.5-h1-statement',
        'civ-1950.5-h1-mail',
      ],
      when: gotList,
    },
    {
      title: 'Check every charge on the list',
      description:
        'Mark any charge for normal wear and tear (such as light scuffs or worn carpet from everyday use) or for damage that was already there when you moved in. Your landlord cannot charge you for those. Charges for repair work and materials must be a reasonable amount to return the home to its move-in condition, not counting normal wear and tear. If you had an inspection before moving out, compare with that list too.',
      sourceIds: ['civ-1950.5-e2', 'civ-1950.5-e2b', 'civ-1950.5-f4'],
      when: gotList,
    },
    {
      title: 'If you were charged for professional cleaning: question it',
      description:
        'Your landlord can only charge for professional carpet or other cleaning if it is reasonably needed to return the home to its move-in condition, not counting normal wear and tear.',
      sourceIds: ['civ-1950.5-e2c'],
      when: gotList,
    },
    {
      title: 'If a charge is for a “nonrefundable” fee: question it',
      description:
        'A lease cannot call any part of a security deposit “nonrefundable.” Your landlord can keep that money only for the same reasons as the rest of your deposit.',
      sourceIds: ['civ-1950.5-n', 'civ-1950.5-e1'],
      when: gotList,
    },
    {
      title: 'Send your letter',
      description:
        'The letter in your plan lists the charges and asks your landlord to send the documents and to return or explain each charge. Keep a copy and proof of the date you sent it.',
      sourceIds: ['civ-1950.5-e1', 'civ-1950.5-e2', 'civ-1950.5-h5'],
      when: gotList,
    },
    {
      title: 'Consider small claims court',
      description:
        'If you cannot work it out, you can file a claim in small claims court. Individuals can generally sue for up to $12,500 there. In court, your landlord has to show that the amounts they kept were reasonable. If the court finds your landlord kept your deposit in bad faith, it may award up to twice the deposit in addition to your actual damages.',
      sourceIds: [
        'civ-1950.5-o',
        'courts-small-claims',
        'civ-1950.5-m',
        'civ-1950.5-m-burden',
      ],
      when: gotList,
    },
  ],
  evidenceChecklist: [
    'The list of charges (itemized statement) and any refund check',
    'Your move-in and move-out photos or video',
    'Any move-in checklist or inspection report',
    'Receipts and photos your landlord sends you',
    'Copies of your written dispute, with the dates',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Deductions from my security deposit for {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I received your itemized statement for my security deposit for {{unitAddress}} on {{statementDate}}.',
    '',
    'I am writing about these charges:',
    '',
    '{{disputedCharges}}',
    '',
    'My understanding is that California Civil Code section 1950.5 allows a landlord to keep only amounts reasonably necessary for the purposes listed in subdivision (b), and does not allow charges for ordinary wear and tear or for damage or defects that existed before my tenancy began.',
    '',
    'If you have not already sent them, please send me the documentation and photographs that section 1950.5(h)(2) describes for these charges.',
    '',
    'Please return any of these amounts that the section does not allow, or explain in writing why each charge is allowed. My current mailing address is:',
    '',
    '{{forwardingAddress}}',
    '',
    'I would appreciate a written reply. If we cannot resolve this, I may bring a claim in small claims court.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [smallClaimsResource, agTenantsResource, lawHelpCA],
};

const courtDeadline = rechecked(
  pageSource(
    'ccp-1167',
    'CA',
    'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=1167.',
    'Cal. Code of Civil Procedure § 1167',
    'Cal. Code of Civ. Proc. § 1167(a)',
    'the defendant’s response shall be filed within 10 days, excluding Saturdays and Sundays and other judicial holidays, after the complaint is served upon the defendant.',
  ),
  CHECKED_FOR_PLANS,
);
const justCause = rechecked(
  pageSource(
    'civ-1946.2-a',
    'CA',
    'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.',
    'Cal. Civ. Code § 1946.2',
    'Cal. Civ. Code § 1946.2(a)',
    'the owner of the residential real property shall not terminate a tenancy without just cause, which shall be stated in the written notice to terminate tenancy.',
  ),
  CHECKED_FOR_PLANS,
);

const stillThere: Condition[] = [
  { questionId: 'inCalifornia', operator: 'eq', value: true },
  { questionId: 'movedOut', operator: 'eq', value: false },
];
const notThreeDay: Condition = {
  questionId: 'endReason',
  operator: 'neq',
  value: 'three-day',
};
/** The tenancy is ending in a way the inspection rules cover. */
const canInspect: Condition[] = [
  ...stillThere,
  notThreeDay,
  ...['none-yet', 'other'].map((value): Condition => ({
    questionId: 'endReason',
    operator: 'neq',
    value,
  })),
];
const MIGHT_NOT_WANT_TO_MOVE =
  'A notice, or your lease ending, does not always mean you have to move. Talk to a tenant counselor before you send anything, unless you are sure you want to leave. Asking for a move-out inspection may look like agreeing to move out. See the guide “I got an eviction notice or court papers.”';

const preMoveOutInspection: TenantIssue = {
  id: 'deposit-pre-move-out-inspection',
  featured: {
    rank: 2,
    hook: 'Before you move out, you can ask for an inspection and fix problems before they come out of your deposit.',
  },
  relatedIssueIds: [
    'deposit-unfair-deductions',
    'deposit-not-returned',
    'eviction-notice',
  ],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'I’m moving out and want to protect my deposit',
  shortDescription:
    'You can ask for an inspection before you move out, so you have a chance to fix problems first.',
  summary:
    'You can ask for an early walkthrough (an initial inspection) before you move out so you have a chance to fix issues and protect your deposit. Once you or your landlord give notice to end the tenancy, your landlord must tell you in writing that you have the right to request this inspection and be there for it. If you ask for one, it takes place no earlier than two weeks before the tenancy or lease ends. After the inspection, your landlord must give you a list of repairs or cleaning they plan to charge you for (an itemized statement), and you can take care of those items before you leave. In general, your landlord cannot later charge your deposit for repairs or cleaning that were not on that list—unless your belongings hid them during the inspection or the problems arose afterward.',
  keywords: [
    'move out',
    'moving out',
    'inspection',
    'pre-move-out',
    'walk-through',
    'walkthrough',
    'protect deposit',
  ],
  workflow: 'guided',
  eligibility: [
    'You rent a home in California, and you or your landlord have given notice to end the tenancy (or your lease is ending).',
  ],
  exceptions: [
    'Your landlord can still charge for problems that were hidden by your belongings during the inspection, or for damage that happens after it.',
    'These inspection rules do not apply to certain evictions for unpaid rent or lease violations.',
  ],
  sources: [
    civInspection,
    civInspectionTiming,
    civInspectionStatement,
    civInspectionLimit,
    civCure,
    civInspectionException,
    civHidden,
    civReceiptException,
    civWaiverDocs,
    civMoveInPhotos,
    civMoveOutPhotos,
    civAfterPhotos,
    civBeforePhotos,
    civPhotos,
    civInspectionMutual,
    civInspection48Hours,
    civInspectionWaiver,
    civInspectionAbsent,
    civInspectionLeft,
    civMailingAddress,
    civNoAddress,
    courtDeadline,
    justCause,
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
      id: 'movedOut',
      label: 'Have you already moved out?',
      type: 'boolean',
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'endReason',
      label: 'How is your tenancy ending?',
      helpText:
        'If you got a 3-day notice or court papers, choose that answer even if you got another notice too, and get legal help today: see the guide “I got an eviction notice or court papers.”',
      type: 'select',
      options: [
        { label: 'I gave notice', value: 'tenant-notice' },
        { label: 'My lease is ending', value: 'lease-end' },
        {
          label: 'I got a 3-day notice or court papers',
          value: 'three-day',
        },
        {
          label: 'My landlord gave me a 30-, 60- or 90-day notice',
          value: 'landlord-notice',
        },
        { label: 'Nobody has given notice yet', value: 'none-yet' },
        { label: 'Something else, or I’m not sure', value: 'other' },
      ],
      required: true,
      affectsEligibility: true,
    },
    {
      id: 'availability',
      label:
        'Days and times that work for you, and a phone number or email to arrange it',
      helpText: 'This is printed in the letter.',
      type: 'text',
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
      conditions: [{ questionId: 'movedOut', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'This inspection happens before you move out. If you have moved out, use the guide “My landlord kept my security deposit” or “My landlord took money from my deposit for normal wear and tear.”',
    },
    {
      conditions: [
        { questionId: 'endReason', operator: 'eq', value: 'three-day' },
      ],
      outcome: 'exception',
      explanation:
        'A 3-day notice or court papers are urgent: get legal help today, and do not wait for an inspection. Court papers have a short deadline to respond. These inspection rules may not apply when a tenancy is ended for the reasons a 3-day notice is used for (unpaid rent, breaking the lease, and similar). A lawyer can tell you.',
    },
    {
      conditions: [
        { questionId: 'endReason', operator: 'eq', value: 'none-yet' },
      ],
      outcome: 'uncertain',
      explanation:
        'Your landlord’s duty to offer the inspection starts once you or your landlord gives notice to end the tenancy, or before your lease ends. Come back when that has happened.',
    },
    {
      conditions: [{ questionId: 'endReason', operator: 'eq', value: 'other' }],
      outcome: 'uncertain',
      explanation:
        'Whether you can ask for this inspection depends on how your tenancy is ending. A tenant counselor can help you check.',
    },
    {
      conditions: [
        { questionId: 'endReason', operator: 'eq', value: 'landlord-notice' },
      ],
      outcome: 'uncertain',
      explanation: MIGHT_NOT_WANT_TO_MOVE,
    },
    {
      conditions: [
        { questionId: 'endReason', operator: 'eq', value: 'lease-end' },
      ],
      outcome: 'uncertain',
      explanation: MIGHT_NOT_WANT_TO_MOVE,
    },
    {
      conditions: canInspect,
      outcome: 'possible',
      explanation:
        'You can ask for an inspection before you move out and be there for it. It can take place no earlier than two weeks before your tenancy or lease ends. Afterwards your landlord gives you a list of what they plan to charge for, and you can take care of those things before you leave, as your lease allows.',
    },
  ],
  // Shown in full on the guide too, so each says when it applies.
  actionSteps: [
    {
      title: 'Ask for an initial inspection in writing',
      description:
        'Once you or your landlord has given notice, or before your lease ends, write to your landlord to ask for an initial inspection and say you want to be there. You can use the letter in your plan. The inspection can happen no earlier than two weeks before your tenancy or lease ends. If you got a 3-day notice or court papers, or don’t want to move, get legal help before sending anything.',
      sourceIds: ['civ-1950.5-f1', 'civ-1950.5-f1-timing'],
      when: canInspect,
    },
    {
      title: 'Set a time',
      description:
        'You and your landlord should try to agree on a date and time. Your landlord must give you at least 48 hours’ written notice of it, unless you both sign a waiver. The inspection can go ahead whether or not you are there, unless you withdraw your request first.',
      sourceIds: [
        'civ-1950.5-f1-mutual',
        'civ-1950.5-f1-48h',
        'civ-1950.5-f1-waiver',
        'civ-1950.5-f1-absent',
      ],
      when: canInspect,
    },
    {
      title: 'Get the written list and fix what you can',
      description:
        'After the inspection, your landlord must give you a list of repairs or cleaning they plan to charge for (an itemized statement). If you are not there, the list is left inside the home. You can fix or clean those items before you move out, as your lease allows, to avoid charges.',
      sourceIds: ['civ-1950.5-f2', 'civ-1950.5-f2-left', 'civ-1950.5-f3'],
      when: canInspect,
    },
    {
      title: 'Save the list',
      description:
        'In general, your landlord cannot later charge your deposit for repairs or cleaning that were not on that list.',
      sourceIds: ['civ-1950.5-f4'],
      when: canInspect,
    },
    {
      title: 'Take your own move-out photos',
      description:
        'Take photos or video of every room when you return the keys. For tenancies starting on or after July 1, 2025, landlords must take move-in photos. Starting April 1, 2025, they must take photos after you return the home, before any repairs or cleaning charged to your deposit, and after that work is done. Unless a legal documentation exception applies, your landlord must send the required photos with their list of charges.',
      sourceIds: [
        'civ-1950.5-h2d',
        'civ-1950.5-g1',
        'civ-1950.5-g2',
        'civ-1950.5-g2-after',
        'civ-1950.5-g2-before',
        'civ-1950.5-h4',
        'civ-1950.5-h4-waiver',
      ],
      // Not for someone told to leave in three days, who may not have to.
      when: [...stillThere, notThreeDay],
    },
    {
      title: 'Once you have decided to move: give your new address in writing',
      description:
        'Mailings about your deposit go to the address you give your landlord. If you give none, they go to the home you left.',
      sourceIds: ['civ-1950.5-h6', 'civ-1950.5-h6-none'],
      // Once moved out, the guides they're sent to cover the new address.
      when: [...stillThere, notThreeDay],
    },
  ],
  evidenceChecklist: [
    'Your written request for an initial inspection',
    'Your landlord’s list of proposed repairs or cleaning from the inspection',
    'Receipts for any repairs or cleaning you did yourself',
    'Dated photos or video of every room when you moved out',
    'Photos from your landlord: move-in photos for tenancies starting on or after July 1, 2025, and before-and-after photos for deductions starting April 1, 2025 (Civil Code § 1950.5(g), (h)(2)(D))',
    'Proof you gave your new mailing address in writing',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Request for an initial inspection at {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I am your tenant at {{unitAddress}}. Under California Civil Code section 1950.5(f), I am asking for an initial inspection of the unit before the tenancy ends. I would like to be present.',
    '',
    'My understanding is that the inspection can take place no earlier than two weeks before the tenancy ends, that we try to agree on a date and time, and that you give me at least 48 hours’ written notice of the date and time.',
    '',
    'These are the times that work for me and how to reach me: {{availability}}',
    '',
    'After the inspection, please give me the itemized statement of any repairs or cleaning you plan to deduct for.',
    '',
    'This letter is only a request for the inspection. It is not an agreement to move out, and I am not giving up any rights. Please reply as soon as you can so that we can schedule it in time.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [lawHelpCA, agTenantsResource, smallClaimsResource],
};

const civCap = civ1950_5(
  'civ-1950.5-c1',
  '(c)(1)',
  'a landlord shall not demand or receive security, however denominated, in an amount or value in excess of an amount equal to one month’s rent',
);
const civSmallCap = civ1950_5(
  'civ-1950.5-c5-cap',
  '(c)(5)(A)',
  'in an amount or value in excess of an amount equal to two months’ rent',
);
const civSmallOwner = civ1950_5(
  'civ-1950.5-c5-owner',
  '(c)(5)(A)(i)',
  'The landlord is a natural person or a limited liability company in which all members are natural persons.',
);
const civSmallUnits = civ1950_5(
  'civ-1950.5-c5-units',
  '(c)(5)(A)(ii)',
  'The landlord owns no more than two residential rental properties that collectively include no more than four dwelling units offered for rent.',
);
const civServiceMember = civ1950_5(
  'civ-1950.5-c5-service',
  '(c)(5)(B)',
  'Subparagraph (A) shall not apply if the prospective tenant is a service member.',
);
const civCapDate = civ1950_5(
  'civ-1950.5-c6',
  '(c)(6)',
  'This subdivision shall not apply to a security collected or demanded by the landlord before July 1, 2024.',
);
const civAdvance = civ1950_5(
  'civ-1950.5-c2',
  '(c)(2)',
  'This subdivision does not prohibit an advance payment of not less than six months’ rent if the term of the lease is six months or longer.',
);
const civAlterations = civ1950_5(
  'civ-1950.5-c3',
  '(c)(3)',
  'at the request of the tenant and for a specified fee or charge, to make structural, decorative, furnishing, or other similar alterations',
);
const civTrust = civ1950_5(
  'civ-1950.5-c5-trust',
  '(c)(5)(C)(i)',
  '“Natural person” includes any natural person who is a settlor or beneficiary of a family trust.',
);

// Ownership form and the landlord's entire rental portfolio may be unknown to a
// tenant. Keep this informational rather than infer the small-owner exception.
const depositTooHigh: TenantIssue = {
  id: 'deposit-too-high',
  relatedIssueIds: ['deposit-nonrefundable', 'move-in-fees'],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My landlord is asking for too much for a security deposit',
  shortDescription:
    'In California, most security deposits requested on or after July 1, 2024 are capped at one month’s rent, with an exception for small landlords.',
  summary:
    'You can ask your landlord in writing to explain or lower a deposit request, and have a tenant counselor review it. Under California Civil Code section 1950.5(c) (amended by AB 12), if a landlord asks for or collects a security deposit on or after July 1, 2024, the total deposit generally cannot be more than one month’s rent—on top of the first month’s rent. This limit applies to both furnished and unfurnished homes. A qualifying small landlord can ask for up to two months’ rent only if they meet both rules: they are an individual person (a “natural person”) or an LLC made up only of individual people, and they own no more than two residential rental properties with no more than four rental units offered for rent in total. Certain family trusts count as individual people under this rule. The small-landlord exception does not apply if a prospective tenant is a service member. Because you may not know how your landlord holds ownership or how many units they own, ask them to clarify and have a tenant counselor review the request.',
  keywords: [
    'deposit too high',
    'excessive deposit',
    'AB 12',
    'one month',
    'two months',
    'security deposit cap',
  ],
  workflow: 'information',
  eligibility: [
    'You rent or are applying to rent a home in California, and your landlord asked for or collected a security deposit on or after July 1, 2024.',
  ],
  exceptions: [
    'This rule does not apply to deposits asked for or collected before July 1, 2024. An older deposit does not automatically have to be refunded just because it is higher than the newer limit.',
    'To charge up to two months’ rent under the small-landlord exception, your landlord must meet both the ownership rule and the property/unit limits—and this exception does not apply if a prospective tenant is a service member.',
    'The law separately allows paying at least six months’ rent in advance on a lease of six months or longer, and certain fees you and your landlord agree on for changes you request (other than cleaning or repairs that should be charged to the prior tenant). Talk to a tenant counselor before agreeing to these.',
  ],
  sources: [
    civCap,
    civFirstMonth,
    civSmallCap,
    civSmallOwner,
    civSmallUnits,
    civServiceMember,
    civCapDate,
    civAdvance,
    civAlterations,
    civTrust,
    civSecurityDefinition,
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Save the request and payment dates',
      description:
        'Keep the rental listing, lease, deposit request, and receipts. Note both the date your landlord asked for the deposit and the date you paid it—the current limit does not apply to deposits asked for or collected before July 1, 2024.',
      sourceIds: ['civ-1950.5-c6'],
    },
    {
      title: 'Add up the total deposit and check any exception',
      description:
        'Add together every upfront fee or deposit that works as security and compare it to your monthly rent. The usual limit is one month’s rent on top of the first month’s rent. If your landlord says the two-month small-landlord exception applies, ask how the property is owned and how many rental properties and units they own in total. If a prospective tenant is a service member, ask a counselor to review any claimed exception.',
      sourceIds: [
        'civ-1950.5-b',
        'civ-1950.5-c1',
        'civ-1950.5-c5-cap',
        'civ-1950.5-c5-owner',
        'civ-1950.5-c5-units',
        'civ-1950.5-c5-service',
      ],
    },
    {
      title: 'Ask in writing for an explanation or a lower deposit',
      description:
        'Write to your landlord with the amounts and dates, and ask how the deposit fits Civil Code section 1950.5(c). Bring any claimed exception or unusual advance-rent request to a tenant counselor before deciding what to do.',
      sourceIds: ['civ-1950.5-c1', 'civ-1950.5-c2', 'civ-1950.5-c3'],
    },
  ],
  evidenceChecklist: [
    'The rental listing and lease showing the rent and every deposit or fee',
    'Dated deposit requests and payment receipts',
    'Any written explanation from your landlord about their ownership or claimed exception',
    'Any agreement for advance rent or changes you requested to the home',
  ],
  escalationResources: [agTenantsResource, smallClaimsResource],
};

export const depositIssues: TenantIssue[] = [
  depositNotReturned,
  depositInterestUnpaid,
  nonrefundableDeposit,
  deductionsWearAndTear,
  preMoveOutInspection,
  depositTooHigh,
];
