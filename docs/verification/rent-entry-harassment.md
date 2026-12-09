# Rent, entry, lockout and harassment verification

AI re-fetch date: 2026-12-08. All six existing issues remain `ai-only`; no issue was added, no human verification was claimed, and the state rent cap remains informational without a calculator or eligibility rules. All checked sources use `rechecked(pageSource(...), '2026-12-08')`.

## Fetch and quote results

All source pages were fetched in full. The web fetch tool could not load LegInfo, and direct HTTP returned 403; Orca’s browser successfully loaded all four individual code sections. AmLegal was fetched in the web tool and Orca browser (direct HTTP returned 403). SF.gov initially returned a JavaScript bot check in the web tool, but Python HTTP successfully retrieved full agency pages. Thus no legal source remains in the could-not-fetch category. Quotes were checked against the fetched body text with only nonbreaking spaces changed to ordinary spaces; excerpts omit problematic enumerator spacing rather than silently editing it.

The original 28 sources yielded **6 matched, 1 fixed quote, 21 replaced, 0 removed, 0 could not fetch**. An additional **66 supporting excerpts matched** their pages, giving the final-source table **72 matched, 1 fixed quote, 21 replaced** (94 sources total). Added excerpts are included as matched because the allowed status vocabulary has no “added” value. Source IDs retained from the original sometimes begin `oag-` or `sf-` even where their current title, citation and URL now identify the primary statute; IDs are internal references.

| Issue id               | Source id                      | URL                                                                                                 | Status      | Note                                   |
| ---------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------- | ----------- | -------------------------------------- |
| rent-increase-notice   | oag-rent-increase-written      | https://oag.ca.gov/tenants                                                                          | matched     | Quote confirmed on fetched page.       |
| rent-increase-notice   | oag-rent-increase-timing       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | replaced    | Primary law replaces agency excerpt.   |
| rent-increase-notice   | civ-827-scope                  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| rent-increase-notice   | civ-827-service                | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| rent-increase-notice   | civ-827-ten-percent            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| rent-increase-notice   | civ-827-combined               | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| rent-increase-notice   | civ-827-over-ten               | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| rent-increase-notice   | civ-827-ninety                 | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| rent-increase-notice   | civ-827-recertification        | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| rent-increase-notice   | civ-827-recertification-thirty | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| rent-increase-notice   | civ-827-longer                 | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=827.     | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | oag-rent-cap                   | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | replaced    | Primary law replaces agency excerpt.   |
| ca-rent-cap            | oag-rent-cap-new-tenant        | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | replaced    | Primary law replaces agency excerpt.   |
| ca-rent-cap            | oag-rent-cap-single-family     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | replaced    | Primary law replaces agency excerpt.   |
| ca-rent-cap            | oag-rent-cap-15-years          | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | replaced    | Primary law replaces agency excerpt.   |
| ca-rent-cap            | civ-cap-period                 | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-baseline               | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-owner                  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-park                   | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-exempt-notice          | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-lease-notice           | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-lease-notice-required  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-local                  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-affordable             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-affordable-subsidy     | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-dorms                  | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-duplex                 | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-duplex-conditions      | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-mobilehome             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-operative              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | civ-cap-sunset                 | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1947.12. | matched     | Added supporting excerpt; exact match. |
| ca-rent-cap            | oag-cap-vouchers               | https://oag.ca.gov/tenants                                                                          | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | sf-entry-notice                | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | replaced    | Primary law replaces agency excerpt.   |
| entry-without-notice   | sf-entry-refusal               | https://www.sf.gov/information--landlord-access-unit                                                | fixed quote | Completed or shortened exact excerpt.  |
| entry-without-notice   | civ-entry-purpose              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-repairs              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-showings             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-other-purposes       | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-balconies            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-written              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-mail                 | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-no-notice            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-sale                 | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-sale-oral            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-sale-proof           | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-agreed               | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-hours                | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| entry-without-notice   | civ-entry-harass               | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.    | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | oag-lockouts                   | https://oag.ca.gov/tenants                                                                          | matched     | Quote confirmed on fetched page.       |
| lockout-or-threats     | sf-evictions                   | https://www.sf.gov/evictions-san-francisco                                                          | matched     | Quote confirmed on fetched page.       |
| lockout-or-threats     | sf-harassment                  | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| lockout-or-threats     | sf-report                      | https://www.sf.gov/report-wrongful-eviction                                                         | matched     | Quote confirmed on fetched page.       |
| lockout-or-threats     | civ-lockout-utilities          | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | civ-lockout-intent             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | civ-lockout-access             | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | civ-lockout-doors              | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | civ-lockout-property           | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | civ-lockout-property-procedure | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | civ-lockout-exceptions         | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | civ-lockout-damages            | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | civ-lockout-injunction         | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.   | matched     | Added supporting excerpt; exact match. |
| lockout-or-threats     | sf-report-no-delay             | https://www.sf.gov/report-wrongful-eviction                                                         | matched     | Added supporting excerpt; exact match. |
| sf-landlord-harassment | sf-harassment-intro            | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-landlord-harassment | sf-harassment-services         | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-landlord-harassment | sf-harassment-repairs          | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-landlord-harassment | sf-harassment-access           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-landlord-harassment | sf-harassment-threats          | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-landlord-harassment | sf-harassment-rent             | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-landlord-harassment | sf-harassment-privacy          | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-landlord-harassment | sf-harassment-rent-board       | https://www.sf.gov/information--sec-3710b-tenant-harassment                                         | matched     | Quote confirmed on fetched page.       |
| sf-landlord-harassment | sf-harassment-eviction-ok      | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-landlord-harassment | sf-report-harassment           | https://www.sf.gov/report-wrongful-eviction                                                         | matched     | Quote confirmed on fetched page.       |
| sf-landlord-harassment | sf-harassment-judicial-limit   | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | matched     | Added supporting excerpt; exact match. |
| sf-landlord-harassment | sf-harassment-civil            | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | matched     | Added supporting excerpt; exact match. |
| sf-landlord-harassment | sf-harassment-damages          | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | matched     | Added supporting excerpt; exact match. |
| sf-landlord-harassment | sf-harassment-invalid          | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | matched     | Added supporting excerpt; exact match. |
| sf-landlord-harassment | sf-harassment-invalid-fees     | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | matched     | Added supporting excerpt; exact match. |
| sf-landlord-harassment | sf-harassment-invalid-standard | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | matched     | Added supporting excerpt; exact match. |
| sf-landlord-harassment | sf-report-no-delay             | https://www.sf.gov/report-wrongful-eviction                                                         | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-disclosure           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | replaced    | Primary law replaces agency excerpt.   |
| sf-buyout-offer        | sf-buyout-right-to-refuse      | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | replaced    | Primary law replaces agency excerpt.   |
| sf-buyout-offer        | sf-buyout-attorney             | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | replaced    | Primary law replaces agency excerpt.   |
| sf-buyout-offer        | sf-buyout-rescind              | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | replaced    | Primary law replaces agency excerpt.   |
| sf-buyout-offer        | sf-buyout-settlement           | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | replaced    | Primary law replaces agency excerpt.   |
| sf-buyout-offer        | sf-harassment-buyout-threats   | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480                     | replaced    | Primary law replaces agency excerpt.   |
| sf-buyout-offer        | sf-buyout-before-talks         | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-rescission-rule      | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-rescission-method    | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-filing               | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-rescinded-filing     | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-writing-wait         | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-defective            | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-initials             | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |
| sf-buyout-offer        | sf-buyout-substitute-unit      | https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496                     | matched     | Added supporting excerpt; exact match. |

