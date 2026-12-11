import type { LegalSource, TenantIssue } from '../types.ts';

const CHECKED_ON = '2026-12-08';
const PETITION_PAGE =
  'https://sf.gov/request-rent-reduction-decreased-housing-services';
const HOUSING_SERVICES_PAGE = 'https://sf.gov/information/housing-services';

const source = (
  id: string,
  url: string,
  title: string,
  quote: string,
): LegalSource => ({
  id,
  title,
  citation:
    'S.F. Admin. Code ch. 37 and Rent Board Rules § 10.10 (as summarized by the SF Rent Board)',
  url,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const SEC_37_2_URL =
  'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-15949';

const ordinance = (
  id: string,
  section: string,
  quote: string,
): LegalSource => ({
  id,
  title: 'S.F. Administrative Code § 37.2 (Rent Ordinance definitions)',
  citation: `S.F. Admin. Code § ${section}`,
  url: SEC_37_2_URL,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const RULES_PART_X_URL =
  'https://www.sf.gov/reports--august-2024--rent-board-rules-and-regulations-part-x-tenant-petition-arbitration';

const rule10_10 = (id: string, sub: string, quote: string): LegalSource => ({
  id,
  title: 'SF Rent Board Rules and Regulations § 10.10 (Decrease in Services)',
  citation: `S.F. Rent Bd. Rules & Regs. § 10.10${sub}`,
  url: RULES_PART_X_URL,
  jurisdiction: 'SF',
  checkedOn: CHECKED_ON,
  verifiedBy: 'ai-only',
  quote,
});

const sources: LegalSource[] = [
  {
    id: 'sf-admin-37.8-services',
    title: 'S.F. Administrative Code § 37.8 (Tenant arbitration)',
    citation: 'S.F. Admin. Code § 37.8(b)(2)(A)',
    url: 'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16194',
    jurisdiction: 'SF',
    checkedOn: CHECKED_ON,
    verifiedBy: 'ai-only',
    quote:
      'may request arbitration hearings where a landlord has substantially decreased services without a corresponding reduction in rent',
  },
  ordinance(
    'sf-admin-37.2r-seismic',
    '37.2(r)',
    'For such temporary severance of one or more of the specified housing services due to mandatory seismic work required by Building Code Chapter 34B, tenants will not be entitled to a reduction in rent',
  ),
  rule10_10(
    'sf-rules-10.10a',
    '(a)',
    'substantially decreased housing services, including any service added after commencement of the tenancy and for which additional consideration was paid when it was provided',
  ),
  rule10_10(
    'sf-rules-10.10a-expected',
    '(a)',
    '(2) failed to provide housing services reasonably expected under the circumstances, or (3) failed to provide a housing service verifiably promised by the landlord prior to commencement of the tenancy.',
  ),
  rule10_10(
    'sf-rules-10.10b',
    '(b)',
    'The petition shall be accompanied by a statement setting forth the nature and value of the service for which the decrease is being sought, and the date the decrease began and ended, if applicable.',
  ),
  rule10_10(
    'sf-rules-10.10c',
    '(c)',
    "No rent decrease as requested in the tenant's petition will be allowed prior to one year preceding the filing of the petition except where one or more of the following is found:",
  ),
  rule10_10(
    'sf-rules-10.10d',
    '(d)(1)',
    "Actual notice occurs when the tenant or any reliable person or entity informs the landlord, or the landlord's agents, orally or in writing, of a decrease in housing services",
  ),
  ordinance(
    'sf-admin-37.2g',
    '37.2(g)',
    'Services provided by the landlord connected with the use or occupancy of a rental unit including, but not limited to:',
  ),
  ordinance(
    'sf-admin-37.2r-offset',
    '37.2(r)',
    'Any severance, substantial reduction, or removal of a housing service, even if permitted under Section 37.9(a), shall be offset by a corresponding reduction in rent.',
  ),
  ordinance(
    'sf-admin-37.2r-severance',
    '37.2(r)',
    'supplied in connection with the use or occupancy of a unit, may not be severed from the tenancy by the landlord without just cause as required by Section 37.9(a).',
  ),
  ordinance(
    'sf-admin-37.2r-petition',
    '37.2(r)',
    'Either a landlord or a tenant may file a petition with the Rent Board to determine the amount of the rent reduction.',
  ),
  source(
    'sf-housing-services-definition',
    HOUSING_SERVICES_PAGE,
    'SF Rent Board: Housing services',
    'A housing service is any service related to the use or occupancy of a rental unit',
  ),
  source(
    'sf-decrease-petition-overview',
    PETITION_PAGE,
    'SF Rent Board: Request a rent reduction for decreased housing services',
    "the landlord has substantially decreased a housing service without reducing the tenant's rent.",
  ),
  source(
    'sf-decrease-petition-coverage',
    PETITION_PAGE,
    'SF Rent Board: Request a rent reduction for decreased housing services',
    'This petition is only available for tenants in a rent controlled unit.',
  ),
  source(
    'sf-decrease-petition-one-year',
    PETITION_PAGE,
    'SF Rent Board: Request a rent reduction for decreased housing services',
    'Rent reductions are limited to the one-year period before the petition is filed',
  ),
  source(
    'sf-decrease-petition-no-restoration',
    PETITION_PAGE,
    'SF Rent Board: Request a rent reduction for decreased housing services',
    'The Rent Board has no authority to compel the landlord to restore the service, but can only order a rent reduction for the loss of the housing service.',
  ),
  source(
    'sf-tenant-petitions-fee',
    'https://www.sf.gov/tenant-petitions',
    'SF Rent Board: Tenant petitions',
    'There is no charge for filing the petition.',
  ),
];

const decreasedHousingServices: TenantIssue = {
  id: 'decreased-housing-services',
  featured: {
    rank: 3,
    hook: 'In a rent-controlled unit, losing parking, laundry or storage may get your rent lowered.',
  },
  relatedIssueIds: ['repairs-not-made', 'sf-landlord-harassment'],
  category: 'housing-services',
  jurisdiction: 'SF',
  title: 'My landlord took away parking, laundry, storage or another service',
  shortDescription:
    'You may be able to ask the Rent Board to lower your rent if your landlord removes or cuts back a service that came with your unit.',
  summary:
    'If your landlord cuts back or takes away a service without lowering your rent, you may be able to file a free petition (a formal request) with the San Francisco Rent Board to lower your rent. Under the San Francisco Rent Ordinance, “housing services” are services connected with your unit—such as parking, laundry, heat, an elevator, repairs, or furnishings. When a landlord substantially reduces or removes a housing service, the law generally requires a matching rent reduction. Special rules apply if the loss is temporary during mandatory seismic (earthquake) work. Only tenants in rent-controlled units can file this petition. The Rent Board cannot force your landlord to bring the service back; it can only order a rent reduction. Reductions usually cover only the year before you file. Whether you qualify depends on your unit and the facts, so this guide does not assume you do.',
  keywords: [
    'housing services',
    'decreased services',
    'parking',
    'garage',
    'laundry',
    'storage',
    'gym',
    'amenity',
    'removed',
    'rent reduction',
    'rent board petition',
    '10.10',
  ],
  workflow: 'guided',
  eligibility: [
    'You live in a rent-controlled unit in San Francisco.',
    'The service was provided when your tenancy began, was verifiably promised before your tenancy began, is reasonably expected (like heat or water), or was added later and you paid extra for it.',
    'Your landlord substantially cut back or removed the service without lowering your rent.',
  ],
  exceptions: [
    'Most newer units and many government-regulated units are not covered by this petition. Coverage depends on your unit and housing program, so ask the Rent Board instead of assuming all affordable housing is excluded.',
    'Rent reductions usually go back only one year before you file your petition. Longer reductions apply only if there are extraordinary circumstances or your landlord had long-term notice of the problem.',
    'If a service was added after you moved in and you did not pay extra for it, it needs individual review. A counselor can help check whether it was promised or reasonably expected.',
    'If a service is temporarily cut off for mandatory seismic (earthquake) work, different rules under Chapter 65A may require payment or a replacement service instead of a rent reduction. Ask a tenant counselor to review your situation.',
    'The Rent Board can order a rent reduction, but it cannot force your landlord to bring the service back.',
  ],
  sources,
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
      id: 'serviceType',
      label: 'Which service did your landlord take away or cut back?',
      type: 'select',
      options: [
        { label: 'Parking', value: 'parking' },
        { label: 'Laundry', value: 'laundry' },
        { label: 'Storage', value: 'storage' },
        // Values are printed in the letter, so they read as plain words.
        { label: 'Gym or other shared space', value: 'shared space' },
        { label: 'Something else', value: 'other' },
      ],
      required: true,
    },
    {
      id: 'serviceDescription',
      label: 'Describe the service and what changed',
      helpText:
        'For example: “My assigned garage space was taken away” or “The laundry room has been closed.”',
      type: 'text',
    },
    {
      id: 'rentControlled',
      label: 'Is your unit covered by San Francisco rent control?',
      helpText:
        'Most units built after June 13, 1979, and some government-regulated housing are not covered by this petition. Coverage rules have exceptions, so if you are not sure, a tenant counselor or the Rent Board can help you check.',
      type: 'select',
      options: [
        { label: 'Yes', value: 'yes' },
        { label: 'No', value: 'no' },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'includedAtStart',
      label: 'How did this service become part of your rental?',
      helpText:
        'A service counts if it came with your unit, was promised in a way you can prove before you moved in, is reasonably expected (like heat or water), or was added later and you paid extra for it.',
      type: 'select',
      options: [
        { label: 'It is in my lease', value: 'in-lease' },
        {
          label: 'It was provided or promised before I moved in',
          value: 'provided',
        },
        {
          label: 'It is reasonably expected (like heat, water, or an elevator)',
          value: 'expected',
        },
        {
          label: 'It was added later and I pay extra for it',
          value: 'added-paid',
        },
        {
          label: 'It was added later at no extra cost',
          value: 'no',
        },
      ],
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'substantialLoss',
      label: 'Was the loss substantial?',
      helpText:
        'Think about how long the loss lasted and how much it affects your daily life. The Rent Board decides whether a cutback is substantial (big enough to qualify).',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'rentReduced',
      label: 'Did your landlord lower your rent to make up for the loss?',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'seismicWork',
      label:
        'Is the service cut off only for a time because of mandatory seismic (earthquake) work required by Building Code Chapter 34B?',
      helpText:
        'Different rules apply to a temporary loss during this required work. If you are not sure, a tenant counselor or the Rent Board can help you check.',
      type: 'boolean',
      allowUnsure: true,
      affectsEligibility: true,
    },
    {
      id: 'lossDate',
      label: 'When did you lose the service (or when was it cut back)?',
      type: 'date',
    },
  ],
  eligibilityRules: [
    {
      conditions: [
        { questionId: 'substantialLoss', operator: 'eq', value: false },
      ],
      outcome: 'uncertain',
      explanation:
        'Under Rent Board Rule 10.10, the loss of a service must be substantial. A tenant counselor can help you look at how long it lasted and how it affects you.',
    },
    {
      conditions: [
        { questionId: 'rentControlled', operator: 'eq', value: 'no' },
      ],
      outcome: 'exception',
      explanation:
        'Only tenants in rent-controlled units can file this Rent Board petition.',
    },
    {
      conditions: [{ questionId: 'seismicWork', operator: 'eq', value: true }],
      outcome: 'exception',
      explanation:
        'S.F. Administrative Code § 37.2(r) says tenants are not entitled to a rent reduction for a temporary loss of certain housing services during mandatory seismic work required by Building Code Chapter 34B. Ask a tenant counselor or the Rent Board to check whether this applies to your service and what other rules may help.',
    },
    {
      conditions: [{ questionId: 'rentReduced', operator: 'eq', value: true }],
      outcome: 'uncertain',
      explanation:
        'Your landlord lowered your rent. Before deciding whether to file a petition, ask a tenant counselor if the reduction matches the value of the lost service.',
    },
    {
      conditions: [
        { questionId: 'includedAtStart', operator: 'eq', value: 'no' },
      ],
      outcome: 'uncertain',
      explanation:
        'Rent Board Rule 10.10 specifically covers services added later if you paid extra for them. If you did not pay extra, ask a tenant counselor to check whether the service was promised or reasonably expected.',
    },
    {
      conditions: [
        { questionId: 'rentControlled', operator: 'eq', value: 'yes' },
        { questionId: 'includedAtStart', operator: 'neq', value: 'no' },
        { questionId: 'rentReduced', operator: 'eq', value: false },
        { questionId: 'substantialLoss', operator: 'eq', value: true },
        { questionId: 'seismicWork', operator: 'eq', value: false },
      ],
      outcome: 'possible',
      explanation:
        'Your unit is rent-controlled, the service was part of your rental, and your landlord did not lower your rent. The Rent Board makes the final decision on whether the loss is substantial.',
    },
  ],
  actionSteps: [
    {
      title: 'Document the loss',
      description:
        'Write down what the service was, when it stopped or changed, and how it affects you. Take photos or videos—for example, a locked laundry room or a parking space given to someone else.',
      sourceIds: ['sf-admin-37.2g', 'sf-housing-services-definition'],
    },
    {
      title: 'Tell your landlord in writing',
      description:
        'Write to your landlord asking them to bring the service back or lower your rent, and keep a copy. Rent Board Rule 10.10 does not state a separate requirement that you personally notify your landlord before filing. Notice can come from you or another reliable source (in writing or out loud), and constructive notice—where the law treats the landlord as already on notice—may also matter. Keep proof of notice: rent reductions normally go back only one year before you file, and long-term notice to your landlord is one of the exceptions.',
      sourceIds: [
        'sf-admin-37.2r-offset',
        'sf-rules-10.10c',
        'sf-rules-10.10d',
      ],
      when: [
        { questionId: 'rentControlled', operator: 'neq', value: 'no' },
        { questionId: 'seismicWork', operator: 'neq', value: true },
      ],
    },
    {
      title: 'File a free decrease-in-services petition',
      description:
        'If your unit is rent-controlled, the loss is substantial, and your landlord does not bring the service back or lower your rent, you can file a Tenant Petition with the Rent Board (Form 516A, plus Form A to list each lost service). Filing is free. Include a statement describing each service, what you believe it is worth, and the date the loss started (and ended, if it has). Your case usually goes to mediation (a meeting to try to settle) first, and then to an arbitration hearing if needed.',
      sourceIds: [
        'sf-rules-10.10a',
        'sf-rules-10.10b',
        'sf-admin-37.8-services',
        'sf-admin-37.2r-petition',
        'sf-decrease-petition-overview',
        'sf-tenant-petitions-fee',
      ],
      when: [
        { questionId: 'rentControlled', operator: 'eq', value: 'yes' },
        { questionId: 'rentReduced', operator: 'eq', value: false },
        { questionId: 'includedAtStart', operator: 'neq', value: 'no' },
        { questionId: 'substantialLoss', operator: 'eq', value: true },
        { questionId: 'seismicWork', operator: 'eq', value: false },
      ],
    },
    {
      title: 'Don’t wait too long to file',
      description:
        'Rent reductions usually cover only the one year before you file your petition. Longer reductions apply only if your landlord had long-term notice of the problem or there are extraordinary circumstances.',
      sourceIds: ['sf-rules-10.10c', 'sf-decrease-petition-one-year'],
      when: [{ questionId: 'rentControlled', operator: 'eq', value: 'yes' }],
    },
    {
      title: 'Check special rules with a counselor',
      description:
        'If you lost a service temporarily because of mandatory seismic (earthquake) work, a different process may apply for payment or a replacement service. Ask the Rent Board or a tenant counselor to review the work and whether your unit is covered.',
      sourceIds: ['sf-admin-37.2r-seismic', 'sf-decrease-petition-coverage'],
    },
    {
      title: 'Know what the Rent Board can order',
      description:
        'The Rent Board can order a rent reduction for the lost service, but it cannot force your landlord to bring the service back.',
      sourceIds: ['sf-decrease-petition-no-restoration'],
    },
  ],
  evidenceChecklist: [
    'Your lease, or anything showing the service was included or promised when you moved in (such as ads, emails, or house rules)',
    'Photos or videos showing the service before and after the change',
    'Any notices or messages from your landlord about the change',
    'Copies of your dated written requests to your landlord',
    'Rent receipts or bank records showing your rent stayed the same',
  ],
  letterTemplate: [
    '{{today}}',
    '',
    'To: {{landlordName}}',
    'Re: Decrease in housing services at {{unitAddress}}',
    '',
    'Dear {{landlordName}},',
    '',
    'I am writing about a housing service at {{unitAddress}} that I understand was part of my rental and has been removed or reduced.',
    '',
    'Service: {{serviceType}}',
    'What changed: {{serviceDescription}}',
    '',
    'This change started on or about {{lossDate}}. I would like to discuss restoring the service or adjusting the rent to reflect this change.',
    '',
    'Please restore this service. If you do not plan to restore it, please let me know in writing what rent reduction you propose.',
    '',
    'Under San Francisco Administrative Code § 37.2(r), a substantial reduction or removal of a housing service generally calls for a matching rent reduction, subject to coverage and special rules such as temporary changes during mandatory seismic work. I would prefer to resolve this directly with you.',
    '',
    'Please reply within 14 days of this letter. This is a requested response date, not a legal deadline.',
    '',
    'Sincerely,',
    '{{tenantName}}',
  ].join('\n'),
  escalationResources: [
    {
      title:
        'SF Rent Board: Request a rent reduction for decreased housing services',
      description:
        'Learn how to file a decrease-in-services petition (Form 516A), what to include, and what happens at mediation and arbitration.',
      url: PETITION_PAGE,
    },
    {
      title: 'SF Rent Board: Housing services',
      description:
        'See what counts as a housing service under the San Francisco Rent Ordinance.',
      url: HOUSING_SERVICES_PAGE,
    },
    {
      title: 'SF Rent Board: Tenant petitions',
      description: 'See all types of tenant petitions and how to file them.',
      url: 'https://www.sf.gov/tenant-petitions',
    },
  ],
};

export const housingServicesIssues: TenantIssue[] = [decreasedHousingServices];
