# Common problems and shared resources verification

Checked on 2026-12-08 (America/Los_Angeles). All sources remain `ai-only`; this is an AI audit, not human sign-off. No new issues were added. None of the five entries has translations, so no translation is newly stale.

Read `docs/methodology.md` and Task B of the original plan (`PLAN.md`, since removed), including the primary-text review points. Direct web and curl access to LegInfo and Courts was blocked; sf.gov returned a JavaScript challenge. Orca's embedded browser successfully fetched and read every original source, all requested statutes, the primary SF ordinance and all four resources. The browser also loaded the focused Rent Board counseling page. Consequently there are no unresolved fetch failures. Quotes were compared against fetched body text character for character, normalizing only non-breaking spaces. New quotes are short excerpts, without ellipses or altered punctuation.

## Source ledger

LegalSource totals: **32 matched, 0 fixed quote, 0 replaced, 0 removed, 0 could not fetch**. Of these, 24 are newly added sources matched to fetched text; 8 are retained original sources.

| Issue id        | Source id                    | URL                                                                                                 | Status  | Note                                                                             |
| --------------- | ---------------------------- | --------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------- |
| eviction-notice | ccp-answer-days              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=1167.    | matched | Added primary law; quote matched the browser-fetched current section.            |
| eviction-notice | sf-just-cause-law            | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | Added primary ordinance; 2026 S-97 includes November 29, 2026 amendments.        |
| eviction-notice | sf-shared-home               | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | Added shared-unit exception; quotation matched primary ordinance.                |
| eviction-notice | state-just-cause             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| eviction-notice | state-local-relationship     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| eviction-notice | courts-service               | https://selfhelp.courts.ca.gov/eviction-tenant/summons-complaint                                    | matched | Added service-specific court-day guidance.                                       |
| eviction-notice | sf-eviction-help             | https://www.sf.gov/information--what-do-eviction-notice                                             | matched | Added agency quotation supporting the action or limitation.                      |
| eviction-notice | courts-notice-days           | https://selfhelp.courts.ca.gov/eviction-tenant/notice-types                                         | matched | Original quotation matched; refreshed checkedOn, retained as secondary guidance. |
| eviction-notice | courts-answer                | https://selfhelp.courts.ca.gov/eviction-tenant                                                      | matched | Original quotation matched; refreshed checkedOn, retained as secondary guidance. |
| eviction-notice | sf-just-cause                | https://www.sf.gov/information--overview-just-cause-evictions                                       | matched | Original quotation matched; refreshed checkedOn, retained as secondary guidance. |
| retaliation     | retaliation-law              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| retaliation     | retaliation-protected-rights | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| retaliation     | retaliation-lawful-cause     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.  | matched | Added primary text supporting the stated limitation or exception.                |
| retaliation     | oag-retaliation              | https://oag.ca.gov/tenants                                                                          | matched | Original quotation matched; refreshed checkedOn, retained as secondary guidance. |
| discrimination  | feha-discrimination          | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=12955.   | matched | Added primary law; quote matched the browser-fetched current section.            |
| discrimination  | feha-vouchers                | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=12955.   | matched | Added primary law; quote matched the browser-fetched current section.            |
| discrimination  | oag-discrimination           | https://oag.ca.gov/tenants                                                                          | matched | Original quotation matched; refreshed checkedOn, retained as secondary guidance. |
| discrimination  | oag-discrimination-help      | https://oag.ca.gov/tenants                                                                          | matched | Original quotation matched; refreshed checkedOn, retained as secondary guidance. |
| pests           | habitability-vermin          | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| pests           | substandard-infestation      | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17920.3. | matched | Added primary law; quote matched the browser-fetched current section.            |
| pests           | oag-repair-report            | https://oag.ca.gov/tenants                                                                          | matched | Added agency quotation supporting the action or limitation.                      |
| pests           | oag-tenant-sanitation        | https://oag.ca.gov/tenants                                                                          | matched | Added agency quotation supporting the action or limitation.                      |
| pests           | oag-vermin                   | https://oag.ca.gov/tenants                                                                          | matched | Original quotation matched; refreshed checkedOn, retained as secondary guidance. |
| move-in-fees    | deposit-security-definition  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| move-in-fees    | deposit-cap                  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| move-in-fees    | screening-fee-separate       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.6.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| move-in-fees    | screening-fee-receipt        | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.6.  | matched | Added primary law; quote matched the browser-fetched current section.            |
| move-in-fees    | deposit-older-security       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | matched | Added primary text supporting the stated limitation or exception.                |
| move-in-fees    | deposit-small-landlord       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | matched | Added primary text supporting the stated limitation or exception.                |
| move-in-fees    | deposit-service-member       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | matched | Added primary text supporting the stated limitation or exception.                |
| move-in-fees    | deposit-nonrefundable        | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | matched | Added primary text supporting the stated limitation or exception.                |
| move-in-fees    | oag-deposit-limit            | https://oag.ca.gov/tenants                                                                          | matched | Original quotation matched; refreshed checkedOn, retained as secondary guidance. |

