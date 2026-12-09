# Worker

The Cloudflare Worker that runs [tenantrage.org](https://tenantrage.org/). It serves the site's build (`apps/web/dist`) as [static assets](https://developers.cloudflare.com/workers/static-assets/), so pages never run code, and handles one route:

**`POST /api/feedback`** files a report from the site's feedback form as a GitHub issue, so readers don't need a GitHub account. For each report it:

1. accepts it only from the site's own pages (the `Origin` header must match),
2. checks it's well formed and short, keeping only the known page-info fields,
3. allows each address a few reports a minute (a Workers rate limit; addresses are never stored),
4. checks the [Turnstile](https://developers.cloudflare.com/turnstile/) token from the form,
5. files the issue with the `feedback` label, using the same text the site's GitHub link would ([`packages/shared/src/feedback.ts`](../../packages/shared/src/feedback.ts)). `@mentions` and `#123` references are defused so a report can't ping people or link into other issues.

It logs nothing about the report itself, only GitHub's status code if filing fails.

Routing, the 404 page and trailing slashes are set in [`wrangler.toml`](wrangler.toml); HTTP headers in [`apps/web/public/_headers`](../web/public/_headers).

## Setup

One-time steps, with a free Cloudflare account. Commands run from this folder.

1. **Cloudflare token for CI.** In Cloudflare, create an API token from the **Edit Cloudflare Workers** template. In GitHub, create an environment named `production` (Settings → Environments) and add two environment secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` (on the Workers overview page).
2. **First deploy.** Run the **Deploy to Cloudflare** workflow, or push to `main`. The site appears at `https://tenantrage.<your-subdomain>.workers.dev`. The feedback form links to GitHub until step 4.
3. **GitHub token.** Create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) with access to this repository only and one permission: **Issues: Read and write**. Issues are filed under the token owner's account. Create a `feedback` label in the repo.
4. **Turnstile.** In Cloudflare, go to Turnstile → Add widget, add the hostnames `tenantrage.org` and your `workers.dev` address, and choose **Managed** mode. Then:
   ```sh
   pnpm dlx wrangler@4.171.1 login
   pnpm dlx wrangler@4.171.1 secret put GITHUB_TOKEN
   pnpm dlx wrangler@4.171.1 secret put TURNSTILE_SECRET
   ```
   and add the widget's site key as the Actions **variable** `TURNSTILE_SITE_KEY` (Settings → Secrets and variables → Actions → Variables). Re-run the deploy workflow.
5. **Move the domain.** Add `tenantrage.org` as a site in Cloudflare (free plan). It imports the existing DNS records; check the `google-site-verification` TXT record came across. At Porkbun, change the nameservers to the two Cloudflare gives you. Once Cloudflare shows the domain as active, uncomment `routes` in [`wrangler.toml`](wrangler.toml) and deploy: Cloudflare creates the DNS record and certificate.
6. **Tidy up.** Turn off GitHub Pages (Settings → Pages) and delete the `github-pages` environment. Set `workers_dev = false` in `wrangler.toml` so the site has one address.

Until step 5, the old GitHub Pages deploy keeps serving whatever it last published.

Deploys from CI don't touch the secrets set with `wrangler secret put`.

## Local testing

Copy `.dev.vars.example` to `.dev.vars` and fill it in. It uses Cloudflare's [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/), which always pass, and should point at a throwaway repository. Build the site, then run the Worker:

```sh
VITE_TURNSTILE_SITE_KEY=1x00000000000000000000AA pnpm build   # from the repo root
pnpm start                                                     # from here
```

`pnpm start` serves the built site and the API at http://localhost:8787. For live reloading, run `pnpm dev` from the repo root with the same `VITE_TURNSTILE_SITE_KEY` as well; Vite sends `/api` to the Worker.
