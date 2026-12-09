# Rage Against the Landlord

**Your landlord has lawyers. You have us.**

A tenant rights portal for San Francisco. It turns local and California tenant law into guided workflows: find the problem you're having, see what the law says and when it applies, answer a few questions, and get a personalized action plan with a letter to your landlord.

**Live site:** https://sumanvyj.github.io/rage-against-the-landlord/

> [!IMPORTANT]
> The legal guides are researched and checked by AI, not reviewed by a lawyer or any other person. Every quote is matched against the official page, re-checked weekly, and each guide shows when its sources were last checked (with a warning after 90 days). See [docs/methodology.md](docs/methodology.md).

> [!NOTE]
> Rage Against the Landlord provides AI-assisted legal information, not legal advice or representation. Laws change; verify with the linked sources or a tenant counselor.

## How it works

1. **Describe it.** Say what's happening in your own words, or add a photo of a letter from your landlord. The site suggests matching guides and fills in what it can (dates, amounts) for you to confirm. You can also search or browse by category, or start from "Rights you might not know you have".
2. **Understand.** Each of the 23 guides explains your rights in plain language, with eligibility, exceptions, official citations, related guides and the date its sources were checked. Urgent ones (an eviction notice, a lockout or threats, no heat, serious repairs, pests) put free help first.
3. **Build your case.** For guided issues (unreturned deposit, unpaid deposit interest, lost housing services), answer a short questionnaire.
4. **Act.** Get an action plan: whether the protection may apply, a timeline of deadlines, next steps, an evidence checklist, an editable letter to your landlord and where to get help.

It's a fully static site with no backend, accounts or analytics. **Your answers never leave your device.** They're kept in the browser tab, so a refresh doesn't lose them, and closing the tab clears them. If you choose "Save on this device", they're kept in the browser's storage until you delete them; anyone using the same device could see them. Nothing is put in the URL. Photos are read on the device by a bundled copy of Tesseract (and libheif for iPhone photos) and are never uploaded. A Content Security Policy in [`index.html`](apps/web/index.html) blocks requests to any other site.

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

The app is available in English and San Francisco's required languages under its Language Access Ordinance: **中文** (Traditional Chinese), **Español**, **Filipino** and **Tiếng Việt**. It picks the browser's language and offers a switcher in the header. The language choice is remembered; answers are kept only as described above.

- **App text** lives in [`apps/web/src/i18n/messages/`](apps/web/src/i18n/messages). `en.ts` is the source; the other languages are type-checked against it, so a missing string fails `pnpm typecheck`. They are AI translations pending native-speaker review.
- **Legal content** can carry translations in the catalog (`TenantIssue.translations`), each marked `reviewedBy: 'human' | 'ai-only'`. Unreviewed (machine) translations are shown with a notice; issues without a translation appear in English with a notice. Rules and answers are the same in every language.
  - Translated lists (rule explanations, action steps, eligibility, exceptions, evidence) line up with the English lists by position. [`english-snapshot.json`](packages/shared/src/catalog/translations/english-snapshot.json) records the English each position was translated from, and a test fails when that English is reordered, inserted, removed or reworded. When it fails, re-check and fix the translations for the issues it lists, then run `pnpm translations:snapshot` to record the new English.
- **Letters** stay in English, because landlords, courts and the Rent Board work in English. A translated copy is shown so the tenant knows what they're sending.

## Getting started

You'll need **Node 26** (pinned in [`.node-version`](.node-version)) and **pnpm 12** (pinned in `packageManager`). Any version manager that reads those works, e.g. nub, fnm, mise or Volta.

```sh
pnpm install
pnpm dev
```

