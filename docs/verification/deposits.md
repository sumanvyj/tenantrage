# Deposits verification — 2026-12-08

AI-assisted review only. Every current source remains `verifiedBy: 'ai-only'` and is dated `2026-12-08`; no human approval is implied. Only `packages/shared/src/catalog/deposits.ts` and this report were changed. No existing issue in this file has translations, so there are no translations here to mark stale.

## Fetch method and current law

- Read `docs/methodology.md` and all of Task B, including the primary-text legal checks, before editing.
- Leginfo returned HTTP 403 through direct HTTP and failed through web fetch. Orca's embedded browser successfully loaded the exact catalog URL, and its rendered full text was extracted and read. The current section footer says: “Amended by Stats. 2025, Ch. 340, Sec. 1. (AB 414) Effective January 1, 2026.” No later or future-operative version was displayed.
- American Legal's chapter index loaded through web fetch but contains only section links. Followed and fetched §§49.1, 49.2 and 49.4. Also read the chapter text in Orca's browser, under the displayed 2026 S-97 current edition. The §49.2 and §49.4 sources now link directly to the relevant sections. American Legal's disclaimer about consulting the official printed code remains relevant to human sign-off.
- SF.gov's web-tool response was a bot challenge; direct HTTP successfully returned the complete rendered-content HTML. Direct HTTP also loaded the AG and California Courts pages. Scripts were excluded for the Courts quote check. All original source URLs were fetched, including the removed Rent Board fee source. There are no unresolved fetch failures.
- Compared every current quote with the fetched page text, normalizing nonbreaking spaces to spaces. All 62 unique current excerpts match exactly, contain fewer than 40 words, and retain source punctuation and typos. Source rows repeat where an excerpt is used by multiple issues; the counts below deduplicate by source id across current and removed sources.

## Legal findings and changes

- **Return deadline:** §1950.5(h)(1) runs from when the tenant **has vacated the premises**, not automatically the lease end date or the date the landlord finishes work. Intake still asks the combined move-out/key-return date, with help for differing dates. Section (h)(1)(A)(i) permits personal delivery or a first-class, postage-prepaid mailed check, subject to the other return rules; receipt by day 21 is not itself the test for a mailed check. Added postmark/envelope evidence, a mailing qualification in the rules, and a request for the date/method of any prior return. The app does not adjudicate proof of mailing.
- **Current 2026 refund methods:** AB 414's electronic-payment and multiple-adult-tenant provisions are in the fetched statute. The return guidance describes the electronic designation/written agreement route and flags the multi-tenant rules, without trying to resolve every allocation scenario. The letter asks to confirm the authorized method instead of directing every landlord to mail a check.
- **AB 2801:** §1950.5(g)(1) requires move-in photos for tenancies beginning on or after July 1, 2025. Section (g)(2), beginning April 1, 2025, requires photos after possession is returned and before repairs/cleaning claimed against the deposit, and after that work. Section (h)(2)(D) requires those photos with deduction documentation, subject to the documentation exceptions in (h)(4) and tenant request in (h)(5). Added primary excerpts, the dated checklist item in the return issue, and sources, action text and evidence in the inspection issue.
- **AB 12 / excessive security:** Current §1950.5(c)(1) caps security at one month's rent, in addition to the first month's rent, subject to the stated exceptions. Section (c)(6) excludes security demanded or collected before July 1, 2024. Section (c)(5) allows up to two months for a natural-person landlord or LLC entirely of natural persons that owns at most two residential rental properties with at most four offered dwelling units collectively; qualifying family trusts are addressed in (c)(5)(C). This small-landlord exception is unavailable for prospective service-member tenants. Added `deposit-too-high` to the existing export. It is informational because the landlord's ownership form and full portfolio may be unknown to a tenant. Included the advance-rent and tenant-requested-alteration exceptions rather than infer a violation solely from a deposit amount.
- **Chapter 49:** Read §49.2(a) itself: the deposit must have been held **at least one year**, and rent assisted or subsidized by **any government unit, agency or authority** is excepted. Replaced the fixed 364/365-day rules with an eligibility question about a full calendar year, retaining the deposit date for the letter and annual-due-date explanation. Added SF location intake and gating; the return workflow also now asks California location rather than assuming it. Section (b) requires payment or rent credit on the annual due date (with the pre-September 1983 special history noted); section (c) covers unpaid accrued/pro-rated interest within two weeks after vacating after a qualifying holding period, but allows specified retention if the deposit is insufficient. Section (e) supports authorized fee reimbursement. No interest calculator was added.