## Shared resource ledger

Resources have no `checkedOn`/`verifiedBy` fields in the contract; this report records their check date. Resource counts are separate from the LegalSource counts above: 3 matched, 1 replaced, no inaccessible pages. The replacement is a more specific official counseling URL, not a correction to the phone or street address.

| Issue id | Source id           | URL                                                     | Status   | Note                                                                                                                                                                                                 |
| -------- | ------------------- | ------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| shared   | rentBoardCounseling | https://www.sf.gov/speak-rent-board-counselor           | replaced | Replaced the general department URL with its counseling page; both fetched. 415-252-4600 and 25 Van Ness Avenue, Suite 700, San Francisco, CA 94102 match; free counseling cannot give legal advice. |
| shared   | evictionNoticeHelp  | https://www.sf.gov/information--what-do-eviction-notice | matched  | Page explicitly refers unlawful detainer recipients immediately to EDC at 415-659-9184; resource title now follows the official title.                                                               |
| shared   | lawHelpCA           | https://www.lawhelpca.org/                              | matched  | Site loads and offers Find Legal Help; AG's fetched official page recommends this exact URL for legal aid. No phone or address is published in the resource.                                         |
| shared   | agTenantsResource   | https://oag.ca.gov/tenants                              | matched  | Official tenant summary and Know Your Rights guides load. No phone or address is published in the resource.                                                                                          |

Common-problem resources now use these audited shared constants instead of borrowing the separate entry/lockout slice's counseling resources. Shared source helper functions, signatures, constants and default dates were not changed.

## Claims removed or softened

- **eviction-notice:** Replaced the vague “deadline can be 10 days” with 10 **court** days for personally handed Summons and Complaint, explicitly excluding weekends and court holidays. Different service methods need individualized calculation. Removed the summary's standalone three-day example and broad “only a judge can order you out” language to focus on prompt legal help and verified procedural guidance. Added an explicit instruction never to ignore notices. Negotiating does not substitute for a timely court response, consistent with the fetched Courts summons page.
- **eviction-notice:** Replaced a single local summary as the action's authority with §37.9 and §1946.2. Do not imply automatic coverage or simultaneous local/state just-cause coverage: §1946.2(i) addresses that relationship; §37.9(b) has a shared-unit exception. A lawyer must assess occupancy thresholds and all exemptions; this informational urgent flow does not decide eligibility.
- **retaliation:** Clarified that a later adverse act alone does not establish retaliation and that lawful-cause action remains possible. No automatic 180-day immunity, damages entitlement or penalty amount was added; §1942.5(a) has conditions and §1942.5(d) requires evidence of retaliatory purpose.
- **discrimination:** Removed the immigration-status example from the summary so the enumerated examples follow FEHA §12955 directly. This is a narrower summary, not a claim that immigration discrimination is lawful; the AG discusses broader protections and a lawyer should assess them.
- **pests:** Replaced the blanket duty to keep all rental space pest-free with the actual §1941.1(a)(6) distinction between initial condition and landlord-controlled areas. §17920.3 requires dangerous conditions and an infestation determination by the specified officer; no automatic finding is made from a sighting alone. Replaced the unverified 311 reporting direction with the fetched AG's local health/code-enforcement guidance. Changed the workflow to urgent and placed qualified local help first because infestations may threaten health or safety.
- **move-in-fees:** Replaced automatic aggregation/comparison with a request to classify charges by purpose and date, check exceptions and separate application screening fees. Clarified pre-July 2024 security and qualifying small-landlord/service-member exceptions. Added the statutory prohibition on labeling security nonrefundable; did not imply that every non-deposit fee is prohibited. Did not publish a fixed screening-fee dollar limit because §1950.6 adjusts its base by CPI and adds procedural/refund conditions.

