// Workflows 1 (Civ. Code §1950.5 deposit return) and 3 (SF Admin. Code
// Chapter 49 deposit interest). Owned by the legal catalog workstream (B1).
//
// Every source stays 'ai-only' until a human opens the URL and matches the
// quote. Statute quotes were copied from leginfo / amlegal in a browser on the
// checkedOn date; agency quotes come from CA AG, CA Courts and SF Rent Board.

import type { LegalSource, TenantIssue } from '../types.ts';
import { agTenantsResource, pageSource, rechecked } from './sources.ts';

const CHECKED_ON = '2026-12-08';

const CIV_1950_5_URL =
  'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5';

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
    'You moved out and haven’t received your deposit back or an itemized statement.',
  summary:
    'In California, no later than 21 calendar days after you vacate the premises, your landlord must furnish an itemized statement and return any remaining deposit by an authorized method. A refund check may be mailed by first-class mail, postage prepaid, within that period; not receiving it by day 21 alone does not establish lateness. Electronic-payment and multiple-tenant rules can affect the return method. Deductions are limited: a landlord can charge for damage beyond ordinary wear and tear, unpaid rent and necessary cleaning, but not for ordinary wear and tear itself. For repair and cleaning deductions totaling more than $125, supporting documents and required photos generally accompany the statement. A permitted waiver or a good-faith estimate while work or documents remain pending can affect documentation. If the deadline passes and you have received nothing, you can ask in writing for your deposit, and if that fails you can bring a claim in small claims court. If a court finds the deposit was kept in bad faith, it may award up to twice the deposit in addition to actual damages.',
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
    'You paid a security deposit for a residential rental in California.',
    'You have moved out.',
    'More than 21 calendar days have passed since you moved out, and you have not received your deposit or an itemized statement of deductions.',
  ],
  exceptions: [
    'If 21 calendar days or fewer have passed since you moved out, your landlord may still be within the deadline.',
    'A landlord may deduct unpaid rent, damage beyond ordinary wear and tear, and cleaning needed to return the unit to its move-in condition, as long as the deductions are itemized.',
    'The initial documentation requirement has exceptions for repair and cleaning deductions totaling $125 or less and a permitted signed waiver. Request documentation within 14 calendar days after receiving the statement. Permitted estimates for unfinished repairs or unavailable documents require follow-up within 14 calendar days after completion or receipt.',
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
        'The statute counts from when you vacated the premises, rather than from the lease end date. If key return and move-out differ, ask a counselor which date applies.',
      type: 'date',
      required: true,
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'depositAmount',
      label: 'Security deposit amount',
      helpText: 'The total deposit you paid at move-in, in dollars.',
      type: 'number',
    },
    {
      id: 'receivedSoFar',
      label: 'What have you received from your landlord since moving out?',
      type: 'select',
      options: [
        { label: 'Nothing: no refund and no statement', value: 'nothing' },
        {
          label: 'A partial refund with no itemized statement',
          value: 'partial-no-statement',
        },
        {
          label: 'An itemized statement of deductions (with or without money)',
          value: 'itemized-statement',
        },
        { label: 'My full deposit', value: 'full-refund' },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'amountReturned',
      label: 'Amount of your deposit returned so far, in dollars',
      type: 'number',
    },
    {
      id: 'forwardingAddress',
      label: 'Your current mailing address',
      helpText: 'Where you want the deposit or statement sent.',
      type: 'text',
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'inCalifornia', operator: 'eq', value: false },
      ],
      outcome: 'exception',
      explanation: 'This workflow covers California residential rentals.',
    },
    {
      conditions: [
        { questionId: 'receivedSoFar', operator: 'eq', value: 'full-refund' },
      ],
      outcome: 'exception',
      explanation:
        'You said you received your full deposit back, so there is nothing left to request.',
    },
    {
      conditions: [
        { questionId: 'moveOutDate', operator: 'daysSinceLte', value: 21 },
      ],
      outcome: 'uncertain',
      explanation:
        'It has been 21 days or fewer since you moved out, so your landlord may still be within the deadline.',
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
        'More than 21 days have passed since you vacated and you have received neither your deposit nor an itemized statement. Ask whether and when a permitted refund and statement were mailed; arrival after day 21 alone does not show a missed deadline.',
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
        'More than 21 days have passed and part of your deposit was kept without an itemized statement.',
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
        'You received an itemized statement. Review each deduction: a landlord cannot charge for ordinary wear and tear.',
    },
  ],
  actionSteps: [
    {
      title: 'Gather your records',
      description:
        'Collect your lease, proof of the deposit you paid, move-in and move-out photos, and any messages with your landlord about moving out. A lease, receipt, canceled check or other credible evidence can prove the deposit.',
      sourceIds: ['civ-1950.5-p'],
    },
    {
      title: 'Wait for the 21-day deadline',
      description:
        'Your landlord has until 21 calendar days after you vacated to furnish the statement and return any balance by an authorized method. A permitted first-class mailed check need not arrive by day 21. If you paid rent or the deposit electronically, designate a bank account in writing or agree in writing to another return method. Give them your current mailing address in writing: mailings go to the address you provide, or to the unit you left if you provide none.',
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
      ],
    },
    {
      title: 'Send a written request',
      description:
        'Ask whether and when the refund and statement were sent, and keep the envelope or postmark if they arrive. Send the letter below asking for any remaining deposit or an itemized statement. Keep a copy and note the date you sent it. The 14-day response date in the letter is a suggestion, not a legal deadline.',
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
      title: 'Check each deduction',
      description:
        'Compare each deduction with your move-in and move-out photos. Ordinary wear and tear, and damage that existed before you moved in, cannot be deducted.',
      sourceIds: ['civ-1950.5-e2'],
      when: [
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
        'If you request documentation within 14 calendar days after receiving the itemized statement, the landlord must send copies of the required documentation for repairs and cleaning, including applicable bills, invoices, receipts or the landlord’s work and hourly-rate statement, and required photos. The response is due within 14 calendar days after the landlord receives your request; permitted estimates have a separate follow-up period.',
      sourceIds: ['civ-1950.5-h5', 'civ-1950.5-h5-response', 'civ-1950.5-h2d'],
      when: [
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
        'If your landlord does not respond, a deposit claim may be brought in small claims court. Individuals can generally sue for up to $12,500 there. If the court finds the landlord kept the deposit in bad faith, it may award up to twice the deposit in addition to actual damages.',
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
    'Proof of the deposit you paid (canceled check, receipt, bank record, or lease clause)',
    'Your own photos or video of the unit at move-in and move-out',
    'Proof of your move-out date (key return, messages, moving receipts)',
    'Proof you gave the landlord your new mailing address',
    'Any itemized statement, receipts, partial refund, and envelopes or postmarks showing when they were mailed',
    'Landlord photos: for tenancies beginning on or after July 1, 2025, at move-in; beginning April 1, 2025, before and after repairs or cleaning claimed against the deposit (§1950.5(g), (h)(2)(D))',
    'Copies of every letter or message you send your landlord, with dates',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Security deposit for {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I moved out of {{unitAddress}} and returned the keys on {{moveOutDate}}. I paid a security deposit of {{depositAmount}}.',
    '',
    'Please account for my security deposit under California Civil Code section 1950.5(h), including any deductions, any remaining balance, and the date and method of any refund or statement already sent.',
    '',
    'Please provide the itemized statement and any required supporting documents and photographs. Please contact me to confirm the authorized refund method; my mailing address is:',
    '',
    '{{forwardingAddress}}',
    '',
    'I would appreciate a response within 14 days of this letter. If I do not hear from you, I may pursue the matter in small claims court.',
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
  relatedIssueIds: ['deposit-not-returned', 'deposit-too-high'],
  category: 'deposits',
  jurisdiction: 'SF',
  title: 'My landlord never paid interest on my deposit',
  shortDescription:
    'San Francisco landlords must pay yearly interest on deposits held for at least a year.',
  summary:
    'In San Francisco, landlords must pay simple interest on security deposits they have held for at least one year, every year on the annual due date (generally the anniversary of receipt for deposits received after September 1, 1983), either as a payment or as a credit against rent. This applies to almost every rental unit in the city, including units that are not rent-controlled. The exception is housing where the rent is assisted or subsidized by a government agency. The Rent Board determines the interest rate annually, effective March 1. A landlord seeking the authorized Rent Board fee reimbursement may deduct it from the next interest payment. After the deposit has been held at least one year, unpaid accrued interest is due within two weeks after you vacate, subject to permitted deductions if the deposit alone is insufficient. A lease clause giving up these rights is void. Disputes generally go to small claims court, not the Rent Board.',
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
    'You rent in San Francisco.',
    'Your landlord has held your security deposit for at least one year.',
    'Your rent is not assisted or subsidized by a government agency.',
  ],
  exceptions: [
    'Units where the rent is assisted or subsidized by a government agency (for example, Section 8) are exempt.',
    'No interest is due if the deposit has been held for less than one year.',
    'A landlord seeking the authorized annual Rent Board fee reimbursement may deduct it from the next interest payment. Ask for an accounting of the fee and the unpaid interest.',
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
        'Usually your move-in or lease signing date. For deposits received after September 1, 1983, this generally determines the annual due date. Earlier deposits use September 1.',
      type: 'date',
      required: true,
    },
    {
      id: 'depositAmount',
      label: 'Security deposit amount',
      type: 'number',
    },
    {
      id: 'inSanFrancisco',
      label: 'Is the rental unit in San Francisco?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'heldOneYear',
      label:
        'Has your landlord held the deposit for at least one full calendar year?',
      helpText:
        'Use the calendar anniversary, not a fixed number of days. If you moved out earlier, answer no.',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'subsidized',
      label:
        'Is your rent assisted or subsidized by a government agency (for example, Section 8)?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'interestReceived',
      label:
        'Have you received deposit interest (as a payment or rent credit)?',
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
        { label: 'No, I have moved out', value: 'moved-out' },
      ],
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'inSanFrancisco', operator: 'eq', value: false },
      ],
      outcome: 'exception',
      explanation: 'Chapter 49 applies to San Francisco rentals.',
    },
    {
      conditions: [{ questionId: 'subsidized', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'Deposit interest rules do not apply where the rent is assisted or subsidized by a government agency.',
    },
    {
      conditions: [{ questionId: 'heldOneYear', operator: 'eq', value: false }],
      outcome: 'exception',
      explanation:
        'Your landlord has held the deposit for less than one year, so no interest is due yet.',
    },
    {
      conditions: [
        { questionId: 'interestReceived', operator: 'eq', value: 'every-year' },
      ],
      outcome: 'uncertain',
      explanation:
        'You said you have received interest every year. You can still ask for an accounting to check the amounts.',
    },
    {
      conditions: [
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'inSanFrancisco', operator: 'eq', value: true },
        { questionId: 'heldOneYear', operator: 'eq', value: true },
        {
          questionId: 'interestReceived',
          operator: 'neq',
          value: 'every-year',
        },
      ],
      outcome: 'possible',
      explanation:
        'Your landlord has held your deposit for at least a year, your rent is not government-subsidized, and you have not received interest every year.',
    },
  ],
  actionSteps: [
    {
      title: 'Find your deposit records',
      description:
        'Find your lease and proof of the deposit amount and the date your landlord received it. Check your rent records for any interest payments or rent credits.',
      sourceIds: ['sf-admin-49.2a', 'sf-admin-49.2b'],
    },
    {
      title: 'Ask for an accounting',
      description:
        'Send the letter below asking your landlord for an accounting of the interest owed on your deposit and payment of any unpaid interest. The Rent Board publishes each year’s rate; the letter does not name a dollar amount.',
      sourceIds: ['sf-admin-49.2a', 'sf-admin-49.2e'],
      when: [
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'inSanFrancisco', operator: 'eq', value: true },
        { questionId: 'heldOneYear', operator: 'eq', value: true },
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
        'If the deposit was held for at least one year, unpaid accrued interest, including a pro-rated final partial year, is due within two weeks after you vacate. Permitted deductions may apply if the deposit alone is insufficient.',
      sourceIds: ['sf-admin-49.2c', 'sf-admin-49.2c-retain'],
      when: [
        { questionId: 'tenancyStatus', operator: 'eq', value: 'moved-out' },
        { questionId: 'heldOneYear', operator: 'eq', value: true },
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'inSanFrancisco', operator: 'eq', value: true },
      ],
    },
    {
      title: 'Consider small claims court',
      description:
        'If your landlord does not pay, deposit interest disputes are generally decided in small claims court. The Rent Board does not decide these disputes.',
      sourceIds: ['sf-rentboard-deposit-interest-disputes'],
      when: [
        { questionId: 'subsidized', operator: 'eq', value: false },
        { questionId: 'inSanFrancisco', operator: 'eq', value: true },
        { questionId: 'heldOneYear', operator: 'eq', value: true },
      ],
    },
  ],
  evidenceChecklist: [
    'Your lease showing the deposit amount',
    'Proof of the date your landlord received the deposit',
    'Rent receipts or bank records showing any interest payments or rent credits',
    'Copies of any letters you send your landlord, with dates',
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
    'Please review my deposit under San Francisco Administrative Code section 49.2, including the one-year holding requirement and the exception for government-assisted or subsidized rent. If interest is payable, please account for payments or rent credits at the applicable annual rates.',
    '',
    'Please send me a written accounting of the interest owed on my deposit for each year you have held it, the payments or rent credits you have already made, and any deduction you have taken, and pay any unpaid interest.',
    '',
    'I would appreciate a response within 14 days of this letter.',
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
  relatedIssueIds: ['deposit-too-high', 'move-in-fees', 'deposit-not-returned'],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My lease says part of my deposit is “nonrefundable”',
  shortDescription:
    'California leases can’t label security “nonrefundable,” whatever the deposit is called.',
  summary:
    'In California, a lease or rental agreement cannot call any part of a security deposit “nonrefundable.” Security includes any payment, fee or charge collected at the start of the tenancy to cover things like unpaid rent, damage or cleaning, no matter what it is called. After you move out, those amounts can only be kept for allowed purposes, with an itemized statement.',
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
    'You rent a home in California and paid a deposit or fee at the start of your tenancy.',
  ],
  exceptions: [
    'A landlord can still keep amounts reasonably necessary for unpaid rent, damage beyond ordinary wear and tear, or cleaning, as long as they are itemized.',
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
      title: 'Know that the clause doesn’t hold',
      description:
        'A lease cannot label any security as nonrefundable. That includes fees collected at move-in that work as security, such as cleaning fees or pet deposits.',
      sourceIds: ['civ-1950.5-n', 'oag-deposit-names'],
    },
    {
      title: 'Expect an itemized statement when you move out',
      description:
        'No later than 21 calendar days after you vacate, your landlord must return any balance by an authorized method and furnish an itemized statement. A permitted first-class mailed refund check need not arrive by day 21.',
      sourceIds: [
        'civ-1950.5-h1',
        'civ-1950.5-h1-statement',
        'civ-1950.5-h1-mail',
      ],
    },
  ],
  evidenceChecklist: [
    'Your lease showing the “nonrefundable” clause',
    'Receipts for every fee and deposit you paid at move-in',
  ],
  escalationResources: [agTenantsResource, smallClaimsResource],
};