## Claims removed or softened

- Narrowed the nonrefundable short description to security rather than all fees; a fee that does not function as security is not decided by this entry.
- Removed the hardcoded 4.2% March 2026–February 2027 figure and “amount is often small” from the interest summary. The fetched Rent Board page confirms the rate, but an accounting request does not need a transient rate or an assumption about the tenant's money.
- Replaced the blanket “for rent-controlled units” / “50% of the annual Rent Board fee” statement with authorized fee reimbursement under §49.2(e). Coverage and reimbursement details refer onward to §37A.6 and should not be inferred from rent control alone. The old agency quote was fetched and matched, but exceeded the requested excerpt length and is no longer a source.
- Qualified the move-out interest sentence with the one-year holding requirement and permitted retention when the deposit is insufficient. Gated accounting/escalation/final-interest steps against known SF-location, subsidy and holding-period exceptions.
- Removed the automatic equivalence of 365 elapsed days with a full calendar year. Leap years can change the anniversary; the engine lacks a calendar-year comparison operator. The new explicit question allows “Not sure” and does not assume coverage.
- Softened receipt language that implied every deduction above $125 always needs a third-party receipt. The statute distinguishes landlord/employee labor, outside work, supplies, permitted waivers and good-faith estimates. Added the 14-day request response measured from landlord receipt and the separate estimate follow-up measured from repair completion/document receipt.
- Softened any implication that nonreceipt on day 21 proves breach, and the return letter's assertion that the tenant has received neither a full deposit nor a statement. The neutral letter now fits partial refunds and statements as well as missing mail.
- Corrected the inspection timing to the termination/end-of-lease date rather than loosely calling it two weeks before physical move-out. Kept the hidden-defect, later-damage and specified termination exceptions, and added primary support for the opportunity to cure and exceptions.
- Shortened the carpet-cleaning and inspection-timing quotes without changing their wording. Split longer Chapter 49 statements into short excerpts and corrected their URLs.

## Source audit

Unique source-id totals (including the removed historical id): **2 fixed quote, 56 matched, 1 removed, 4 replaced, 0 could not fetch.**