## Current versions and open legal questions

- LegInfo §1946.2: AB 1529, effective January 1, 2026; the fetched text repeals the section January 1, 2030. Check state/local coverage under subsection (i), occupancy thresholds, owner-sharing, new construction, separate-title notice requirements and subsidized housing exemptions for each actual case.
- SF §37.9: fetched American Legal version is **2026 S-97 (current)** and lists Ordinances 219-26 and 220-26, effective November 29, 2026. The Rent Board department page also announces new nonpayment-eviction limits. A person should check how these amendments affect the notice, grounds and applicable protections; this slice does not encode a dollar threshold or decide a defense. American Legal's disclaimer says the official printed code controls.
- The fetched Rent Board department page announces new rental-fee disclosures beginning January 1, 2027. That future requirement is not encoded here; a human should fetch and review the operative ordinance and agency implementation before adding it.
- §1942.5: operative October 1, 2021 version. A person should distinguish subsection (a)'s conditions and timing from subsection (d)'s broader retaliatory-purpose test; assess genuine lawful grounds and evidence.
- §12955: SB 267, effective January 1, 2024. Review FEHA exceptions (including shared housing), reasonable accommodation, credit-screening alternatives for voucher recipients, complaint timing and additional SF/Unruh protections. No SF Police Code Article 33 claim was added.
- §1941.1: AB 628, effective January 1, 2026; §17920.3: SB 1465, effective January 1, 2025. Review severity, officer determination, landlord control, tenant-caused conditions and safe treatment; no self-help rent remedy is recommended.
- §1950.5: AB 414, effective January 1, 2026, incorporates the current deposit framework after AB 12/AB 2801. Review the precise charge purpose, security date, qualifying owner/property/unit criteria, service-member protection, advance rent and alterations. The separate deposit-return workflows own photo/accounting details; none are duplicated here.
- §1950.6: AB 1170, effective January 1, 2026. A person should check the current CPI-adjusted cap and whether the chosen screening process, application order, written criteria, receipts, credit-report delivery and refunds comply. This slice asks for review rather than calculating a refund or deadline.
- CCP §1167: AB 2347, effective January 1, 2025. Confirm the actual service method and date, judicial holidays and special service rules, including address confidentiality; no calendar calculator is provided.

## Checking checklist (methodology §4)

Each checklist is deliberately unchecked. Record reviewer/date and complete all applicable checks before flipping any source to `human`. These five issues have no questions, eligibility rules or letter templates: guided intake/letter/date-boundary checks are N/A, but a person should confirm their absence and exercise the informational/urgent action plan. Use the three Task H applicability scenarios where relevant; no deposit-return timeline is implemented in this slice.

### eviction-notice

Reviewer: __________ Date: __________

- [ ] Open every source URL in a browser: it loads, is an official government source, and is the current version (including American Legal’s SF-code version/disclaimer).
- [ ] Find each quote verbatim on its linked page.
- [ ] Confirm the quote supports every step, rule and sentence that cites it.
- [ ] Confirm each code/section citation matches its page.
- [ ] Set `checkedOn` to the date of human checking.
- [ ] Confirm every deadline, dollar figure and remedy in summary/steps is backed by a quote.
- [ ] Confirm all material exceptions are reflected in the exceptions list or referred for individualized review.
- [ ] Confirm there are no eligibility-deciding questions needing `affectsEligibility` (these entries have no intake).
- [ ] Confirm no letter template exists; if one is added, render complete and missing answers and check factual, polite wording and placeholders.
- [ ] Run applicable Task H scenarios and date boundaries; confirm urgent help first for eviction-notice and pests, and no automated deadline calculation.
- [ ] Run `pnpm test` and confirm it passes.

### retaliation

Reviewer: __________ Date: __________