## Removed or softened claims and substantive corrections

- `rent-increase-notice`: narrowed the universal “a landlord who raises rent” statement to periodic residential tenancies addressed by § 827(b). Preserved the confirmed 30 days at 10% or less / 90 days above 10% thresholds, but added the preceding-12-month combined-increase test, required recertification exception, longer-notice provisions and mail-service qualification. Removed the instruction to count only from receipt, which can misstate mailed service. The AG excerpt about calls, texts and emails remains as a secondary explanation, alongside primary service requirements.
- `ca-rent-cap`: removed the blanket exemption for single-family homes outside corporations/REITs. The statute requires separately alienable property, qualifying ownership (including the corporate-member LLC exclusion and mobilehome park management exclusion) AND the specified written exemption notice, with lease placement rules. Added the certificate-of-occupancy mobilehome qualification and the exact duplex conditions, including the ADU/JADU exclusion. Replaced vague “housing restricted as affordable, dorms, some duplexes” with statutory categories, clarified voucher treatment through the AG page, and distinguished mobilehome homeowners from tenants renting mobilehomes. Removed the overly broad statement that all SF rent-controlled units simply follow a separate regime; the relevant exemption requires a more protective local limit.
- `ca-rent-cap`: replaced the simplified new-tenancy rule with the requirement that no tenant from the prior tenancy remain in lawful possession. Replaced the “add up increases” instruction with collecting records for counselor review; the catalog quotes the formula and prior gross-rent baseline without calculating a cap. Added the April 1, 2024 operative date and January 1, 2030 repeal date. No current numerical regional percentage is asserted.
- `entry-without-notice`: removed the claim that 24 hours is an absolute minimum. Section 1954 requires reasonable written notice and presumes 24 hours reasonable absent contrary evidence. Likewise six-day mailing is a presumption, not an absolute mailed-notice rule. Narrowed consent exceptions: presence and consent at entry, or a specific oral agreement for agreed repairs/services within one week. Clarified business-hours consent at the time of entry, permitted statutory purposes, sale-showing prerequisites and evidence of entry. Completed the formerly truncated agency refusal quote.
- `lockout-or-threats`: added primary § 789.3 excerpts and qualified its prohibited conduct by the willfulness and termination-of-occupancy intent requirements. Kept the urgent workflow and qualified local assistance as the first step. Added statutory exclusions and the personal-property procedural exception to the counselor-review caveat. New remedy wording says a court **may award** damages; no penalty amount, automatic recovery or guaranteed return to the unit is promised. The statute itself uses “shall be liable”; that does not mean every user is automatically entitled to an award.
- `sf-landlord-harassment`: replaced most agency ordinance excerpts with AmLegal text, retaining the enforceable bad-faith wording. Removed the broad fraud/intimidation/coercion example from the summary rather than adding another lengthy statutory excerpt. Added the editor-note limits on rent reductions, invalid (a)(7), invalid (c)(6), and the unenforceable “ulterior motive or without honest intent” phrase. No invalid provision is recommended as a remedy. Preserved the narrowed agency explanation that (a)(1)–(3) can support rent reduction and added the primary editor note confirming the limit. Added civil-action and court-discretionary damages excerpts without dollar or multiplier claims.
- `sf-buyout-offer`: clarified that the ordinary rescission period includes day 45 after execution by ALL parties, with hand-delivery, email or mailing to the landlord; a defective agreement may have additional rescission rights. Removed the implication that 45 days is an absolute end to all rights. Added the 30-day waiting period before execution and landlord filing on days 46–59 (rescinded agreements need not be filed), as well as the substitute-unit exclusion and required initials warning. Threats source now keeps AmLegal’s actual “Attempts” wording.
- Harassment and lockout reporting steps now warn that a Rent Board report does not delay or prevent court eviction. No instruction recommends withholding rent, repair-and-deduct or ignoring notices.

