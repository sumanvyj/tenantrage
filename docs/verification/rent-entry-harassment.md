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

## Plain-English rewrite review 2026-12-08

Compared every tenant-facing text field in the assigned issues with commit `021c900`, including question labels/help/options, rule explanations, action steps, evidence, letter text and resource descriptions. Sources, identifiers, rule conditions, and workflow metadata were left unchanged. All corrected fields were also corrected at the same index in Spanish, Traditional Chinese, Filipino, and Vietnamese; translation terminology and AI-only review labels are retained.

| Issue                  | Text fields checked | Fields corrected | Fields found fine |
| ---------------------- | ------------------: | ---------------: | ----------------: |
| rent-increase-notice   |                  23 |                1 |                22 |
| ca-rent-cap            |                  29 |                3 |                26 |
| entry-without-notice   |                  24 |                2 |                22 |
| lockout-or-threats     |                  25 |                2 |                23 |
| sf-landlord-harassment |                  26 |                1 |                25 |
| sf-buyout-offer        |                  28 |                3 |                25 |

Counts are individual string fields, including unchanged fields. Multiple defects in one field count once: the lockout summary restores both consent scope and damages scope, and the buyout cancellation step restores both timely delivery and the additional-rights advice caveat.

### rent-increase-notice: `actionSteps.1.description`

- **Before rewrite:** For periodic tenancies, check all increases in the preceding 12 months: 10% or less generally requires 30 days; more than 10% generally requires 90 days. Ask a counselor about mailed notices, required recertification and longer contractual notice periods.
- **After rewrite:** For periodic tenancies, add up all rent increases in the 12 months before the new rent takes effect. A total increase of 10% or less generally needs at least 30 days’ notice, and more than 10% generally needs at least 90 days. Ask a tenant counselor how to count days for mailed notices, required recertifications, or longer notice periods in your lease or another agreement.
- **Now:** For periodic tenancies, check the proposed increase together with all other increases in the 12 months before it takes effect. A total increase of 10% or less generally needs at least 30 days’ notice, and more than 10% generally needs at least 90 days. Ask a tenant counselor how to count days for mailed notices, required recertifications, or longer notice periods in your lease or another agreement.
- **Reason:** The proposed increase must be included, not only earlier increases; avoid suggesting addition of percentage figures with potentially different baselines.

### ca-rent-cap: `summary`

- **Before rewrite:** For covered homes, Civil Code § 1947.12 (AB 1482) limits increases over any 12-month period using the formula “5 percent plus the percentage change in the cost of living, or 10 percent, whichever is lower,” applied to the lowest gross rental rate in the preceding 12 months. Coverage has detailed exemptions, including ownership and written-notice requirements for separately alienable homes. More protective local rent control is separate. This entry does not calculate a cap or determine coverage. The current section is operative April 1, 2024 and is scheduled to be repealed January 1, 2030.
- **After rewrite:** Check first whether San Francisco rent control covers your home, and ask a tenant counselor if California’s statewide cap applies. For covered homes, Civil Code § 1947.12 (AB 1482) limits rent increases over any 12-month period to 5% plus the percentage change in the cost of living, or 10%, whichever is lower. That limit is based on the lowest gross rent charged for your unit during the 12 months before the increase takes effect. Detailed exemptions apply, including strict owner and written-notice rules for properties that can be sold separately (such as houses and condos). Stricter local rent control laws are separate. This guide does not calculate your cap or confirm whether your home is covered. The current law took effect April 1, 2024, and is scheduled to end on January 1, 2030.
- **Now:** Check first whether San Francisco rent control covers your home, and ask a tenant counselor if California’s statewide cap applies. For covered homes, Civil Code § 1947.12 (AB 1482) limits rent increases over any 12-month period to 5% plus the percentage change in the cost of living, or 10%, whichever is lower. That limit is based on the lowest gross rent charged for your unit during the 12 months before the increase takes effect. Detailed exemptions apply, including strict owner and written-notice rules for properties that can be sold separately (such as houses and condos). Stricter local rent control laws are separate. This guide does not calculate your cap or confirm whether your home is covered. The current section became operative on April 1, 2024, and is scheduled to be repealed on January 1, 2030.
- **Reason:** An operative date is distinct from the enactment’s effective date.

### ca-rent-cap: `exceptions.3`

- **Before rewrite:** Housing issued a certificate of occupancy within the previous 15 years, unless it is a mobilehome.
- **After rewrite:** Newer buildings that received their certificate of occupancy (official approval to live in the building) within the past 15 years, unless the home is a mobilehome.
- **Now:** Housing issued a certificate of occupancy within the past 15 years, unless it is a mobilehome.
- **Reason:** The statutory test concerns housing issued a certificate, not whether the building itself is newer.

### ca-rent-cap: `actionSteps.1.description`