const deductionsWearAndTear: TenantIssue = {
  id: 'deposit-unfair-deductions',
  relatedIssueIds: ['deposit-not-returned', 'deposit-pre-move-out-inspection'],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'My landlord took money from my deposit for normal wear and tear',
  shortDescription:
    'Landlords can’t charge your deposit for ordinary wear and tear or problems that were there before you moved in.',
  summary:
    'A landlord may use a security deposit only for unpaid rent, damage beyond ordinary wear and tear, cleaning needed to return the unit to how clean it was when you moved in, and certain items covered by your lease. They cannot charge for ordinary wear and tear, for damage that existed before your tenancy, or for professional carpet or other cleaning unless it is reasonably necessary. Deductions must be itemized, and you can ask for receipts and photos within 14 days of getting the statement. If a court finds a deposit was kept in bad faith, it may award up to twice the deposit in addition to actual damages.',
  keywords: [
    'wear and tear',
    'deductions',
    'carpet cleaning',
    'painting',
    'cleaning fee',
    'deposit deductions',
    'damage',
  ],
  workflow: 'information',
  eligibility: [
    'You moved out of a California rental and received an itemized statement of deductions.',
  ],
  exceptions: [
    'Landlords can deduct for damage beyond ordinary wear and tear caused by you or your guests, and for cleaning needed to return the unit to its move-in level of cleanliness.',
    'The initial documentation requirement has exceptions for repair and cleaning deductions totaling $125 or less and a permitted signed waiver. A written request within 14 calendar days after receipt of the statement restores the documentation duty. Permitted estimates for unfinished repairs or unavailable documents require follow-up within 14 calendar days after completion or receipt.',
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
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Go through each deduction',
      description:
        'Mark any charge for ordinary wear and tear (for example, light scuffs or worn carpet from normal use) or for problems that existed when you moved in. Those can’t be deducted.',
      sourceIds: ['civ-1950.5-e2'],
    },
    {
      title: 'Question professional cleaning charges',
      description:
        'Professional carpet or other cleaning can only be charged if it’s reasonably necessary to return the unit to its move-in condition, not counting ordinary wear and tear.',
      sourceIds: ['civ-1950.5-e2c'],
    },
    {
      title: 'Ask for receipts and photos within 14 days',
      description:
        'Within 14 calendar days after receiving the statement, ask in writing for the required repair and cleaning documentation and photos. The landlord must comply within 14 calendar days after receiving your request; permitted estimates have a separate follow-up period.',
      sourceIds: ['civ-1950.5-h5', 'civ-1950.5-h5-response', 'civ-1950.5-h2d'],
    },
    {
      title: 'Dispute in writing, then consider small claims',
      description:
        'Write to your landlord listing the deductions you dispute and why. If you can’t resolve it, a deposit claim may be brought in small claims court, where a court may award up to twice the deposit for bad-faith retention.',
      sourceIds: ['civ-1950.5-o', 'civ-1950.5-m'],
    },
  ],
  evidenceChecklist: [
    'The itemized statement and any refund check',
    'Your move-in and move-out photos or video',
    'Any move-in checklist or inspection report',
    'Receipts and photos the landlord sends',
    'Copies of your written dispute, with dates',
  ],
  escalationResources: [smallClaimsResource, agTenantsResource],
};

