# Rage Against the Landlord

**Your landlord has lawyers. You have us.**

A tenant rights portal for San Francisco. It turns local and California tenant law into guided workflows: find the problem you're having, see what the law says and when it applies, answer a few questions, and get a personalized action plan with a letter to your landlord.

**Live site:** https://sumanvyj.github.io/rage-against-the-landlord/

> [!IMPORTANT]
> The legal guides are researched and checked by AI, not reviewed by a lawyer or any other person. Every quote is matched against the official page, re-checked weekly, and each guide shows when its sources were last checked (with a warning after 90 days). See [docs/methodology.md](docs/methodology.md).

> [!NOTE]
> Rage Against the Landlord provides AI-assisted legal information, not legal advice or representation. Laws change; verify with the linked sources or a tenant counselor.

## How it works

1. **Discover.** Search ("What's your landlord doing?") or browse by category.
2. **Understand.** Each issue explains your rights in plain English, with eligibility, exceptions and official citations.
3. **Build your case.** For guided issues, answer a short questionnaire.
4. **Act.** Get an action plan: whether the protection may apply, next steps, an evidence checklist, an editable letter to your landlord and where to get help.

It's a fully static site with no backend, accounts or analytics. **Your answers never leave the browser tab**: they aren't saved to storage or put in the URL, and a refresh clears them.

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

The app is available in English and San Francisco's required languages under its Language Access Ordinance: **中文** (Traditional Chinese), **Español**, **Filipino** and **Tiếng Việt**. It picks the browser's language and offers a switcher in the header. Only the language choice is remembered; answers never are.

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

The dev server runs on `$SESH_SESSION_PORT` when set (see [Sesh](#working-with-sesh)), otherwise on http://localhost:5173.

### Commands

Run from the repo root. Each runs across all packages via [Turborepo](https://turborepo.com).

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `pnpm dev`          | Start the Vite dev server           |
| `pnpm build`        | Production build to `apps/web/dist` |
| `pnpm test`         | Run all Vitest suites               |
| `pnpm typecheck`    | Type-check every package            |
| `pnpm format`       | Format everything with Prettier     |
| `pnpm format:check` | Check formatting without writing    |

## Project layout

```
apps/web/                    Vite + React app (@ratl/web)
  src/App.tsx                Routing and wiring
  src/features/discovery/    Homepage, search, issue pages, header/footer
  src/features/resolution/   Questionnaire and action plan
  src/i18n/                  UI translations and catalog localization
  src/lib/                   Hash routing, disclaimer
  src/styles/                Design tokens and global styles

packages/shared/             Shared TypeScript (@ratl/shared), no build step
  src/types.ts               The contract: issues, questions, rules, plans
  src/validate.ts            validateIssues(): catches broken catalog references
  src/fixtures.ts            Fake data for development and tests
  src/catalog/               The legal catalog (real data goes here)
  src/engine/                generateActionPlan() and renderTemplate()

PLAN.md                      MVP plan, task breakdown and ownership
.github/workflows/deploy.yml Build, test and deploy to GitHub Pages
.sesh/config.json            Worktree setup for Sesh
```

## Tech stack

- **TypeScript 7** in strict mode, with `noUncheckedIndexedAccess` and `verbatimModuleSyntax`
- **React 19** and **Vite 8**, with hash routing and no router dependency
- **Vitest 5** with jsdom and Testing Library
- **pnpm 12** workspaces and **Turborepo 2**
- **Prettier** with single quotes
- **GitHub Pages**, deployed by GitHub Actions

## Workstreams

Two workstreams build this in parallel. The full plan is in [PLAN.md](PLAN.md).

- **Legal catalog.** Researches SF and California tenant law and turns it into catalog data in `packages/shared/src/catalog/`. Every source carries a verbatim quote that an AI agent matched against the official page; see [docs/verification/](docs/verification).
- **App.** Builds the UI, engine and deployment against the fixtures, then switches to the real catalog.

The hand-off between them is [`types.ts`](packages/shared/src/types.ts) and [`validate.ts`](packages/shared/src/validate.ts). Change those only when both workstreams agree.

## Contributing

- Branch from `main`, and run `pnpm format`, `pnpm typecheck` and `pnpm test` before you push.
- Relative imports use explicit `.ts`/`.tsx` extensions, type-only imports use `import type`, and components use named exports.
- No new runtime dependencies, external requests or analytics without discussion.
- Legal content: every claim needs an official source, and nothing is invented (deadlines, remedies or citations). See the research rules in [PLAN.md](PLAN.md).

## Source checks

Run `pnpm exec playwright install chromium` once, then `pnpm check:sources` to re-check every catalog quote against its linked page using headless Chromium (PDFs use PDF.js text extraction). Reports are written to `reports/source-check/report.json` and `report.md`, grouped by issue. A missing quote, failed fetch, or AmLegal version alert exits non-zero. Whitespace and curly/straight quote shapes are normalized only for comparison; `checkedOn` dates stay manual.

The independent [source-check workflow](.github/workflows/check-sources.yml) runs weekly and on demand, uploads reports, and opens or updates a `source-check` issue on failure. Review reported mismatches and law changes, then manually update [the version baseline](scripts/source-versions.json) after reviewing a new AmLegal edition. When every check passes, the workflow commits today's date to [`source-check-status.json`](apps/web/src/lib/source-check-status.json) and redeploys, which restarts each guide's 90-day out-of-date clock without changing any `checkedOn` date. New AmLegal URLs without a baseline also fail. This automated check replaces source sign-off, but a matching excerpt cannot detect every legal or interpretive change.

## Deployment

Every push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml): install, typecheck, test, build, then publish `apps/web/dist` to GitHub Pages. Vite uses `base: './'` and the app uses hash routes (`#/issues/<id>`), so deep links work under the repo subpath.

## Working with Sesh

[`.sesh/config.json`](.sesh/config.json) lets Sesh run each coding session in its own git worktree. A new worktree installs dependencies with a frozen lockfile and copies in `.env` files if they exist. Each session gets its own dev server port.