- [ ] Open every source URL in a browser: it loads, is an official government source, and is the current version (including American Legal’s SF-code version/disclaimer).
- [ ] Find each quote verbatim on its linked page.
- [ ] Confirm the quote supports every step, rule and sentence that cites it.
- [ ] Confirm each code/section citation matches its page.
- [ ] Set `checkedOn` to the date of human checking.
- [ ] Confirm every deadline, dollar figure and remedy in summary/steps is backed by a quote.
- [ ] Confirm all material exceptions are reflected in the exceptions list or referred for individualized review.
- [ ] Confirm there are no eligibility-deciding questions needing `affectsEligibility` (these entries have no intake).
- [ ] Confirm no letter template exists; if one is added, render complete and missing answers and check factual, polite wording and placeholders.
- [ ] Run applicable Task H scenarios and date boundaries; confirm urgent help first for eviction-notice and pests, and no automated deadline calculation.
- [ ] Run `pnpm test` and confirm it passes.

### discrimination

Reviewer: __________ Date: __________

- [ ] Open every source URL in a browser: it loads, is an official government source, and is the current version (including American Legal’s SF-code version/disclaimer).
- [ ] Find each quote verbatim on its linked page.
- [ ] Confirm the quote supports every step, rule and sentence that cites it.
- [ ] Confirm each code/section citation matches its page.
- [ ] Set `checkedOn` to the date of human checking.
- [ ] Confirm every deadline, dollar figure and remedy in summary/steps is backed by a quote.
- [ ] Confirm all material exceptions are reflected in the exceptions list or referred for individualized review.
- [ ] Confirm there are no eligibility-deciding questions needing `affectsEligibility` (these entries have no intake).
- [ ] Confirm no letter template exists; if one is added, render complete and missing answers and check factual, polite wording and placeholders.
- [ ] Run applicable Task H scenarios and date boundaries; confirm urgent help first for eviction-notice and pests, and no automated deadline calculation.
- [ ] Run `pnpm test` and confirm it passes.

### pests

Reviewer: __________ Date: __________

- [ ] Open every source URL in a browser: it loads, is an official government source, and is the current version (including American Legal’s SF-code version/disclaimer).
- [ ] Find each quote verbatim on its linked page.
- [ ] Confirm the quote supports every step, rule and sentence that cites it.
- [ ] Confirm each code/section citation matches its page.
- [ ] Set `checkedOn` to the date of human checking.
- [ ] Confirm every deadline, dollar figure and remedy in summary/steps is backed by a quote.
- [ ] Confirm all material exceptions are reflected in the exceptions list or referred for individualized review.
- [ ] Confirm there are no eligibility-deciding questions needing `affectsEligibility` (these entries have no intake).
- [ ] Confirm no letter template exists; if one is added, render complete and missing answers and check factual, polite wording and placeholders.
- [ ] Run applicable Task H scenarios and date boundaries; confirm urgent help first for eviction-notice and pests, and no automated deadline calculation.
- [ ] Run `pnpm test` and confirm it passes.

### move-in-fees

Reviewer: __________ Date: __________

- [ ] Open every source URL in a browser: it loads, is an official government source, and is the current version (including American Legal’s SF-code version/disclaimer).
- [ ] Find each quote verbatim on its linked page.
- [ ] Confirm the quote supports every step, rule and sentence that cites it.
- [ ] Confirm each code/section citation matches its page.
- [ ] Set `checkedOn` to the date of human checking.
- [ ] Confirm every deadline, dollar figure and remedy in summary/steps is backed by a quote.
- [ ] Confirm all material exceptions are reflected in the exceptions list or referred for individualized review.
- [ ] Confirm there are no eligibility-deciding questions needing `affectsEligibility` (these entries have no intake).
- [ ] Confirm no letter template exists; if one is added, render complete and missing answers and check factual, polite wording and placeholders.
- [ ] Run applicable Task H scenarios and date boundaries; confirm urgent help first for eviction-notice and pests, and no automated deadline calculation.
- [ ] Run `pnpm test` and confirm it passes.

## Validation

- Programmatic comparison of every LegalSource quote to fetched browser body text passed, with only NBSP-to-space normalization; every source remains `ai-only`, dated 2026-12-08.
- `pnpm typecheck`: passed.
- `pnpm test`: passed, 36 shared + 48 web tests (web task initially used the shared worktree cache); existing React `act(...)` warnings are non-failing.
- `pnpm exec prettier --check .`: passed.

## Follow-up 2026-12-08

Implemented the review-panel decisions: current SF nonpayment limits and fee exclusion, future SF fee-disclosure issue, statewide pests eligibility, distinct move-in/screening-fee scope, and the buyout date-conflict comment only.

