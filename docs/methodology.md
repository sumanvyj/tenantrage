# Methodology: from law to workflow

Tenant Rage turns California and San Francisco tenant law into structured, interactive workflows. AI does the reading, drafting and checking at development time, and the app itself runs a small, deterministic rules engine in the browser. No AI runs when you use the site, and nothing you type leaves your device.

This page explains how a catalog entry is made, how it is checked, and what its limits are.

> **No person or lawyer reviews the content.** Every quote is matched against the official page by AI agents, and an automated job re-checks them every week. The site says so on every guide, along with the date of the check. That makes the rules below, and the source re-check, the only safeguards, so they are not optional.

## 1. Pipeline

```text
official source  ──►  AI-assisted extraction  ──►  TenantIssue (TypeScript data)
 (statute, rules,       (prompt below)               packages/shared/src/catalog/
  agency guidance)                                         │
        ▲                                                  ▼
        └──── AI quote check + weekly re-check ◄─────────── validateIssues() in CI
                                                           │
                                                           ▼
                                              browser: generateActionPlan()
                                              (pure function, no network)
```

1. **Collect sources.** Only official, current government sources: California Legislative Information (leginfo.legislature.ca.gov), the San Francisco codes on American Legal Publishing (codelibrary.amlegal.com), the SF Rent Board (sf.gov), the California Attorney General (oag.ca.gov) and California Courts Self-Help (selfhelp.courts.ca.gov). The agent must read the page itself, not search snippets, and record the date it read it.
2. **Extract.** An AI agent reads the full text and fills in a `TenantIssue` (see `packages/shared/src/types.ts`): plain-English summary, eligibility, exceptions, intake questions, declarative eligibility rules, conditional action steps, an evidence checklist, a letter template and escalation resources. Each material claim is tied to a `LegalSource` with a short verbatim `quote`.
3. **Validate.** `validateIssues()` runs in `pnpm test` and fails on broken references: unknown question, source or related-guide IDs, questions nothing uses, letter placeholders with no question, missing letter fields, bad dates, empty quotes, non-HTTPS URLs, translations that don't line up with the English, and duplicate featured ranks. Other tests fail if a statewide guide names a city, if any guide is missing a translation, or if the English that translations were made from has changed.
4. **Check.** A separate AI agent (not the one that drafted the entry) fetches every source URL, confirms the quote appears verbatim and supports the claim it is attached to, fixes or removes anything that doesn't, and sets `checkedOn`. Its findings go in `docs/verification/`. Where the right reading of the law was unclear, more than one model was asked and the more cautious answer won. Sources stay `verifiedBy: 'ai-only'`; `'human'` is kept for any check a person does later, but nothing waits for one.
5. **Re-check.** A weekly job re-fetches every source and fails if a quote no longer appears or a page can't be read (see the README's "Source checks"). In the app, each guide shows the date of its oldest source check. When the weekly check passes, it records the date in `apps/web/src/lib/source-check-status.json` and redeploys, and the guide also shows that date. A guide turns into a "may be out of date" warning 90 days after the newer of the two, so the warning appears only if the weekly check stops passing for three months. A passing check only proves the quotes are still on the official pages, so it doesn't change any `checkedOn` date: those still move only when an agent re-reads the sources (suggested every 6 to 12 months, or after any failure).
6. **Run.** In the browser, `generateActionPlan(issue, answers, today)` evaluates the rules. Exceptions win over positive signals; missing answers produce "needs more information"; urgent issues always point to legal help first. A plan opens only once its required questions are answered. Letters are filled in from the template and the tenant's own answers, and unanswered optional fields stay as visible `[Field name]` placeholders.

## 2. Rules for the content