## Current text, future dates and human legal questions

The LegInfo pages identify § 827 as amended by SB 1103, effective January 1, 2025; § 1954 as amended by SB 721, effective January 1, 2019; § 789.3 as amended in 1979; and § 1947.12 as the SB 567 version effective January 1, 2024, operative April 1, 2024. Section 1947.12(o) schedules repeal on January 1, 2030. No other future operative date appeared in these fetched state sections.

AmLegal identifies its code as **2026 S-97 (current)**. Section 37.9E includes Ordinance 3-26, with an effective date listed as February 8, 2026; the Rent Board reproduction says February 9, 2026. The added relocation-benefits disclosure in (f)(5) is tied to that ordinance’s effective date. Both dates precede this review, but a person should resolve the one-day discrepancy for agreements at that boundary. No precise effective-date assertion for that ordinance was put in the catalog.

A qualified person should check:

- Fixed-term lease changes, rent-increase service and Code of Civil Procedure § 1013 timing, recertification, overlapping local limits and longer contractual periods in the individual case. The catalog does not calculate service extensions.
- AB 1482 ownership/control, exemption notice form and timing, mobilehome facts, affordable restrictions, the precise gross-rent baseline and cost-of-living definition before advising on coverage or an amount. This entry does not quote every detail about discounts, increments or CPI selection and cannot substitute for reviewing the whole section.
- Whether a claimed entry purpose fits § 1954, whether contrary evidence rebuts a notice presumption, and the emergency/consent facts. Statutory cross-references for water-meter and exterior-element inspections should be reviewed for an individual dispute rather than inferred from the entry label.
- Whether § 789.3 intent and residential-occupancy conditions are met, the § 1940(b) exclusion and § 1980 personal-property procedure, and available emergency court relief. No dollar figure is asserted; review the full damages language and case-specific proof before advising on penalties.
- The Larson decisions referenced by AmLegal, enforceable bad-faith standard, scope of housing coverage and rent-reduction jurisdiction. The cited editor note is a warning about those holdings, not a substitute for reading them. The Rent Board’s reporting page now describes a 2026 investigative-hearing process; the catalog does not promise a hearing or money from that reporting process.
- Buyout coverage under § 37.2(r), pending unlawful-detainer and substitute-unit exclusions, signatures/initials, amended disclosure requirements, service of rescission and additional rights for defective or unfiled agreements. Resolve the § 37.9E effective-date discrepancy and verify the city’s application of the enjoined 2020 provisions before advising on a boundary case. Filing an agreement is the landlord’s duty; the workflow does not assume it was filed.