| Issue id                        | Source id                                | URL                                                                                               | Status      | Note                                                                                                            |
| ------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------- |
| deposit-not-returned            | civ-1950.5-h1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | civ-1950.5-h1-statement                  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-e1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-b2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-b4                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-b1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-b3                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-h4                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-h3                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-h4-waiver                     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-h3-followup                   | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-h1-mail                       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-h1-electronic                 | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-h5-response                   | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-g1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-g2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-g2-after                      | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-g2-before                     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-not-returned            | civ-1950.5-e2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | civ-1950.5-h5                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | civ-1950.5-h2d                           | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | civ-1950.5-h6                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | civ-1950.5-m                             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | civ-1950.5-p                             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | civ-1950.5-o                             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | oag-tenants-deposits                     | https://oag.ca.gov/tenants                                                                        | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | oag-tenants-wear-and-tear                | https://oag.ca.gov/tenants                                                                        | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-not-returned            | courts-small-claims                      | https://selfhelp.courts.ca.gov/small-claims-california                                            | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-interest-unpaid         | sf-admin-49.2a                           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277                   | replaced    | Chapter index replaced with section containing the quote. Shortened excerpt below 40 words.                     |
| deposit-interest-unpaid         | sf-admin-49.2a-subsidy                   | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277                   | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-interest-unpaid         | sf-admin-49.2b-annual                    | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277                   | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-interest-unpaid         | sf-admin-49.2c-retain                    | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277                   | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-interest-unpaid         | sf-admin-49.2f                           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277                   | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-interest-unpaid         | sf-admin-49.2b                           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277                   | replaced    | Chapter index replaced with section containing the quote.                                                       |
| deposit-interest-unpaid         | sf-admin-49.2c                           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277                   | replaced    | Chapter index replaced with section containing the quote.                                                       |
| deposit-interest-unpaid         | sf-admin-49.4                            | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18293                   | replaced    | Chapter index replaced with section containing the quote.                                                       |
| deposit-interest-unpaid         | sf-admin-49.2e                           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-18277                   | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-interest-unpaid         | sf-rentboard-deposit-interest            | https://www.sf.gov/reports--security-deposits/                                                    | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-interest-unpaid         | sf-rentboard-deposit-interest-subsidized | https://www.sf.gov/reports--security-deposits/                                                    | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-interest-unpaid         | sf-rentboard-deposit-interest-move-out   | https://www.sf.gov/reports--security-deposits/                                                    | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-interest-unpaid         | sf-rentboard-deposit-interest-disputes   | https://www.sf.gov/reports--security-deposits/                                                    | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-nonrefundable           | civ-1950.5-n                             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-nonrefundable           | civ-1950.5-b                             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-nonrefundable           | oag-deposit-names                        | https://oag.ca.gov/tenants                                                                        | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-nonrefundable           | civ-1950.5-h1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-nonrefundable           | civ-1950.5-h1-statement                  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-nonrefundable           | civ-1950.5-e1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-nonrefundable           | civ-1950.5-b2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-nonrefundable           | civ-1950.5-b4                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-nonrefundable           | civ-1950.5-b1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-nonrefundable           | civ-1950.5-b3                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-nonrefundable           | civ-1950.5-h1-mail                       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-e2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-unfair-deductions       | civ-1950.5-e2c                           | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | fixed quote | Shortened verbatim excerpt below 40 words.                                                                      |
| deposit-unfair-deductions       | civ-1950.5-e1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-b2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-b4                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-b1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-b3                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-h4                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-h3                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-h4-waiver                     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-h3-followup                   | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-h5-response                   | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-unfair-deductions       | civ-1950.5-h5                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-unfair-deductions       | civ-1950.5-h2d                           | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-unfair-deductions       | civ-1950.5-m                             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-unfair-deductions       | civ-1950.5-o                             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-pre-move-out-inspection | civ-1950.5-f1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-pre-move-out-inspection | civ-1950.5-f1-timing                     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | fixed quote | Shortened verbatim excerpt below 40 words.                                                                      |
| deposit-pre-move-out-inspection | civ-1950.5-f2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-pre-move-out-inspection | civ-1950.5-f4                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-pre-move-out-inspection | civ-1950.5-f3                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-f7                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-f6                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-h4                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-h4-waiver                     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-g1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-g2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-g2-after                      | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-g2-before                     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-pre-move-out-inspection | civ-1950.5-h2d                           | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-too-high                | civ-1950.5-c1                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c1-first-month                | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c5-cap                        | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c5-owner                      | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c5-units                      | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c5-service                    | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c6                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c2                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c3                            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-c5-trust                      | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Added primary excerpt; exact match confirmed.                                                                   |
| deposit-too-high                | civ-1950.5-b                             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5 | matched     | Quote confirmed against fetched text.                                                                           |
| deposit-interest-unpaid         | sf-rentboard-deposit-interest-fee        | https://www.sf.gov/reports--security-deposits/                                                    | removed     | Fetched and matched; replaced agency fee-percentage excerpt with primary §49.2(e), under new id sf-admin-49.2e. |

## Open questions for a person

- Confirm the printed/current SF ordinance agrees with American Legal, particularly subsidy classifications that a tenant may not understand. The workflow intentionally sends an unsure answer to more information.
- Review dates when physical vacancy, key return and lease termination differ, and disputed mailing/postmarks. The catalog does not decide possession or mailing evidence disputes.
- Review AB 414 for electronically paid tenancies, successor landlords, multiple adult tenants and §1946.7 departures before applying the general refund-method guidance to an individual case.
- Review qualifying family trusts, service-member status, security demanded before but paid after July 1, 2024, and unusual advance-rent/alteration arrangements before treating a demand as over the cap. The informational workflow makes no automatic cap determination.
- Confirm the exact fee reimbursement allowed by §37A.6 for the unit/year, and any interest-retention claim under §49.2(c). No fee amount, interest amount or calculator is produced.
- Review unusually old tenancies (including the pre-2003 cleaning provision and pre-September 1983 interest history), permitted documentation waivers, and whether a particular termination falls within CCP §1161(2), (3) or (4). The catalog does not classify eviction papers.