All 52 retained/new LegalSource quotes in common-problems.ts were compared character for character with freshly fetched page body text, replacing nonbreaking spaces with normal spaces only. All matched and remain AI-only, checked on 2026-12-08; all are under 40 words. Counts: **52 matched, 0 fixed quote, 0 replaced, 5 removed, 0 could not fetch**. Direct HTTP requests encountered Cloudflare challenges; the Orca browser successfully fetched every source page, so no final source was inaccessible. Existing checkedOn fields already equal this date, including helper calls wrapped with rechecked.

American Legal labels both SF sections **2026 S-97 (current)**. The §37.9 history lists Ordinances 219-26 and 220-26 effective **2026-11-29**; §37.9G lists Ordinance 219-26 with that effective date but expressly starts listing disclosures on **2027-01-01** and covers leases **dated 2027-01-01 or later**. The new issue is informational, jurisdiction SF, category rent, with reciprocal links from move-in-fees and eviction-notice. Eviction and pests remain urgent; EDC remains the first eviction action.

This follow-up supersedes the earlier report statements that these SF amendments were not encoded or required human sign-off before publication. This is an AI check, not a lawyer review.

| Issue id                  | Source id                    | URL                                                                                                 | Status  | Note                                                                                     |
| ------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
| eviction-notice           | sf-nonpayment-amendments     | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | New short quotation matched the current codified primary text.                           |
| eviction-notice           | sf-fee-disclosure-start      | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| eviction-notice           | sf-nonpayment-threshold      | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | New short quotation matched the current codified primary text.                           |
| eviction-notice           | sf-nonpayment-unit-size      | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | New short quotation matched the current codified primary text.                           |
| eviction-notice           | sf-nonpayment-bedrooms       | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | New short quotation matched the current codified primary text.                           |
| eviction-notice           | sf-nonpayment-rent-owed      | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | New short quotation matched the current codified primary text.                           |
| eviction-notice           | sf-nonpayment-fees           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | New short quotation matched the current codified primary text.                           |
| eviction-notice           | ccp-answer-days              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CCP&sectionNum=1167.    | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | sf-just-cause-law            | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | sf-shared-home               | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273                     | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | state-just-cause             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | state-local-relationship     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1946.2.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | courts-service               | https://selfhelp.courts.ca.gov/eviction-tenant/summons-complaint                                    | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | sf-eviction-help             | https://www.sf.gov/information--what-do-eviction-notice                                             | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | courts-notice-days           | https://selfhelp.courts.ca.gov/eviction-tenant/notice-types                                         | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | courts-answer                | https://selfhelp.courts.ca.gov/eviction-tenant                                                      | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| eviction-notice           | sf-just-cause                | https://www.sf.gov/information--overview-just-cause-evictions                                       | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| retaliation               | retaliation-law              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| retaliation               | retaliation-protected-rights | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| retaliation               | retaliation-lawful-cause     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1942.5.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| retaliation               | oag-retaliation              | https://oag.ca.gov/tenants                                                                          | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| discrimination            | feha-discrimination          | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=12955.   | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| discrimination            | feha-vouchers                | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=12955.   | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| discrimination            | oag-discrimination           | https://oag.ca.gov/tenants                                                                          | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| discrimination            | oag-discrimination-help      | https://oag.ca.gov/tenants                                                                          | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| pests                     | habitability-vermin          | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1941.1.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| pests                     | substandard-infestation      | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17920.3. | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| pests                     | oag-repair-report            | https://oag.ca.gov/tenants                                                                          | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| pests                     | oag-tenant-sanitation        | https://oag.ca.gov/tenants                                                                          | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| pests                     | oag-vermin                   | https://oag.ca.gov/tenants                                                                          | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| move-in-fees              | deposit-security-definition  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| move-in-fees              | screening-fee-separate       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.6.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| move-in-fees              | screening-fee-receipt        | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.6.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| move-in-fees              | deposit-nonrefundable        | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | matched | Existing quotation matched the freshly fetched page; checkedOn remains 2026-12-08.       |
| sf-rental-fee-disclosures | sf-fee-total                 | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-ongoing               | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-listing-application   | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-listing-rent          | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-listing-itemization   | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-listing-noncompliance | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-termination-notice    | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-termination-penalties | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-lease-date            | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-lease-placement       | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-lease-itemization     | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-variable-costs        | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-lease-noncompliance   | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-lease-termination     | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-no-eviction           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-no-late-penalties     | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-still-owed            | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| sf-rental-fee-disclosures | sf-fee-not-authorized        | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901                     | matched | New short quotation matched the current codified primary text.                           |
| move-in-fees              | deposit-cap                  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | removed | Removed deposit-cap detail from this issue; the separate deposit-too-high guide owns it. |
| move-in-fees              | deposit-older-security       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | removed | Removed deposit-cap detail from this issue; the separate deposit-too-high guide owns it. |
| move-in-fees              | deposit-small-landlord       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | removed | Removed deposit-cap detail from this issue; the separate deposit-too-high guide owns it. |
| move-in-fees              | deposit-service-member       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5.  | removed | Removed deposit-cap detail from this issue; the separate deposit-too-high guide owns it. |
| move-in-fees              | oag-deposit-limit            | https://oag.ca.gov/tenants                                                                          | removed | Removed deposit-cap detail from this issue; the separate deposit-too-high guide owns it. |