- **Before rewrite:** Ask a counselor to review the ownership, exemption notice, certificate of occupancy and any affordable housing restriction. A house or condo is not automatically exempt.
- **After rewrite:** A house or condo is not automatically exempt. Ask a tenant counselor to check who owns the property, whether you got the required written exemption notice, when the building got its certificate of occupancy, and whether any affordable housing rules apply.
- **Now:** A house or condo is not automatically exempt. Ask a tenant counselor to check who owns the property, whether you got the required written exemption notice, when the housing was issued a certificate of occupancy, and whether any affordable housing rules apply.
- **Reason:** Restore the housing/certificate inquiry rather than a building-age inquiry.

### entry-without-notice: `eligibility.1`

- **Before rewrite:** Your landlord or their agent came in without proper notice.
- **After rewrite:** Your landlord, or someone acting for them, came into your home without proper notice or a permitted reason.
- **Now:** Your landlord, or someone acting for them, came into your home without proper notice.
- **Reason:** Remove the new alternative eligibility ground; the guide’s eligibility previously concerned improper notice.

### entry-without-notice: `exceptions.1`

- **Before rewrite:** For purchaser showings, oral notice is allowed if the required written sale notice was given within 120 days; 24 hours is presumed reasonable, and written evidence must be left inside after entry.
- **After rewrite:** If the landlord is showing the home to buyers, spoken notice (in person or by phone) is allowed if the landlord gave you written notice within 120 days before the spoken notice that the property is for sale. Twenty-four hours is presumed reasonable, and the landlord or agent must leave written proof of the visit inside your unit at the time of entry.
- **Now:** If the landlord is showing the home to buyers, spoken notice (in person or by phone) is allowed if the landlord gave you written notice within 120 days before the spoken notice that the property is for sale and that the landlord or agent may contact you orally to arrange showings. Twenty-four hours is presumed reasonable, and the landlord or agent must leave written proof of the visit inside your unit at the time of entry.
- **Reason:** The rewritten explanation of the required sale notice omitted its required warning that oral showing notices may follow; confirmed in the full text of § 1954(d)(2).

### lockout-or-threats: `summary`

- **Before rewrite:** Get local legal help today. Civil Code § 789.3 prohibits willful utility interruptions and lockouts intended to terminate a residential tenancy, and also addresses removing doors, windows or belongings. San Francisco law also prohibits bad-faith threats of physical harm. A landlord must use the legal eviction process. A court may award damages for a violation; ask a lawyer about urgent relief and returning to your home.
- **After rewrite:** Get local legal help today—and call 911 first if you are in danger. Your landlord cannot force you out on their own; they must use the legal eviction process in court. Under Civil Code § 789.3, a landlord may not willfully shut off your utilities, lock you out, remove outside doors or windows, or take your belongings without your prior written consent in order to make you move out. San Francisco law also bans landlords from threatening you with physical harm in bad faith. A court may award damages (money to cover your losses) if your landlord breaks these laws. Ask a lawyer right away about getting back into your home and asking a court for urgent protection.
- **Now:** Get local legal help today—and call 911 first if you are in danger. Your landlord cannot force you out on their own; they must use the legal eviction process in court. Under Civil Code § 789.3, a landlord may not willfully shut off your utilities, lock you out, or remove outside doors or windows in order to make you move out. The law also addresses taking your belongings without your prior written consent for that purpose, subject to the personal-property procedure exception below. San Francisco law also bans landlords from threatening you with physical harm in bad faith. A court may award damages if your landlord breaks these laws. Ask a lawyer right away about getting back into your home and asking a court for urgent protection.
- **Reason:** Scope the prior-written-consent qualification only to removal of property, not utilities, access, doors or windows; remove the gloss limiting damages to compensation for losses.

### lockout-or-threats: `exceptions.0`

- **Before rewrite:** A sheriff can remove a tenant after a court judgment. If you have court papers or a sheriff notice, get legal help right away.
- **After rewrite:** A sheriff or other legal authority can remove a tenant after a court judgment. If you received court papers or a sheriff’s notice, get legal help right away.
- **Now:** A sheriff can remove a tenant after a court judgment. If you received court papers or a sheriff’s notice, get legal help right away.
- **Reason:** Restore the specific enforcing official instead of the undefined broader category added by the rewrite.

### sf-landlord-harassment: `summary`