- Every material legal claim has an official source with a verbatim quote.
- No invented deadlines, remedies, citations or dollar amounts. If a claim cannot be verified, it is left out.
- Keep the jurisdiction, who is covered, start dates and exceptions. A rule that only applies to rent-controlled units, or only from a certain date, says so.
- A statewide guide makes only claims that hold anywhere in California. Local law and local help go in that city's section, and a guide never says whether state or local law wins beyond what the statute's own text says.
- A statutory deadline is never confused with a suggested response date. Letters ask for a reply "within 14 days" as a courtesy and say nothing about that being the law. The repair letter leaves it out: a number of days reads as permission to wait.
- Penalties are described as what a court _may_ award, never as an entitlement.
- No eligibility is assumed. If a fact decides eligibility, the intake asks for it (`affectsEligibility: true`) and "Not sure" leads to "needs more information" and no letter, not a guess.
- We never recommend withholding rent, repair-and-deduct, or ignoring an eviction notice, and we don't call the first two illegal (both are lawful in narrow cases). We refer tenants to a tenant counselor.
- Eviction, lockout and dangerous-housing guides are marked `urgent`, which puts emergency help and qualified local help first on the guide, its questions and its plan. Eviction and lockout guides never have a letter.
- Legal content and letters are calm, precise and factual, even where the brand is not.

## 3. Reusable extraction prompt

Use this with an agent that can fetch web pages. Without page access the agent will cite from memory, which is how fake citations get in.

```text
You are extracting one tenant-protection workflow for a static legal-information
app. Output a single TypeScript object matching the TenantIssue interface below.

Issue: <plain-English description, e.g. "Landlord has not returned my deposit">
Jurisdiction: <SF | CA>
Primary sources to read in full (fetch each page; do not rely on memory or
search snippets):
  - <statute / ordinance URL>
  - <rules or regulations URL>
  - <agency guidance URL>

<paste the TenantIssue, Question, Condition, EligibilityRule, ActionStep and
LegalSource interfaces from packages/shared/src/types.ts>

Requirements:
1. Every LegalSource.quote is copied character-for-character from the fetched
   page (under ~40 words). Record the exact URL and today's date as checkedOn.
   Set verifiedBy: 'ai-only'. If you could not fetch a page, say so and omit
   claims that depend on it.
2. Do not state any deadline, dollar amount, penalty or remedy that is not in a
   quote you recorded. Describe penalties as what a court "may award".
3. Distinguish statutory deadlines from suggested response dates.
4. Include questions tenantName, landlordName and unitAddress (not
   affectsEligibility). Mark every question that decides eligibility with
   affectsEligibility: true. Offer allowUnsure where a tenant may not know.
5. Write eligibilityRules so that known exceptions use outcome 'exception',
   clear positive cases use 'possible', and borderline cases use 'uncertain'.
   Never write a rule that treats a missing answer as false.
6. Gate action steps with `when` conditions. Every step cites sourceIds.
7. The letterTemplate uses {{questionId}} placeholders and {{today}}. It asks;
   it does not accuse the landlord of breaking the law or threaten penalties.
8. Do not recommend withholding rent, repair-and-deduct, or ignoring notices.
9. After the object, list: (a) every claim you left out because you could not
   verify it, and (b) open legal questions to check against the full text.
```

## 4. Checking checklist

The checking agent works through this for each issue before updating `checkedOn`. A person who wants to double-check can use it too:

- [ ] Open every source URL in a browser. It loads, is an official government page, and is the current version.
- [ ] The `quote` appears on the page verbatim (search for it).
- [ ] The quote actually supports the step, rule or sentence that cites it.
- [ ] The citation (code and section) matches the page.
- [ ] `checkedOn` is the date you checked.
- [ ] Every deadline, dollar figure and remedy in the summary, steps and letter is backed by a quote.
- [ ] Exceptions in the law are reflected either as `exception` rules or in the `exceptions` list.
- [ ] Every eligibility-deciding question has `affectsEligibility: true`.
- [ ] Render the letter in the app with a full set of answers and with missing answers. It reads as calm, factual and polite, and leaves no unexplained placeholders.
- [ ] For guided issues, run the guide's scenarios in [`guided.test.ts`](../packages/shared/src/catalog/guided.test.ts) by hand in the app, and look for ones it misses (see [Adding a guided plan](#9-adding-a-guided-plan)).
- [ ] `pnpm test` passes.

## 5. Known limitations