const preMoveOutInspection: TenantIssue = {
  id: 'deposit-pre-move-out-inspection',
  relatedIssueIds: ['deposit-unfair-deductions', 'deposit-not-returned'],
  category: 'deposits',
  jurisdiction: 'CA',
  title: 'I’m moving out and want to protect my deposit',
  shortDescription:
    'You can ask for an inspection before you move out, so you have a chance to fix problems first.',
  summary:
    'When you or your landlord give notice to end the tenancy, your landlord must tell you in writing that you can ask for an initial inspection and be present for it. If you ask, the inspection happens no earlier than two weeks before the termination or end-of-lease date. The landlord then gives you an itemized list of proposed repairs or cleaning, and you can fix those items before you leave. Generally, the landlord can’t later deduct for repairs or cleaning that weren’t on that list, unless they were hidden by your belongings or happened after the inspection.',
  keywords: [
    'move out',
    'moving out',
    'inspection',
    'pre-move-out',
    'walk-through',
    'walkthrough',
    'protect deposit',
  ],
  workflow: 'information',
  eligibility: [
    'You rent a home in California and you or your landlord have given notice to end the tenancy (or your lease is ending).',
  ],
  exceptions: [
    'The landlord can still deduct for items that were hidden by your belongings during the inspection, or for damage that happens after it.',
    'These inspection rules don’t apply to certain evictions for unpaid rent or lease violations.',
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
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Request an initial inspection in writing',
      description:
        'Ask your landlord for an initial inspection and say you want to be present. It can happen no earlier than two weeks before the termination or end-of-lease date.',
      sourceIds: ['civ-1950.5-f1', 'civ-1950.5-f1-timing'],
    },
    {
      title: 'Get the itemized list and fix what you can',
      description:
        'After the inspection the landlord must give you an itemized statement of proposed repairs or cleaning. You can fix those items before you move out to avoid deductions.',
      sourceIds: ['civ-1950.5-f2', 'civ-1950.5-f3'],
    },
    {
      title: 'Keep the list',
      description:
        'Generally, the landlord can’t later deduct for repairs or cleaning that weren’t on that list.',
      sourceIds: ['civ-1950.5-f4'],
    },
    {
      title: 'Take your own photos',
      description:
        'Photograph or video every room when you return the keys. For tenancies beginning on or after July 1, 2025, landlords must take move-in photos. Beginning April 1, 2025, they must photograph the unit after possession is returned, before repairs or cleaning claimed against the deposit, and after that work; required photos accompany the deduction documentation, subject to statutory documentation exceptions.',
      sourceIds: [
        'civ-1950.5-h2d',
        'civ-1950.5-g1',
        'civ-1950.5-g2',
        'civ-1950.5-g2-after',
        'civ-1950.5-g2-before',
        'civ-1950.5-h4',
        'civ-1950.5-h4-waiver',
      ],
    },
  ],
  evidenceChecklist: [
    'Your written request for an initial inspection',
    'The landlord’s itemized list from the inspection',
    'Receipts for any repairs or cleaning you did',
    'Dated photos or video of every room at move-out',
    'Landlord move-in photos for tenancies beginning on or after July 1, 2025, and before-and-after deduction photos beginning April 1, 2025 (§1950.5(g), (h)(2)(D))',
    'Your forwarding address, given in writing',
  ],
  escalationResources: [agTenantsResource, smallClaimsResource],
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
  title: 'My landlord wants an excessive security deposit',
  shortDescription:
    'California generally limits newer security deposits to one month’s rent, with a small-landlord exception.',
  summary:
    'For security demanded or collected on or after July 1, 2024, Civil Code section 1950.5(c), as amended by AB 12, generally caps the total security at one month’s rent, in addition to the first month’s rent. This applies to furnished and unfurnished homes. A qualifying small landlord may demand up to two months’ rent as security: the landlord must be a natural person or an LLC whose members are all natural persons, and own no more than two residential rental properties with no more than four dwelling units offered for rent in total. Certain family trusts count under the natural-person definition. The small-landlord exception does not apply to a prospective tenant who is a service member. A tenant may not know the landlord’s full ownership structure or rental holdings; ask for clarification and have a counselor review the demand.',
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
    'You rent or are applying to rent a California home, and security was demanded or collected on or after July 1, 2024.',
  ],
  exceptions: [
    'The current subdivision does not apply to security demanded or collected before July 1, 2024; an older deposit is not automatically refundable just because it exceeds the newer cap.',
    'The two-month small-landlord cap requires both the ownership-form and total-property/unit conditions, and is unavailable for prospective service-member tenants.',
    'The statute separately permits advance payment of at least six months’ rent on a lease of at least six months, and certain mutually agreed tenant-requested alterations other than cleaning or repairs chargeable to the previous tenant. Get advice about these arrangements.',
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
      title: 'Collect the demand and payment dates',
      description:
        'Keep the listing, lease, demand for security and receipts. Identify when the deposit was demanded as well as when it was paid; the current cap excludes security demanded or collected before July 1, 2024.',
      sourceIds: ['civ-1950.5-c6'],
    },
    {
      title: 'Check the total security and any claimed exception',
      description:
        'Compare all amounts functioning as security with the rent. The usual cap is one month’s rent in addition to the first month’s rent. If the landlord claims the two-month exception, ask for the ownership form and total rental-property and unit counts. A service-member applicant should have that exception reviewed separately.',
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
      title: 'Ask for a corrected demand or an explanation',
      description:
        'Write to the landlord identifying the amount and dates and asking how the requested security fits section 1950.5(c). Bring any claimed exception or unusual advance-rent arrangement to a tenant counselor before deciding how to respond.',
      sourceIds: ['civ-1950.5-c1', 'civ-1950.5-c2', 'civ-1950.5-c3'],
    },
  ],
  evidenceChecklist: [
    'Listing and lease showing rent and every deposit or fee',
    'Dated deposit demands and payment receipts',
    'Any written explanation of the landlord’s claimed exception or ownership',
    'Any agreement for advance rent or tenant-requested alterations',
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