- **Before rewrite:** San Francisco’s Rent Ordinance (Section 37.10B) lists things a landlord, or anyone working for them, may not do in bad faith. These include cutting off services, refusing required repairs, abusing the right to enter, threatening physical harm, and refusing lawful rent payments. You can report harassment to the Rent Board, and some kinds (cutting services or failing to repair) can support a petition for a rent reduction. A court may award damages for violations. A tenant counselor or lawyer can help you decide what to do.
- **After rewrite:** Keep a dated log of what happens, and talk to a tenant counselor or lawyer about your options. Under San Francisco’s Rent Ordinance (S.F. Admin. Code § 37.10B), your landlord—and anyone working for them—may not harass you by doing certain listed acts in bad faith. These include cutting off required housing services, failing to make required repairs, abusing the right to enter your home, threatening physical harm, refusing to accept a lawful rent payment, or asking for private information like your citizenship status or Social Security number. You can report harassment to the SF Rent Board. If the harassment involves cut services or missed repairs, you may also be able to ask the Rent Board for a rent reduction. A court may award damages for violations.
- **Now:** Keep a dated log of what happens, and talk to a tenant counselor or lawyer about your options. Under San Francisco’s Rent Ordinance (S.F. Admin. Code § 37.10B), your landlord—and anyone working for them—may not harass you by doing certain listed acts in bad faith. These include cutting off required housing services, failing to make required repairs, abusing the right to enter your home, threatening physical harm, refusing to accept a lawful rent payment, or requesting information that violates your right to privacy, including your citizenship status or Social Security number. You can report harassment to the SF Rent Board. If the harassment involves cut services or missed repairs, you may also be able to ask the Rent Board for a rent reduction. A court may award damages for violations.
- **Reason:** The quoted prohibition requires a request that violates the tenant’s right to privacy; private information alone is a broader category.

### sf-buyout-offer: `shortDescription`

- **Before rewrite:** You don’t have to accept a buyout. San Francisco landlords must give you a disclosure first, and you can cancel within 45 days.
- **After rewrite:** You do not have to accept a buyout. In San Francisco, your landlord must give you a disclosure form before talks begin, and you generally have 45 days after signing to cancel.
- **Now:** You do not have to accept a buyout. In San Francisco, your landlord must give you a disclosure form before talks begin, and you generally have through the 45th day after all parties sign to cancel.
- **Reason:** The ordinary rescission clock starts after execution by all parties, not merely the tenant’s signature.

### sf-buyout-offer: `exceptions.2`

- **Before rewrite:** The 45-day period is not an absolute limit for defective agreements: § 37.9E(f) permits rescission at any time for specified failures. Ask a lawyer before assuming your rights have expired.
- **After rewrite:** The 45-day deadline does not always end your right to cancel. Under S.F. Admin. Code § 37.9E(f), an agreement that misses required items is not effective and may be canceled at any time. Ask a lawyer before assuming your time has run out.
- **Now:** The 45-day deadline does not always end your right to cancel. Under S.F. Admin. Code § 37.9E(f), an agreement that fails the specified requirements in subsections (f)(1)–(5) is not effective and may be canceled at any time. Ask a lawyer before assuming your time has run out.
- **Reason:** The unlimited rescission provision concerns specified statutory failures, not every possible missing item.

### sf-buyout-offer: `actionSteps.4.description`

- **Before rewrite:** The ordinary rescission period runs through the 45th day after all parties sign. Hand deliver, email or mail a statement to the landlord within that period and keep proof. Ask a lawyer promptly about defective agreements and any additional rights.
- **After rewrite:** You normally have up to and including 45 days after everyone signs to cancel (rescind). Hand-deliver, email, or mail a statement to your landlord saying you have canceled (rescinded) the buyout agreement, and keep proof. If you think the agreement is missing required terms or initials, ask a lawyer right away about your right to cancel.
- **Now:** You normally have up to and including 45 days after everyone signs to cancel (rescind). Within that period, hand-deliver, email, or mail a statement to your landlord saying you have canceled (rescinded) the buyout agreement, and keep proof. Ask a lawyer promptly about defective agreements and any additional rights.
- **Reason:** Restore explicit service within the rescission period and the broader advice caveat about defective agreements and additional rights.

Re-read the full official [Civil Code § 1954](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1954.) and [§ 789.3](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=789.3.) in the Orca browser after the web-fetch tool could not load LegInfo. Section 1954(d)(2) confirms the omitted oral-contact warning; § 789.3(b)(3) scopes prior written consent to property removal, and (c) includes a separate statutory award as well as actual damages. The full official § 1947.12 text was also re-read in the Orca browser and confirms the operative date and housing/certificate wording. The current [harassment ordinance](https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-16480) and [buyout ordinance](https://codelibrary.amlegal.com/codes/san_francisco/latest/sf_admin/0-0-0-49496) were also opened; privacy, defective-agreement and rescission corrections track their quoted requirements.

No unresolved interpretation is needed for these corrections; the existing individual-case legal questions above remain. This review does not mark any content as human-verified.

Validation passed: `pnpm typecheck`; `pnpm test` (7 source-check script tests, 43 shared tests including translation completeness, and 54 web tests); `pnpm exec prettier --check .`; and `pnpm check:sources` (303/303 quotes across 47 URLs, no missing quotes, fetch failures or version alerts). Source objects, identifiers, questions, eligibility rules, workflows, action source references and conditions were also compared with the pre-review snapshot and are unchanged.