Claims removed or softened:

- **move-in-fees:** Removed the one-month cap from the title/description/summary and action, and removed its July 2024, small-landlord, service-member and advance-rent/alteration exception discussion. Those belong in deposit-too-high; the issues remain linked. Removed cap-oriented search terms and five duplicative sources. Kept charge classification, the statutory security definition and nonrefundable-security prohibition, and separate screening-fee/receipt guidance.
- **pests:** Removed the SF-only eligibility restriction because the underlying Civil Code and Health and Safety Code protections are statewide. Eligibility now says California, consistent with jurisdiction CA; SF counseling remains an available resource, alongside statewide LawHelpCA and AG resources. No broader unconditional landlord duty was added.
- **eviction-notice:** No rent cancellation or automatic notice-invalidity claim was added. The HUD threshold is expressed without dollar amounts, rent remains owed, and a lawyer must assess missing bedroom information, coverage and defenses while all response deadlines remain urgent.
- **sf-rental-fee-disclosures:** The title, description, summary, eligibility and steps emphasize the January 1, 2027 start. No assertion that the disclosure duty is already operative was added. The early termination option is tied to substantial noncompliance and written notice during the lease term; penalties/deposit deductions are barred solely because of that termination. The lease remedy is tied to a required fee lacking substantially compliant disclosure, not every fee. Otherwise lawfully agreed fees remain owed and recoverable.
- **sf-buyout-offer:** Added only the requested one-line comment explaining AmLegal's February 8 versus the Rent Board's February 9 date for Ordinance 3-26. No content or source changes.
- No changed issue has translations, so there are no translations to mark stale. No screening-fee dollar cap, automatic refund, damages award, or new court deadline was added.

Open legal questions for a person to check:

- Which Chapter 37 coverage rules, exceptions and notice/service facts apply to an actual tenant, and how the current HUD unit-size threshold should be applied in a particular nonpayment case; what a missing bedroom count means in that case.
- What qualifies as substantial compliance for the online listing and lease disclosures, which fees must be included, how variable-cost history should be stated for units without a full history, and what notice is appropriate when exercising early termination.
- The internal cross-reference in §37.9G(d)(2) does not match the numbering of §37.9(a)(1)(A). The catalog quotes the operative remedy without repeating that cross-reference and cites the actual §37.9(a)(1)(A) fee exclusion. Confirm any future codification correction or interpretation.
- Application of the January 1, 2027 listing/lease dates to renewals, changed listings and particular agreements; no automatic eligibility or remedy is decided here.
- The buyout effective-date discrepancy remains deliberately unresolved in catalog prose; the requested code comment records why.
- American Legal cautions that its online code is informational and the official printed code controls; confirm later amendments or implementation guidance before relying on a particular defense.

Validation:

- Programmatic quote comparison: 52 of 52 retained/new sources matched; all remain ai-only and dated 2026-12-08.
- pnpm typecheck: passed.
- pnpm test: passed. pnpm test --force also passed with 37 shared + 52 web tests, including rendering sf-rental-fee-disclosures; existing non-failing React act warnings remain. The forced run bypassed the initially cached web result.
- pnpm exec prettier --check .: passed.
- git diff --check: passed.

