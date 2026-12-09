# Common problems and shared resources verification

Checked on 2026-12-08 (America/Los_Angeles). All sources remain `ai-only`; this is an AI audit, not human sign-off. No new issues were added. None of the five entries has translations, so no translation is newly stale.

Read `docs/methodology.md` and Task B of `PLAN.md`, including the primary-text review points. Direct web and curl access to LegInfo and Courts was blocked; sf.gov returned a JavaScript challenge. Orca's embedded browser successfully fetched and read every original source, all requested statutes, the primary SF ordinance and all four resources. The browser also loaded the focused Rent Board counseling page. Consequently there are no unresolved fetch failures. Quotes were compared against fetched body text character for character, normalizing only non-breaking spaces. New quotes are short excerpts, without ellipses or altered punctuation.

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