## Resources and translation review

The EDC legal-assistance page was fetched and confirms 415-659-9184 and 976 Mission Street; the HRCSF page confirms 415-703-8644 and its no-legal-advice limitation. Rent Board department/counseling and reporting pages also loaded. LawHelpCA reset the HTTP connection; its existing resource link and description remain unchanged, and the fetched AG page still directs tenants there. This is a resource-access limitation, not a failed legal source quotation. AmLegal’s resource URL is the same successfully browser-fetched ordinance URL. No issue in these three files has inline `translations`, so there are no inline translations to mark stale; any separately maintained copies of this changed English content need review.

## Checking checklist (methodology §4)

Repeat the checklist for each issue below. All boxes deliberately remain unchecked; only a person may change `verifiedBy` to `human`. These six entries have no questionnaire, eligibility rules or letter template; mark those checks not applicable after confirming that remains true.

### rent-increase-notice

- [ ] Open every source URL in a browser. It loads, is an official government page (or the SF code publisher), and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true` (currently no questionnaire).
- [ ] Render the letter with full and missing answers, checking tone and placeholders (currently no letter; confirm N/A).
- [ ] Run the three Task H scenarios and relevant date boundaries; these entries do not calculate deadlines or cap amounts. For notice review compare exactly 10% / above 10% and 30 / 90 days; for buyout review days 30, 45, 46 and 59 after the appropriate event; confirm lockout remains urgent.
- [ ] `pnpm test` passes.

### ca-rent-cap

- [ ] Open every source URL in a browser. It loads, is an official government page (or the SF code publisher), and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true` (currently no questionnaire).
- [ ] Render the letter with full and missing answers, checking tone and placeholders (currently no letter; confirm N/A).
- [ ] Run the three Task H scenarios and relevant date boundaries; these entries do not calculate deadlines or cap amounts. For notice review compare exactly 10% / above 10% and 30 / 90 days; for buyout review days 30, 45, 46 and 59 after the appropriate event; confirm lockout remains urgent.
- [ ] `pnpm test` passes.

### entry-without-notice

- [ ] Open every source URL in a browser. It loads, is an official government page (or the SF code publisher), and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true` (currently no questionnaire).
- [ ] Render the letter with full and missing answers, checking tone and placeholders (currently no letter; confirm N/A).
- [ ] Run the three Task H scenarios and relevant date boundaries; these entries do not calculate deadlines or cap amounts. For notice review compare exactly 10% / above 10% and 30 / 90 days; for buyout review days 30, 45, 46 and 59 after the appropriate event; confirm lockout remains urgent.
- [ ] `pnpm test` passes.

### lockout-or-threats

- [ ] Open every source URL in a browser. It loads, is an official government page (or the SF code publisher), and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true` (currently no questionnaire).
- [ ] Render the letter with full and missing answers, checking tone and placeholders (currently no letter; confirm N/A).
- [ ] Run the three Task H scenarios and relevant date boundaries; these entries do not calculate deadlines or cap amounts. For notice review compare exactly 10% / above 10% and 30 / 90 days; for buyout review days 30, 45, 46 and 59 after the appropriate event; confirm lockout remains urgent.
- [ ] `pnpm test` passes.

### sf-landlord-harassment

- [ ] Open every source URL in a browser. It loads, is an official government page (or the SF code publisher), and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true` (currently no questionnaire).
- [ ] Render the letter with full and missing answers, checking tone and placeholders (currently no letter; confirm N/A).
- [ ] Run the three Task H scenarios and relevant date boundaries; these entries do not calculate deadlines or cap amounts. For notice review compare exactly 10% / above 10% and 30 / 90 days; for buyout review days 30, 45, 46 and 59 after the appropriate event; confirm lockout remains urgent.
- [ ] `pnpm test` passes.

### sf-buyout-offer

- [ ] Open every source URL in a browser. It loads, is an official government page (or the SF code publisher), and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true` (currently no questionnaire).
- [ ] Render the letter with full and missing answers, checking tone and placeholders (currently no letter; confirm N/A).
- [ ] Run the three Task H scenarios and relevant date boundaries; these entries do not calculate deadlines or cap amounts. For notice review compare exactly 10% / above 10% and 30 / 90 days; for buyout review days 30, 45, 46 and 59 after the appropriate event; confirm lockout remains urgent.
- [ ] `pnpm test` passes.

## Validation

- `pnpm typecheck`: passed for both packages.
- `pnpm test`: passed, 36 shared tests and 48 web tests; all tests were also run without the Turborepo cache.
- `pnpm exec prettier --check .`: passed for the full repository.
- An independent exact-string comparison checks every final source against the fetched text; no source is marked human. No new issue or calculator was added.
