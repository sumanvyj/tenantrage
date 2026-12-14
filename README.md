# Tenant Rage

**Your landlord has lawyers. You have us.**

A tenant rights portal for California, with more for San Francisco. It turns state and local tenant law into guided workflows: find the problem you're having, see what the law says and when it applies, answer a few questions, and get a personalized action plan with a letter to your landlord.

**Live site:** https://tenantrage.org/

> [!IMPORTANT]
> The legal guides are researched and checked by AI, not reviewed by a lawyer or any other person. Every quote is matched against the official page, re-checked weekly, and each guide shows when its sources were last checked (with a warning after 90 days). See [docs/methodology.md](docs/methodology.md).

> [!NOTE]
> Tenant Rage provides AI-assisted legal information, not legal advice or representation. Laws change; verify with the linked sources or a tenant counselor.

## How it works

1. **Describe it.** Say what's happening in your own words, or add photos or a PDF of a letter from your landlord. The site suggests matching guides and shows you the dates and amounts it found, and uses only the ones you confirm. You can also search or browse by category, or start from "Rights you might not know you have".
2. **Understand.** Each of the 23 guides explains your rights in plain language, with eligibility, exceptions, next steps, evidence to keep, where to get help, official citations, related guides and the date its sources were checked. Urgent ones (an eviction notice, a lockout or threats, no heat, serious repairs, pests, mold) put free help first. The rent guides have a calculator for a rent increase, which saves nothing.
3. **Make a plan, if you want one.** Eleven guides (an eviction notice or court papers, unreturned deposit, unfair deposit charges, move-out inspection, unpaid deposit interest, lost housing services, entry without notice, repairs, no heat, pests, mold) also have a short questionnaire that fits the steps to your situation.
4. **Act.** Get an action plan: whether the protection may apply, a timeline of deadlines, next steps, an evidence checklist, an editable letter to your landlord when one could help, and where to get help.

It's a static site with no accounts, and no server code apart from the feedback form below. **Your answers never leave your device.** They're kept in the browser tab, so a refresh doesn't lose them, and closing the tab clears them. If you choose "Save on this device", they're kept in the browser's storage until you delete them; anyone using the same device could see them. They're never put in the URL. The AI prompts some guides offer to copy hold only the guide's own text, and copying one sends nothing; whatever a tenant then pastes into an AI chat goes to that service under its own terms. Photos and PDFs of letters are read on the device by bundled copies of Tesseract, libheif (for iPhone photos) and PDF.js, and are never uploaded. A Content Security Policy in [`index.html`](apps/web/index.html) blocks requests to any other site, with two exceptions: Cloudflare Web Analytics and the feedback form (both below). The readers' background workers have a stricter one, in [`_headers`](apps/web/public/_headers).