## Validation

- Every current unique quote was checked programmatically against the successfully fetched text; 62/62 matched, all under 40 words, with the required date and AI-only status.
- Direct engine checks passed: return at 3, 21 and 22 days; full refund; unsure date; SF coverage, subsidy and full-calendar-year exceptions; unsure eligibility answers; interest accounting for a qualifying tenant; no demand/escalation/final-interest steps for known interest exceptions.
- Both guided letters were rendered with full answers and with missing answers. No raw template delimiters remained; missing fields stayed labeled placeholders. The letters request an accounting or refund without declaring bad faith or demanding penalties.
- Task H scenarios 1 and 3 were exercised for this slice. Scenario 2 concerns another worker's housing-services file and was not changed here.
- Final `pnpm typecheck`: passed for both packages. Final `pnpm test`: passed (36 shared tests and 48 web tests; web results replayed from Turbo cache). Existing React act-environment warnings were present in the replayed web output. Final `pnpm exec prettier --check .`: passed for the entire repository. `git diff --check`: passed.

## Checking checklist (methodology §4)

Complete this checklist **separately for each** of: `deposit-not-returned`, `deposit-interest-unpaid`, `deposit-nonrefundable`, `deposit-unfair-deductions`, `deposit-pre-move-out-inspection`, `deposit-too-high`. Use the issue's source rows above as the source inventory; do not flip unrelated issues or shared helpers globally.

### deposit-not-returned

- [ ] Open every source URL in a browser. It loads, is an official government page, and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true`.
- [ ] Render the letter in the app with a full set of answers and with missing answers. It reads as calm, factual and polite, and leaves no unexplained placeholders (mark not applicable for informational issues).
- [ ] Run the three Task H scenarios and the date boundaries (e.g. exactly 21 vs 22 days).
- [ ] `pnpm test` passes.

### deposit-interest-unpaid

- [ ] Open every source URL in a browser. It loads, is an official government page, and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true`.
- [ ] Render the letter in the app with a full set of answers and with missing answers. It reads as calm, factual and polite, and leaves no unexplained placeholders (mark not applicable for informational issues).
- [ ] Run the three Task H scenarios and the date boundaries (e.g. exactly 21 vs 22 days).
- [ ] `pnpm test` passes.

### deposit-nonrefundable

- [ ] Open every source URL in a browser. It loads, is an official government page, and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true`.
- [ ] Render the letter in the app with a full set of answers and with missing answers. It reads as calm, factual and polite, and leaves no unexplained placeholders (mark not applicable for informational issues).
- [ ] Run the three Task H scenarios and the date boundaries (e.g. exactly 21 vs 22 days).
- [ ] `pnpm test` passes.

### deposit-unfair-deductions

- [ ] Open every source URL in a browser. It loads, is an official government page, and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true`.
- [ ] Render the letter in the app with a full set of answers and with missing answers. It reads as calm, factual and polite, and leaves no unexplained placeholders (mark not applicable for informational issues).
- [ ] Run the three Task H scenarios and the date boundaries (e.g. exactly 21 vs 22 days).
- [ ] `pnpm test` passes.

### deposit-pre-move-out-inspection

- [ ] Open every source URL in a browser. It loads, is an official government page, and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true`.
- [ ] Render the letter in the app with a full set of answers and with missing answers. It reads as calm, factual and polite, and leaves no unexplained placeholders (mark not applicable for informational issues).
- [ ] Run the three Task H scenarios and the date boundaries (e.g. exactly 21 vs 22 days).
- [ ] `pnpm test` passes.

### deposit-too-high

- [ ] Open every source URL in a browser. It loads, is an official government page, and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true`.
- [ ] Render the letter in the app with a full set of answers and with missing answers. It reads as calm, factual and polite, and leaves no unexplained placeholders (mark not applicable for informational issues).
- [ ] Run the three Task H scenarios and the date boundaries (e.g. exactly 21 vs 22 days).
- [ ] `pnpm test` passes.