## Plain-English rewrite review 2026-12-08

Compared all tenant-facing English changes against commit `021c900`, including summaries, eligibility and exceptions, question text, rule explanations, action steps, evidence lists, letters and resource text. Source quotes, IDs, rules and conditions were not changed. All four language versions of each corrected field were reviewed and aligned, retaining already-correct wording.

Checked 52 changed English string fields in this slice: 5 needed corrections and 47 preserved their meaning and were left alone. Counts treat each distinct changed string as a field; multiple errors within a field are counted separately below.

| Issue                     | Meaning changes fixed | Corrected fields |
| ------------------------- | --------------------: | ---------------: |
| eviction-notice           |                     1 |                1 |
| retaliation               |                     0 |                0 |
| discrimination            |                     0 |                0 |
| pests                     |                     1 |                1 |
| move-in-fees              |                     0 |                0 |
| sf-rental-fee-disclosures |                     4 |                3 |

Also checked all six changed shared Resource title/description strings in `sources.ts`; all six preserved meaning and were retained. The lockout/entry/housing-services/repairs fields mentioned in the dispatch belong to other slices and were not edited here.

Primary sources read: [S.F. Admin. Code §37.9](https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16273), including §37.9(b) in the Orca browser; [Health & Safety Code §17920.3](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=17920.3.) in the Orca browser; and [S.F. Admin. Code §37.9G](https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-74901).

### `eviction-notice.exceptions.0`

Scoped the shared-unit exception expressly to §37.9(a)’s just-cause requirement under §37.9(b), rather than implying a blanket exemption from all just-cause protection. The exception itself is expressly in the current statute; no additional factual restrictions were invented.

- **Before rewrite (021c900):** Coverage and exceptions matter. San Francisco has a shared-unit exception when the landlord lives with the tenant. State just-cause protection has occupancy requirements and exemptions, and does not apply alongside a local just-cause ordinance covering the property. Ask a lawyer which law applies.
- **After rewrite (review starting HEAD):** Not every home has the same eviction protections. In San Francisco, a landlord who lives in the same unit with you does not need "just cause" (a legally allowed reason) to evict you. California’s statewide just-cause law has occupancy rules and exempts some properties, and it does not apply if a local just-cause law already covers your home. Ask a lawyer which law applies to you.
- **Now:** Not every home has the same eviction protections. In San Francisco, S.F. Admin. Code § 37.9(b) has an exception to § 37.9(a)’s just-cause requirement when the landlord lives in the same rental unit with the tenant. California’s statewide just-cause law has occupancy rules and exempts some properties, and it does not apply if a local just-cause law already covers your home. Ask a lawyer which law applies to you.

### `pests.summary`

Restored a qualifying infestation instead of limiting the determination to a health officer; §17920.3(a)(12) also allows a trained code enforcement officer when the specified health-agency agreement does not exist.

- **Before rewrite (021c900):** Rodents and vermin can make housing uninhabitable. State law sets sanitation standards for the start of a tenancy and areas under landlord control; a qualifying infestation can make a building substandard. Get qualified local help promptly if conditions threaten your health or safety.
- **After rewrite (review starting HEAD):** Get qualified local help right away if pests threaten your health or safety. Rats, roaches and other pests can make a home unlivable (uninhabitable). California law requires clean, pest-free conditions at the start of a tenancy and in areas your landlord controls. An infestation confirmed by a health officer can also make a building substandard.
- **Now:** Get qualified local help right away if pests threaten your health or safety. Rats, roaches and other pests can make a home unlivable (uninhabitable). California law requires clean, pest-free conditions at the start of a tenancy and in areas your landlord controls. An infestation that meets the legal requirements can also make a building substandard.

### `sf-rental-fee-disclosures.summary`

Tied early termination to substantial noncompliance of the listing’s total-cost disclosure or a required lease fee’s disclosure, and tied the nonpayment remedy to a covered lease with substantially noncompliant fee disclosure.