**Analytics.** Cloudflare adds its [Web Analytics](https://developers.cloudflare.com/web-analytics/) beacon to each page. It counts page views and measures load speed, uses no cookies or browser storage, and Cloudflare discards visitors' IP addresses. It doesn't run for visitors in the EU, UK or Switzerland. It reports each page's address and the previous one: which place, guide and language, like any visit to a page. It may also record the part after the `#`, which says only that someone is on a guide's questions or plan and, if they have more than one, its number. It never sees answers, which are never in an address.

The **feedback button** in the corner is the one thing that can send anything, and only when someone fills it in and presses Send. It posts the message, and page info if they leave that box ticked (the page address without the `#` part, language, browser, screen size, the build and the last error), to `/api/feedback` on this site, which files it as a public GitHub issue, so no GitHub account is needed. It never sends answers, complaint text or anything saved on the device, and nothing keeps a log of messages or addresses. Opening the form loads Cloudflare's Turnstile spam check. Builds without Turnstile set up link to a prefilled GitHub issue instead. See [`apps/worker`](apps/worker/README.md).

Under the hood, legal knowledge is **data, not code**:

```
 Legal research (dev time, AI-drafted + AI-checked)
            │
            ▼
 Catalog: TenantIssue[]  ──►  Engine: generateActionPlan()  ──►  UI
 (questions, rules,           (pure, deterministic; no           (React)
  steps, letter templates,     issue-specific logic)
  cited sources)
```

Adding a new legal workflow means adding catalog data, not writing new UI or logic.

## Languages

The app is available in English and San Francisco's required languages under its Language Access Ordinance: **中文** (Traditional Chinese), **Español**, **Filipino** and **Tiếng Việt**. The home page opens in the browser's language, and the header has a switcher. The language choice is remembered; answers are kept only as described above.

- **App text** lives in [`apps/web/src/i18n/messages/`](apps/web/src/i18n/messages). `en.ts` is the source; the other languages are type-checked against it, so a missing string fails `pnpm typecheck`. They are AI translations pending native-speaker review.
- **Legal content** can carry translations in the catalog (`TenantIssue.translations`), each marked `reviewedBy: 'human' | 'ai-only'`. Unreviewed (machine) translations are shown with a notice; issues without a translation appear in English with a notice. Rules and answers are the same in every language.
  - Translated lists (rule explanations, action steps, eligibility, exceptions, evidence) line up with the English lists by position. [`english-snapshot.json`](packages/shared/src/catalog/translations/english-snapshot.json) records the English each position was translated from, and a test fails when that English is reordered, inserted, removed or reworded. When it fails, re-check and fix the translations for the issues it lists, then run `pnpm translations:snapshot` to record the new English.
- **Addresses** say the language (`/es/…`; English has no prefix), so a link always opens in its own. Every page is built in every language, with `hreflang` links between them. Only the home page, `/`, follows the saved choice or the browser's language.
- **Describing a problem** works in all five languages, or a mix, by matching lists of phrases ([`phrases/`](apps/web/src/features/reader/phrases)) on the device. AI wrote and checked them. They will miss some wordings, so the eviction and lockout guides are always linked under the box.
- **Letters** stay in English, because landlords, courts and government agencies work in English. A translated copy is shown so the tenant knows what they're sending.

## Addresses

| Address                                  | Page                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------- |
| `/`                                      | Home: every guide, and the tenant's saved plans                           |
| `/california/`                           | The statewide guides                                                      |
| `/california/<guide>/`                   | A statewide guide                                                         |
| `/california/san-francisco/`             | San Francisco's guides, then the statewide ones                           |
| `/california/san-francisco/<guide>/`     | A San Francisco guide, or a statewide one with San Francisco's part added |
| `<guide>#questions`, `<guide>#plan`      | The tenant's questions and plan (`#plan-2` for a second one)              |
| `/es/…`, `/zh-hant/…`, `/fil/…`, `/vi/…` | Any of these in another language                                          |
| `/sf`                                    | Short link to San Francisco's page                                        |

Places are data ([`places.ts`](packages/shared/src/places.ts)); so is a guide's `slug`, if its address isn't its `id`. Don't change an `id`: saved answers are kept under it.

## Getting started

You'll need **Node 26** (pinned in [`.node-version`](.node-version)) and **pnpm 12** (pinned in `packageManager`). Any version manager that reads those works, e.g. nub, fnm, mise or Volta.

```sh
pnpm install
pnpm dev
```

Then open http://localhost:5173/.

### Commands

Run from the repo root. Each runs across all packages via [Turborepo](https://turborepo.com).

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `pnpm dev`          | Start the Vite dev server           |
| `pnpm build`        | Production build to `apps/web/dist` |
| `pnpm test`         | Run all tests                       |
| `pnpm typecheck`    | Type-check every package            |
| `pnpm format`       | Format everything with Prettier     |
| `pnpm format:check` | Check formatting without writing    |

After `pnpm build`, `pnpm test:reader` reads made-up letters in Chromium and WebKit, and checks that nothing is sent (`pnpm exec playwright install chromium webkit` first). `pnpm bench:ocr` measures how well the reader does on made-up letters of varying quality; run it before and after changing the reader.

Two more, for the legal catalog:

| Command                      | What it does                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| `pnpm check:sources`         | Re-check every quote against its official page (see [Source checks](#source-checks)) |
| `pnpm translations:snapshot` | Record the English that translations line up with (see [Languages](#languages))      |

`pnpm build` also fails if test fixtures end up in the production bundle.

## Project layout

```
apps/web/                      Vite + React app (@tenantrage/web)
  index.html                   Meta tags, icons, Content Security Policy
  public/                      Favicon, share image, manifest
  scripts/prerender.ts         Writes each page's HTML at build time
  public/ocr/                  Bundled photo reader (Tesseract, libheif) and licenses
  src/App.tsx                  Routing and wiring
  src/features/discovery/      Homepage, search, issue pages, header/footer
  src/features/reader/         Complaint box, photo and PDF reader, timeline
  src/features/resolution/     Questionnaire and action plan
  src/features/log/            Blank incident log to copy
  src/features/prompts/        Prompts to copy into an AI chat
  src/features/rent/           Rent increase calculator
  src/i18n/                    UI translations and catalog localization
  src/lib/                     Routing, page metadata, disclaimer, source-check status
  src/prerender.tsx            The build-time pages and sitemap
  src/styles/                  Design tokens and global styles

apps/worker/                   Cloudflare Worker: serves the site, files feedback as issues

packages/shared/               Shared TypeScript (@tenantrage/shared), no build step
  src/places.ts                The places guides are for, and their addresses
  src/types.ts                 The contract: issues, questions, rules, plans
  src/validate.ts              validateIssues(): catches broken catalog references
  src/fixtures.ts              Fake data for tests
  src/catalog/                 The legal catalog
  src/catalog/cities/          What each city adds to the statewide guides
  src/catalog/translations/    Catalog translations, one file per area
  src/engine/                  generateActionPlan(), timeline and renderTemplate()
  src/feedback.ts              How a feedback report becomes an issue (site and worker)

scripts/                       Source checker, bundle check, translation snapshot
docs/methodology.md            How guides are researched, checked and kept current
docs/verification/             Per-area source check reports
docs/translation-glossary.md   Key terms in all five languages
.github/workflows/             ci.yml (PRs), deploy.yml (main), check-sources.yml (weekly)
```

## Tech stack

- **TypeScript 7** in strict mode, with `noUncheckedIndexedAccess` and `verbatimModuleSyntax`
- **React 19** and **Vite 8**, with a small History API router and no router dependency
- **Vitest 5** with jsdom and Testing Library
- **pnpm 12** workspaces and **Turborepo 2**
- **Prettier** with single quotes
- **Tesseract**, **libheif** and **PDF.js** (WebAssembly, bundled) for reading photos and PDFs on the device. PDF.js loads only when someone picks a PDF
- **Playwright** for the weekly source checks and the letter reader's browser test (development only)
- **Cloudflare Workers** (static assets plus one API route), deployed by GitHub Actions

## Adding or changing a guide

Guides are data in [`packages/shared/src/catalog/`](packages/shared/src/catalog), shaped by [`types.ts`](packages/shared/src/types.ts) and checked by [`validate.ts`](packages/shared/src/validate.ts). Follow [docs/methodology.md](docs/methodology.md): fetch the official pages, quote them verbatim, have a second agent check the quotes, and record the result in [docs/verification/](docs/verification).

- A guide is statewide (`jurisdiction: 'CA'`) or for one city. A statewide guide rests on state law alone and names no city (tests check). What a city adds (its help, its own steps and exceptions, and their sources) goes in [`catalog/cities/`](packages/shared/src/catalog/cities), and `inPlace()` joins the two for that city's tenants, so state text is never copied.
- Every guide must be fully translated into all five languages; a test lists anything missing. Use the [glossary](docs/translation-glossary.md) for legal terms.
- `relatedIssueIds` links guides to each other. `featured` (a rank and a one-line hook) puts a guide under "Rights you might not know you have" on the home page; the hook must not say more than the sources support.
- New source URLs on codelibrary.amlegal.com need a baseline in [`scripts/source-versions.json`](scripts/source-versions.json).

## Contributing

- Branch from `main`, and run `pnpm format`, `pnpm typecheck` and `pnpm test` before you push.
- Relative imports use explicit `.ts`/`.tsx` extensions, type-only imports use `import type`, and components use named exports.
- No new runtime dependencies, external requests or analytics without discussion.
- Legal content: every claim needs an official source, and nothing is invented (deadlines, remedies or citations). See the rules in [docs/methodology.md](docs/methodology.md#2-rules-for-the-content).

## Source checks

Run `pnpm exec playwright install chromium` once, then `pnpm check:sources` to re-check every catalog quote against its linked page using headless Chromium (PDFs use PDF.js text extraction). Reports are written to `reports/source-check/report.json` and `report.md`, grouped by issue. A missing quote, failed fetch, or AmLegal version alert exits non-zero. Whitespace and curly/straight quote shapes are normalized only for comparison; `checkedOn` dates stay manual.

The independent [source-check workflow](.github/workflows/check-sources.yml) runs weekly and on demand, uploads reports, and opens or updates a `source-check` issue on failure. Review reported mismatches and law changes, then manually update [the version baseline](scripts/source-versions.json) after reviewing a new AmLegal edition. When every check passes, the workflow commits today's date to [`source-check-status.json`](apps/web/src/lib/source-check-status.json) and redeploys, which restarts each guide's 90-day out-of-date clock without changing any `checkedOn` date. New AmLegal URLs without a baseline also fail. This automated check replaces source sign-off, but a matching excerpt cannot detect every legal or interpretive change.

## Deployment

Every push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml): install, typecheck, test, check formatting, build, bundle the Worker, then a separate job that runs no repository code deploys both to Cloudflare. Pull requests and other branches run the same checks in [`ci.yml`](.github/workflows/ci.yml) without deploying. The site is served at the root of its custom domain, `tenantrage.org`, so Vite uses `base: '/'`.

The Worker ([`apps/worker`](apps/worker/README.md), which also has the setup steps) serves `apps/web/dist` as static assets: pages never run code and cost nothing. Only `/api/*` runs the Worker. HTTP headers (such as `frame-ancestors` and long caching for `/assets/`) are in [`public/_headers`](apps/web/public/_headers).

The build writes a real HTML file for each public page, so they load directly and work without JavaScript:

| Address                                   | Page                                                |
| ----------------------------------------- | --------------------------------------------------- |
| `/`                                       | Home                                                |
| `/issues/<id>/`                           | One guide, with its own title, description and text |
| `/case/#/issues/<case>/intake` or `/plan` | A tenant's questions and action plan                |
| anything else                             | `404.html`, served with a 404 status                |

Case pages share one empty file. Which guide and which case stay after the `#`, so they never reach the server, Cloudflare's request logs or a referrer (Web Analytics may record them; see above). Answers are never in any address. Cloudflare does see which guide pages are opened, like any web host.

### Feedback form

The form sends reports to `/api/feedback` on the site's Worker. The build turns it on when the repository has the Actions **variable** `TURNSTILE_SITE_KEY` (Settings → Secrets and variables → Actions → Variables), the Turnstile widget's public key, and then also adds Turnstile to the page's Content Security Policy. Without it, the form links to a prefilled GitHub issue instead.

### Search and link previews

`pnpm build` runs `vite build`, then renders [`src/prerender.tsx`](apps/web/src/prerender.tsx) in Node and [`scripts/prerender.ts`](apps/web/scripts/prerender.ts) writes the pages. Each page gets its own title, description, canonical URL and Open Graph tags between the `page-head` markers in `index.html`; [`src/lib/head.ts`](apps/web/src/lib/head.ts) builds them, and the app updates the same tags as the tenant moves between pages. Share images use [`og-image.png`](apps/web/public/og-image.png).

The pages carry schema.org data: the home page describes the app and lists the "Rights you might not know you have" guides as an `ItemList`, and each guide page is a `WebPage`. Case pages and the 404 page are marked `noindex`. The build also writes `sitemap.xml` with the home page and every guide, without `lastmod`, because the site doesn't track when each guide's content changed.

[`robots.txt`](apps/web/public/robots.txt) allows everything and points crawlers to the sitemap. The site's address is in `vite.config.ts` (`base`), `src/lib/head.ts` (`SITE_ORIGIN`), `index.html` and `public/robots.txt`; change all of them if the site moves.