The dev server runs on `$SESH_SESSION_PORT` when set (see [Sesh](#working-with-sesh)), otherwise on port 5173. The app lives under the same subfolder as on GitHub Pages: http://localhost:5173/rage-against-the-landlord/.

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

Two more, for the legal catalog:

| Command                      | What it does                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| `pnpm check:sources`         | Re-check every quote against its official page (see [Source checks](#source-checks)) |
| `pnpm translations:snapshot` | Record the English that translations line up with (see [Languages](#languages))      |

`pnpm build` also fails if test fixtures end up in the production bundle.

## Project layout

```
apps/web/                      Vite + React app (@ratl/web)
  index.html                   Meta tags, icons, Content Security Policy
  public/                      Favicon, share image, manifest
  scripts/prerender.ts         Writes each page's HTML at build time
  public/ocr/                  Bundled photo reader (Tesseract, libheif) and licenses
  src/App.tsx                  Routing and wiring
  src/features/discovery/      Homepage, search, issue pages, header/footer
  src/features/reader/         Complaint box, photo reader, timeline
  src/features/resolution/     Questionnaire and action plan
  src/i18n/                    UI translations and catalog localization
  src/lib/                     Routing, page metadata, disclaimer, source-check status
  src/prerender.tsx            The build-time pages and sitemap
  src/styles/                  Design tokens and global styles

packages/shared/               Shared TypeScript (@ratl/shared), no build step
  src/types.ts                 The contract: issues, questions, rules, plans
  src/validate.ts              validateIssues(): catches broken catalog references
  src/fixtures.ts              Fake data for tests
  src/catalog/                 The legal catalog
  src/catalog/translations/    Catalog translations, one file per area
  src/engine/                  generateActionPlan(), timeline and renderTemplate()

scripts/                       Source checker, bundle check, translation snapshot
docs/methodology.md            How guides are researched, checked and kept current
docs/verification/             Per-area source check reports
docs/translation-glossary.md   Key terms in all five languages
.github/workflows/             ci.yml (PRs), deploy.yml (main), check-sources.yml (weekly)
.sesh/config.json              Worktree setup for Sesh
```

## Tech stack

- **TypeScript 7** in strict mode, with `noUncheckedIndexedAccess` and `verbatimModuleSyntax`
- **React 19** and **Vite 8**, with a small History API router and no router dependency
- **Vitest 5** with jsdom and Testing Library
- **pnpm 12** workspaces and **Turborepo 2**
- **Prettier** with single quotes
- **Tesseract** and **libheif** (WebAssembly, bundled) for reading photos on the device
- **Playwright** and **PDF.js** for the weekly source checks (development only)
- **GitHub Pages**, deployed by GitHub Actions

## Adding or changing a guide

Guides are data in [`packages/shared/src/catalog/`](packages/shared/src/catalog), shaped by [`types.ts`](packages/shared/src/types.ts) and checked by [`validate.ts`](packages/shared/src/validate.ts). Follow [docs/methodology.md](docs/methodology.md): fetch the official pages, quote them verbatim, have a second agent check the quotes, and record the result in [docs/verification/](docs/verification).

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

Every push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml): install, typecheck, test, check formatting, build, then publish `apps/web/dist` to GitHub Pages. Pull requests and other branches run the same checks in [`ci.yml`](.github/workflows/ci.yml) without deploying. Vite uses `base: '/rage-against-the-landlord/'`.

The build writes a real HTML file for each public page, so they load directly and work without JavaScript:

| Address                                                             | Page                                                 |
| ------------------------------------------------------------------- | ---------------------------------------------------- |
| `/rage-against-the-landlord/`                                       | Home                                                 |
| `/rage-against-the-landlord/issues/<id>/`                           | One guide, with its own title, description and text  |
| `/rage-against-the-landlord/case/#/issues/<case>/intake` or `/plan` | A tenant's questions and action plan                 |
| anything else                                                       | `404.html`, served by GitHub Pages with a 404 status |

Case pages share one empty file. Which guide and which case stay after the `#`, so they never reach the server, GitHub's logs or a referrer. Answers are never in any address. GitHub Pages does see which guide pages are opened, like any web host.

### Search and link previews

`pnpm build` runs `vite build`, then renders [`src/prerender.tsx`](apps/web/src/prerender.tsx) in Node and [`scripts/prerender.ts`](apps/web/scripts/prerender.ts) writes the pages. Each page gets its own title, description, canonical URL and Open Graph tags between the `page-head` markers in `index.html`; [`src/lib/head.ts`](apps/web/src/lib/head.ts) builds them, and the app updates the same tags as the tenant moves between pages. Share images use [`og-image.png`](apps/web/public/og-image.png).

The pages carry schema.org data: the home page describes the app and lists the "Rights you might not know you have" guides as an `ItemList`, and each guide page is a `WebPage`. Case pages and the 404 page are marked `noindex`. The build also writes `sitemap.xml` with the home page and every guide, without `lastmod`, because the site doesn't track when each guide's content changed.

There's no `robots.txt`, because crawlers only read one at the domain root (`sumanvyj.github.io`), not under a project site. The site's address is in `vite.config.ts` (`base`), `src/lib/head.ts` (`SITE_ORIGIN`) and `index.html`; change all three if the site moves.

## Working with Sesh

[`.sesh/config.json`](.sesh/config.json) lets Sesh run each coding session in its own git worktree. A new worktree installs dependencies with a frozen lockfile and copies in `.env` files if they exist. Each session gets its own dev server port.