- **Before rewrite (021c900):** Starting January 1, 2027, San Francisco online rental listings must clearly disclose application, screening and similar charges. If rent is shown, the Total Estimated Monthly Cost must appear beside it in the same size font. Leases dated January 1, 2027 or later must show that total on page one and beside rent wherever rent appears, and itemize fees. Missing substantial compliance can give a tenant an early termination option; lease disclosure failures also limit eviction and late penalties over the undisclosed fee. Ask a counselor or lawyer before acting.
- **After rewrite (review starting HEAD):** Starting January 1, 2027, San Francisco online rental listings must clearly show any application, screening or similar fees. If a listing shows the rent, it must also show the Total Estimated Monthly Cost right next to the rent in the same size font. Leases dated January 1, 2027 or later must show that total on page one and next to the rent wherever rent appears, and list each fee separately. If a listing or lease does not substantially follow these rules, you may have the right to end your lease early. If a lease fails to properly disclose a fee, your landlord also cannot evict you or charge late penalties over that unpaid fee. Talk to a tenant counselor or lawyer before acting.
- **Now:** Starting January 1, 2027, San Francisco online rental listings must clearly show any application, screening or similar fees. If a listing shows the rent, it must also show the Total Estimated Monthly Cost right next to the rent in the same size font. Leases dated January 1, 2027 or later must show that total on page one and next to the rent wherever rent appears, and list each fee separately. If a listing’s total-cost disclosure does not substantially follow these rules, or a lease requires a fee without substantially following the disclosure rules, you may have the right to end your lease early. If a covered lease requires a fee without substantially following the disclosure rules, your landlord also cannot evict you or charge late penalties over that unpaid fee. Talk to a tenant counselor or lawyer before acting.

### `sf-rental-fee-disclosures.exceptions.2`

Restored the covered-lease, required-fee, substantial-noncompliance and nonpayment limits instead of stating an unqualified bar on eviction over an undisclosed fee.

- **Before rewrite (021c900):** Section 37.9G(d) limits specified remedies and penalties; it does not cancel a fee otherwise lawfully agreed to in the lease or prevent the landlord from recovering amounts due.
- **After rewrite (review starting HEAD):** Section 37.9G(d) bars eviction and late charges over an undisclosed fee, but it does not cancel a fee you otherwise lawfully agreed to in your lease or stop your landlord from collecting amounts owed.
- **Now:** For a fee required by a covered lease without substantially compliant disclosure, Section 37.9G(d) bars eviction for nonpayment of that fee and late charges due to that unpaid fee, but it does not cancel a fee you otherwise lawfully agreed to in your lease or stop your landlord from collecting amounts owed.

### `sf-rental-fee-disclosures.actionSteps.3.description`

Removed the inaccurate gloss equating liquidated damages with preset contract penalties.

- **Before rewrite (021c900):** For a fee required by a covered lease without substantially compliant disclosure, §37.9G(d) bars recovery of possession for nonpayment of that fee and bars late fees, penalties, interest, liquidated damages or similar charges due to the unpaid fee. It does not cancel an otherwise lawfully agreed fee or prevent recovery of amounts due. Ask a lawyer how this applies; do not ignore any notice or court papers.
- **After rewrite (review starting HEAD):** If a covered lease requires a fee without substantially following the disclosure rules, S.F. Admin. Code § 37.9G(d) stops your landlord from evicting you for not paying that fee. It also bars late fees, penalties, interest, liquidated damages (preset contract penalties) or similar charges for that unpaid fee. However, it does not cancel a fee you otherwise lawfully agreed to, or stop your landlord from collecting amounts owed. Ask a lawyer how this applies to you, and do not ignore any notice or court papers.
- **Now:** If a covered lease requires a fee without substantially following the disclosure rules, S.F. Admin. Code § 37.9G(d) stops your landlord from evicting you for not paying that fee. It also bars late fees, penalties, interest, liquidated damages or similar charges for that unpaid fee. However, it does not cancel a fee you otherwise lawfully agreed to, or stop your landlord from collecting amounts owed. Ask a lawyer how this applies to you, and do not ignore any notice or court papers.

Validation: `pnpm typecheck` and `pnpm test` passed, including translation completeness (7 script tests, 43 shared tests; 54 web tests replayed from cache). Existing non-failing React `act` warnings remain. `pnpm exec prettier --check .` and `git diff --check` passed. `pnpm check:sources` passed: 303/303 quotes matched across 47 URLs and 23 issues, with no missing quotes, failed fetches or version alerts.

Open uncertainty: no unresolved rewrite-specific legal question; existing report caveats about individual coverage and legal interpretation remain.