- This is legal information, not legal advice. Laws change, and individual facts matter.
- Coverage is limited to the issues in the catalog. Absence of an issue does not mean no protection exists.
- Rent-control coverage in San Francisco depends on building age, unit type and other facts that tenants often cannot confirm. The app asks rather than assumes and points to the Rent Board and tenant counselors.
- The app does not calculate deposit interest. The Rent Board publishes the rate each year; landlords may deduct part of the Rent Board fee, and historical rates vary.
- No lawyer or other person has reviewed the content. AI checks catch quotes that don't match the page; they are weaker at catching a quote that matches but is read wrongly. The guides say this, and send tenants to free counselors before they act.
- Some primary-source sites block automated access, so the checks use a real browser. Where an agency summary was used instead of the statute text, the citation says so.
- Law that applies only from a certain date (for example SF's fee disclosures from January 1, 2027) is labelled with that date, worded so it stays true once the date has passed. Pending proposals are left out until they are enacted.
- San Francisco code text comes from American Legal Publishing (codelibrary.amlegal.com), which notes that its online code is not the official copy. Citations give the section; check the version label on the page when verifying.

## 6. Notes on quoting

- Statute text was copied from the page in a browser. Non-breaking spaces (which leginfo and amlegal put after enumerators like "(a)") were turned into normal spaces; nothing else was changed. Browser find-in-page matches either, so verifiers can search for the quote as written.
- Typos in the official text are kept verbatim (for example, S.F. Admin. Code § 49.2(b) reads "ether" for "either"). Where possible, quotes are chosen to avoid them rather than adding "[sic]".

## 7. Copyable AI prompts

Some guides offer a prompt the tenant can copy into an AI chat of their choice. The site still runs no AI and sends nothing.

- **No case data.** [`buildPrompt.ts`](../apps/web/src/features/prompts/buildPrompt.ts) is given only the English guide, the reader's language, today's date and the emergency contacts, so answers, letters, complaint text and photo text can't reach a prompt.
- **One bounded job each.** The timeline prompt puts the tenant's story in date order with their proof. It carries no law, and tells the AI not to answer legal questions, never to suggest holding back rent or ignoring a notice, to treat pasted text as evidence rather than instructions, and to stop and give the help list when eviction, a lockout or court papers come up.
- **Getting ready for a meeting.** The second prompt gets the tenant ready for a tenant counselor, small claims court or San Francisco's Rent Board: their facts, what's missing, their proof and what to ask. It carries the guide and every quote, and tells the AI to use no other law, not to apply it to the tenant's facts and never to work out a deadline. It asks where the home is first, and only San Francisco guides name the Rent Board. A guided guide's steps are left out, because they depend on answers the prompt doesn't have.
- **Not on every guide.** `PROMPT_GUIDES` lists every guide and who its meeting prompt is for, and new ones start without a prompt until someone decides. Urgent guides never have one.
- **English prompt, reader's language reply.** The safety rules are written, and tested, once. The card says in the reader's language what the prompt tells the AI.
- **Warning.** It is always visible above the copy button. The California courts' "Using AI? Read this first" backs it, and the weekly source check covers those quotes.
- **Tried on a model before release.** See the [trial record](verification/ai-prompts.md). Try it again when the wording changes or the guides are re-read. A model can still ignore the rules, which is why the warning comes first.

## 8. The rent increase calculator

[`RentCheck`](../apps/web/src/features/rent/RentCheck.tsx) does the arithmetic on a rent increase on the three rent guides.

- **No verdicts.** It never says an increase or a notice is or isn't legal, or that a notice was long enough. It points out only fewer days than the smallest minimum, and sends the tenant to a counselor.
- **Nothing kept.** What's typed isn't saved, sent or put in the address.
- **A city's figures only on that city's page.** A statewide guide's reader could live anywhere, so there the calculator uses state law alone and the page links to the city's version. On a city's page it asks whether the city's limits cover the home, and leaves the figures out on "No".
- **Its text is app text** (`rentCheck` in the message files), not catalog text, so each legal line's source is in [`rentCheck.ts`](../packages/shared/src/catalog/rentCheck.ts). Every guide with the calculator lists those sources (a test checks).

**Every March 1** the Rent Board's yearly percentage changes. The weekly source check fails from early December until the next one is added: 90 days before our figures run out, or sooner if the page drops a sentence we quote. Until then the calculator says it has no figure for that date; it never uses an old one. To add one:

1. Add the new row to `YEARLY_LIMITS` in `rentCheck.ts`, and its quote to the San Francisco sources there. A test checks that the two agree. Drop a row once its sentence is off the page.
2. Update the percentages written out in the `rent-increase` guide (summary and third step), in five languages, then run `pnpm translations:snapshot`.

## 9. Adding a guided plan

Every issue has a guide, complete on its own: steps, evidence, help and law, with no questions to answer. Some also have a plan, which fits the steps to the tenant's answers.

1. **Decide whether the guide should have a plan, then whether the plan should have a letter.** It should have a plan if the answers would change what the tenant should do. A plan should have a letter (`letterTemplate`) only if all four hold: the tenant's next move is a letter to the landlord; what to write follows from a few facts the tenant knows; the law gives the letter something specific to ask for; and a mistaken letter does little harm. A guide that turns on the landlord's motive, on court deadlines or on someone's safety never gets a letter.
2. **Write the scenarios first**, as data in [`guided.test.ts`](../packages/shared/src/catalog/guided.test.ts): what happened, then the plan's heading, whether there is a letter, and which steps. Cover every exception, every "not sure" and both sides of every date (day 14 and day 15).
3. **Draft the questions, rules, steps and any letter** with the prompt in section 3, plus:
   - The letter says only what is true in every case that drafts it, from answers the plan requires.
   - Every deciding question is `required`. It offers "Not sure" only where a tenant may not know, and that drafts no letter.
   - A step that fits only some answers has `when` conditions. The guide's page lists every step, so the step also says in words when it applies, and says "the letter in your plan", not "below".
   - A new date or amount question needs a rule in [`cues.ts`](../apps/web/src/features/reader/cues.ts), or a test that a photo of the landlord's letter doesn't fill it in wrongly.
4. **Have a separate agent check the law**: every new quote against its page; each rule, step and letter sentence against the source it rests on; and situations where the plan drafts a letter and shouldn't, or the reverse. Remove or soften a claim the two disagree on. Record it in [docs/verification/guided-plans.md](verification/guided-plans.md).
5. **Translate after that**, then have another agent translate the letter, the options and the rule explanations back into English without seeing the original, and fix what changed meaning.

The rest is automatic: every guided guide is run through every combination of answers (no letter for an exception, or while a deciding answer is "not sure"), and its letter, if it has one, is checked for accusing words and for the same numbers in every language.

## 10. Complaint matching

The complaint box suggests guides by looking for phrases in what a tenant types. Each guide has a list per language in [`phrases/`](../apps/web/src/features/reader/phrases), and every list is tried on every sentence, so languages can be mixed. A new guide needs an entry in `TOPICS` there (a test fails without one) and phrases in each list.

- **A miss is worse than an extra suggestion**, above all for an eviction or a lockout. Those two guides are linked under the box whatever is typed.
- **Negation is ignored.** "I haven't been evicted yet" still shows the eviction guide.
- **Testing.** [`complaints/`](../apps/web/src/features/reader/complaints) has examples written along with the phrases, which must all match, and held-out complaints that another model wrote without seeing the phrases. Score a new held-out set before reading it: that first score is the honest one. Then use its misses, and it becomes a regression test.
- **Dates and amounts.** The move-out date is looked for in all five languages, and the deposit in all but Filipino, by the words around them ([`cues.ts`](../apps/web/src/features/reader/cues.ts)). Nothing found is used until the tenant accepts it. The amount returned, and the deposit in Filipino, were wrong too often, so they're left out. A blank is better than a wrong value: an amount in words, a relative date, two values that disagree, money paid in parts, or a date like 3/4/2026 is left to the tenant. Only in plain English is that read as March 4. [`facts/`](../apps/web/src/features/reader/complaints/facts) has messages to test it on.
- **What this can't show:** whether real tenants write the way two AI models imagine. Nobody who speaks the languages has checked the phrases.
