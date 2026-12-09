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

## How it's set up

Everything lives in one Cloudflare account. To rebuild it, or to rotate a token:

- **Domain.** `tenantrage.org` is registered at Porkbun, with its nameservers pointed at Cloudflare, which hosts the DNS (free plan). The `routes` entry in [`wrangler.toml`](wrangler.toml) attaches the domain to the Worker; Cloudflare manages that DNS record and certificate. The `google-site-verification` TXT record keeps Search Console verified.
- **Deploys.** [`deploy.yml`](../../.github/workflows/deploy.yml) uses two secrets on the GitHub `production` environment: `CLOUDFLARE_API_TOKEN` (an account API token from the **Edit Cloudflare Workers** template) and `CLOUDFLARE_ACCOUNT_ID`. CI doesn't touch the Worker's secrets.
- **Worker secrets**, set with `wrangler secret put <NAME>` (or `cf workers secrets update`):
  - `GITHUB_TOKEN`: a fine-grained personal access token for this repository only, with **Issues: Read and write**. Issues are filed under its owner's account.
  - `TURNSTILE_SECRET`: the secret key of the Turnstile widget for `tenantrage.org` (Managed mode).
- **Turnstile site key.** The Actions **variable** `TURNSTILE_SITE_KEY` (Settings → Secrets and variables → Actions → Variables). Builds without it link the feedback form to a prefilled GitHub issue instead.
- **`feedback` label** on the repo, added to every report.

To check a deploy somewhere other than the real domain, set `workers_dev = true` and deploy. The site then also appears at `tenantrage.<subdomain>.workers.dev`, but its feedback form fails the Turnstile check unless that hostname is added to the widget.

## Local testing

Copy `.dev.vars.example` to `.dev.vars` and fill it in. It uses Cloudflare's [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/), which always pass, and should point at a throwaway repository. Build the site, then run the Worker:

```sh
VITE_TURNSTILE_SITE_KEY=1x00000000000000000000AA pnpm build   # from the repo root
pnpm start                                                     # from here
```

`pnpm start` serves the built site and the API at http://localhost:8787. For live reloading, run `pnpm dev` from the repo root with the same `VITE_TURNSTILE_SITE_KEY` as well; Vite sends `/api` to the Worker.
