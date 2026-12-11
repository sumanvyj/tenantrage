// AI-rechecked legal information; every source still requires human verification.
import type { TenantIssue } from '../types.ts';
import { pageSource, rechecked } from './sources.ts';

const harassment: TenantIssue = {
  id: 'sf-landlord-harassment',
  slug: 'landlord-harassment',
  relatedIssueIds: ['retaliation', 'sf-buyout-offer', 'lockout-or-threats'],
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'My landlord is harassing me (San Francisco)',
  shortDescription:
    'San Francisco law bans landlords from harassing tenants in bad faith—including making threats, abusing entry rights, or cutting off services.',
  summary:
    'Keep a dated log of what happens, and talk to a tenant counselor or lawyer about your options. Under San Francisco’s Rent Ordinance (S.F. Admin. Code § 37.10B), your landlord—and anyone working for them—may not harass you by doing certain listed acts in bad faith. These include cutting off required housing services, failing to make required repairs, abusing the right to enter your home, threatening physical harm, refusing to accept a lawful rent payment, or requesting information that violates your right to privacy, including your citizenship status or Social Security number. You can report harassment to the SF Rent Board. If the harassment involves cut services or missed repairs, you may also be able to ask the Rent Board for a rent reduction. A court may award damages for violations.',
  keywords: [
    'harassment',
    'harass',
    'intimidation',
    'threats',
    'pressure to move out',
    'bad faith',
    'quiet enjoyment',
    'refuses rent',
  ],
  workflow: 'information',
  eligibility: [
    'You rent your home in San Francisco.',
    'Your landlord, or someone working for them, did one of the acts listed in S.F. Admin. Code § 37.10B in bad faith.',
  ],
  exceptions: [
    'Section 37.10B does not stop a landlord from carrying out a lawful eviction through the proper legal process.',
    'The Rent Board can only grant a rent reduction for the housing-service and repair violations in § 37.10B(a)(1)–(3), not for the other harassment items.',
    'Some parts of Section 37.10B cannot be enforced. The published code’s editor’s note lists invalid parts, including (a)(7), (c)(6), and a phrase in (a). Ask a lawyer about the enforceable bad-faith standard and what remedies are available.',
  ],
  sources: [
    rechecked(
      pageSource(
        'sf-harassment-intro',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B',
        'No landlord, and no agent, contractor, subcontractor or employee of the landlord, shall do any of the following, in bad faith',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-services',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B',
        'Interrupt, terminate or fail to provide housing services required by contract or by State, County or local housing, health or safety laws;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-repairs',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B',
        'Fail to perform repairs and maintenance required by contract or by State, County or local housing, health or safety laws;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-access',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B',
        "Abuse the landlord's right of access into a rental housing unit as that right is provided by law;",
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-threats',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B',
        'Threaten the tenant, by word or gesture, with physical harm;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-rent',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B',
        "Refuse to accept or acknowledge receipt of a tenant's lawful rent payment;",
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-privacy',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B',
        "Request information that violates a tenant's right to privacy, including but not limited to residence or citizenship status or social security number.",
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-rent-board',
        'SF',
        'https://www.sf.gov/information--sec-3710b-tenant-harassment',
        'S.F. Admin. Code § 37.10B (tenant harassment), via SF Rent Board',
        'S.F. Admin. Code § 37.10B',
        'Violation of Sections 37.10B(a)(1) – (3) is a substantial and significant decrease in services as defined in Section 37.2(g) and tenants may file a petition with the Rent Board for a reduction in rent.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-eviction-ok',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B',
        'Nothing in this Section 37.10B shall be construed as to prevent the lawful eviction of a tenant by appropriate legal means.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-report-harassment',
        'SF',
        'https://www.sf.gov/report-wrongful-eviction',
        'SF Rent Board: Report a wrongful eviction',
        'S.F. Admin. Code ch. 37 (as summarized by the SF Rent Board)',
        'If the allegation involves landlord harassment as described in Section 37.10B(a)(1)–(6) and (8)–(14) of the Rent Ordinance, the Rent Board will direct the landlord to submit a written response to the Board within seven days.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-judicial-limit',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B (editor’s note)',
        'The Rent Board is precluded from making rent reductions under divisions (a)(4) through (a)(15);',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-civil',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B(c)(3)',
        'Any person, including the City, may enforce the provisions of this Section by means of a civil action.',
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
        'The trier of fact may also award punitive damages to any plaintiff, including the City, in a proper case as defined by Civil Code Section 3294.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-invalid',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B (editor’s note)',
        'Division (a)(7) is invalid in its entirety;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-invalid-fees',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B (editor’s note)',
        'Division (c)(6) is invalid in its entirety.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-invalid-standard',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B (editor’s note)',
        'the phrase "with ulterior motive or without honest intent" (in division (a)) cannot be enforced.',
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
      title: 'Keep a dated log',
      description:
        'Write down every incident with the date, time, what happened, and who saw or heard it. Save all texts, emails, letters, voicemails, photos, and videos.',
      sourceIds: ['sf-harassment-intro'],
    },
    {
      title: 'Report it to the Rent Board',
      description:
        'You can file a Report of Alleged Wrongful Eviction with the SF Rent Board. For covered harassment under Section 37.10B, the Rent Board will tell your landlord to send a written response within 7 days. Filing a report does not stop or delay a court eviction.',
      sourceIds: ['sf-report-harassment', 'sf-report-no-delay'],
    },
    {
      title: 'Ask about a rent reduction',
      description:
        'If your landlord cut off required housing services or failed to make required repairs, you may be able to file a petition with the Rent Board to lower your rent.',
      sourceIds: ['sf-harassment-rent-board'],
    },
    {
      title: 'Talk to a tenant counselor or lawyer',
      description:
        'A counselor or lawyer can help you decide your next steps. If you feel physically unsafe, call 911 right away.',
      sourceIds: ['sf-harassment-threats'],
    },
  ],
  evidenceChecklist: [
    'A dated log of each incident',
    'Texts, emails, letters, and voicemails from your landlord or people working for them',
    'Photos or video showing what happened',
    'Names and contact information of any witnesses',
  ],
  escalationResources: [
    {
      title: 'SF Rent Board: Report a wrongful eviction or harassment',
      description:
        'File a Report of Alleged Wrongful Eviction, which also covers reports of landlord harassment.',
      url: 'https://www.sf.gov/report-wrongful-eviction',
    },
    {
      title: 'SF Rent Board counseling',
      description:
        'Free general information from Rent Board counselors by phone at 415-252-4600, or in person at 25 Van Ness Avenue, Suite 700.',
      url: 'https://www.sf.gov/departments--rent-board',
    },
    {
      title: 'LawHelpCA: find free legal aid',
      description:
        'Search for free or low-cost legal aid near you. Recommended by the California Attorney General.',
      url: 'https://www.lawhelpca.org/',
    },
  ],
};

// AmLegal lists Ord. 3-26 effective 2026-02-08; the Rent Board says 02-09, so the catalog deliberately states no date.
const buyout: TenantIssue = {
  id: 'sf-buyout-offer',
  slug: 'buyout-offer',
  featured: {
    rank: 5,
    hook: 'You can turn down a buyout offer, and you can usually cancel a buyout within 45 days of signing.',
  },
  relatedIssueIds: ['eviction-notice', 'sf-landlord-harassment'],
  category: 'harassment',
  jurisdiction: 'SF',
  title: 'My landlord is offering me money to move out (San Francisco)',
  shortDescription:
    'You do not have to accept a buyout. In San Francisco, your landlord must give you a disclosure form before talks begin, and you generally have through the 45th day after all parties sign to cancel.',
  summary:
    'You can say no to a buyout offer, and you should talk to a lawyer or tenant counselor before you sign anything or move out. Under S.F. Admin. Code § 37.9E, before buyout talks begin, your landlord must give each tenant in the unit a written disclosure form from the SF Rent Board. You have the right to refuse talks or any agreement, and you may consult a lawyer first. Any buyout agreement must be in writing and cannot be signed until at least 30 days after talks start. After everyone signs, you generally have up to and including 45 days to cancel (rescind) the agreement. If you do not cancel, your landlord must file the agreement with the Rent Board between days 46 and 59 after everyone signs. If required terms or tenant initials are missing, the agreement may not be valid and you may have extra rights to cancel.',
  keywords: [
    'buyout',
    'buy out',
    'cash for keys',
    'offer money to move',
    'pay me to leave',
    'move out offer',
    'rescind',
  ],
  workflow: 'information',
  eligibility: [
    'You rent your home in San Francisco and your landlord is offering to pay you to move out.',
  ],
  exceptions: [
    'An agreement to settle an active eviction lawsuit (called an unlawful detainer case) is not a buyout agreement under this law.',
    'Certain agreements to move into a substitute unit under Planning Code § 317.2(d)(2)(D)(ii), subparagraph a., are also not covered by this law.',
    'The 45-day deadline does not always end your right to cancel. Under S.F. Admin. Code § 37.9E(f), an agreement that fails the specified requirements in subsections (f)(1)–(5) is not effective and may be canceled at any time. Ask a lawyer before assuming your time has run out.',
  ],
  sources: [
    rechecked(
      pageSource(
        'sf-buyout-disclosure',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(d)',
        'the landlord shall provide each tenant in that rental unit a written disclosure, on a form developed and authorized by the Rent Board',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-right-to-refuse',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(d)(1)',
        'A statement that the tenant has a right not to enter into a Buyout Agreement or Buyout Negotiations;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-attorney',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(d)(2)',
        'A statement that the tenant may choose to consult with an attorney before entering into a Buyout Agreement or Buyout Negotiations;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-rescind',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(d)(3)',
        'A statement that the tenant may rescind the Buyout Agreement for up to 45 days after the Buyout Agreement is fully executed;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-settlement',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(c)',
        'An agreement to settle a pending unlawful detainer action shall not be a “Buyout Agreement.”',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-harassment-buyout-threats',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480',
        'S.F. Admin. Code § 37.10B',
        'S.F. Admin. Code § 37.10B(a)(6)',
        'Attempts to coerce the tenant to vacate with offer(s) of payments to vacate which are accompanied with threats or intimidation;',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-before-talks',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(d)',
        'Prior to commencing Buyout Negotiations for a rental unit',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-rescission-rule',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(g)',
        'A tenant shall have the right to rescind a Buyout Agreement for up to and including 45 days after its execution by all parties.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-rescission-method',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(g)',
        'hand deliver, email, or place in the mail a statement to the landlord indicating that the tenant has rescinded the Buyout Agreement.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-filing',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(h)',
        'no sooner than the 46th day after the Buyout Agreement is executed by all parties, and no later than 59 days after the agreement is executed by all parties.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-rescinded-filing',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(h)',
        'Buyout Agreements rescinded under subsection (g) need not be filed with the Rent Board.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-writing-wait',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(f)(1)',
        'Be in writing. The Agreement may be executed no sooner than 30 days after Buyout Negotiations commenced.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-defective',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(f)',
        'A Buyout Agreement that does not satisfy all the requirements of subsections (f)(1)-(5) shall not be effective and may be rescinded by the tenant at any time.',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-initials',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(f)',
        'A Buyout Agreement that does not include the initials of each tenant',
      ),
      '2026-12-08',
    ),
    rechecked(
      pageSource(
        'sf-buyout-substitute-unit',
        'SF',
        'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
        'S.F. Admin. Code § 37.9E',
        'S.F. Admin. Code § 37.9E(c)',
        'An agreement for a tenant to move into a substitute unit under Planning Code Section 317.2(d)(2)(D)(ii), subparagraph a., also shall not be a “Buyout Agreement.”',
      ),
      '2026-12-08',
    ),
  ],
  questions: [],
  eligibilityRules: [],
  actionSteps: [
    {
      title: 'Know that you can say no',
      description:
        'You do not have to talk about a buyout, and you do not have to sign any buyout agreement.',
      sourceIds: ['sf-buyout-right-to-refuse'],
    },
    {
      title: 'Ask for the Rent Board disclosure form',
      description:
        'Before buyout talks start, your landlord must give each tenant in your unit a written disclosure form from the SF Rent Board.',
      sourceIds: ['sf-buyout-disclosure', 'sf-buyout-before-talks'],
    },
    {
      title: 'Talk to a lawyer or counselor before signing',
      description:
        'You have the right to talk to a lawyer or tenant counselor first. Giving up a rent-controlled home is hard to undo.',
      sourceIds: ['sf-buyout-attorney'],
    },
    {
      title: 'Check the waiting period and filing rules',
      description:
        'Any buyout agreement must be in writing and cannot be signed sooner than 30 days after talks begin. If you do not cancel, your landlord must file the agreement with the Rent Board between days 46 and 59 after everyone signs. Canceled agreements do not need to be filed. You can ask the Rent Board about filing records.',
      sourceIds: [
        'sf-buyout-writing-wait',
        'sf-buyout-filing',
        'sf-buyout-rescinded-filing',
      ],
    },
    {
      title: 'Act fast if you want to cancel',
      description:
        'You normally have up to and including 45 days after everyone signs to cancel (rescind). Within that period, hand-deliver, email, or mail a statement to your landlord saying you have canceled (rescinded) the buyout agreement, and keep proof. Ask a lawyer promptly about defective agreements and any additional rights.',
      sourceIds: [
        'sf-buyout-rescission-rule',
        'sf-buyout-rescission-method',
        'sf-buyout-defective',
      ],
    },
    {
      title: 'Report threats or pressure',
      description:
        'If your landlord tries to force you out using buyout offers along with threats or intimidation, that can be unlawful harassment. You can report it to the Rent Board.',
      sourceIds: ['sf-harassment-buyout-threats'],
    },
  ],
  evidenceChecklist: [
    'The Rent Board disclosure form, if your landlord gave you one, and the date you got it',
    'Every written buyout offer and message about the buyout',
    'The date any agreement was signed, and proof of any cancellation notice you sent',
  ],
  escalationResources: [
    {
      title: 'S.F. Admin. Code § 37.9E: Tenant buyout agreements',
      description:
        'Read the full San Francisco buyout law on American Legal Publishing.',
      url: 'https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496',
    },
    {
      title: 'SF Rent Board counseling',
      description:
        'Free general information from Rent Board counselors by phone at 415-252-4600, or in person at 25 Van Ness Avenue, Suite 700.',
      url: 'https://www.sf.gov/departments--rent-board',
    },
    {
      title: 'SF Rent Board: Report a wrongful eviction or harassment',
      description:
        'File a Report of Alleged Wrongful Eviction, which also covers reports of landlord harassment.',
      url: 'https://www.sf.gov/report-wrongful-eviction',
    },
  ],
};

export const harassmentIssues: TenantIssue[] = [harassment, buyout];
