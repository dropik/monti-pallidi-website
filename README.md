# Monti Pallidi Website

Website for [Rifugio Monti Pallidi](https://www.montipallidi.it). Built with Next.js (static export), deployed on AWS (CloudFront + S3).

## Prerequisites

- [Node.js](https://nodejs.org/) 22+
- [Terraform](https://www.terraform.io/) >= 1.5 (for infrastructure changes)
- [AWS CLI](https://aws.amazon.com/cli/) (for deployment)

## Project Structure

```
nextjs-site/          Next.js application (static export)
terraform/            AWS infrastructure (CloudFront, S3, Lambda, API Gateway)
.github/workflows/    CI/CD pipeline
```

## Getting Started

### 1. Install dependencies

```bash
cd nextjs-site
npm ci
```

### 2. Configure environment variables

Create `nextjs-site/.env.local` with:

```
NEXT_PUBLIC_TURNSTILE_SITE_KEY=<Cloudflare Turnstile site key (use a test key locally, e.g. 1x00000000000000000000AA)>
NEXT_PUBLIC_EMAIL_API_URL=<API Gateway endpoint for contact form>
NEXT_PUBLIC_GOOGLE_MAPS_KEY=<Google Maps Embed API key>
# Base for canonical / OpenGraph / JSON-LD URLs. Locally, just use localhost.
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Optional locally — only controls the Google Search Console <meta> tag.
GOOGLE_SITE_VERIFICATION=<Google Search Console token>
```

Ask a team member for the actual values. These are **not** committed to the repository.
See [Environment variables in CI/CD](#environment-variables-in-cicd) for how these are supplied
during automated builds and deployments.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build static site

```bash
npm run build
```

Output goes to `nextjs-site/out/`. This is what gets deployed.

## Testing

The project uses [Playwright](https://playwright.dev/) for functional and visual regression tests.

### Install browsers (first time only)

```bash
npx playwright install --with-deps chromium
npx playwright install --with-deps firefox
npx playwright install --with-deps webkit
```

### Run all tests

```bash
npm test
```

This serves the `out/` directory on port 3100 and runs tests against it. **Build first** (`npm run build`).

### Run specific test files

```bash
npx playwright test tests/navigation.spec.ts
npx playwright test --grep "footer"
```

### Update visual snapshots

After intentional visual changes, update the baseline screenshots:

```bash
npm run test:update
```

Review the updated snapshots in `tests/visual.spec.ts-snapshots/` before committing.

### Visual baselines on Linux / CI

Playwright snapshots are **per-OS** (font hinting and anti-aliasing differ), so each shot has both a
`-win32.png` (local Windows dev) and a `-linux.png` (CI) baseline. The `npm run test:update` above only
refreshes the baseline for the OS you run it on.

Visual tests run in CI (in the `test` job, alongside the functional tests) inside the pinned Playwright
Docker image. To regenerate the matching Linux baselines, run the same image locally (requires Docker
Desktop):

```bash
npm run update-linux-snapshots   # or: bash scripts/update-linux-snapshots.sh
```

This builds the site, applies the CI token substitutions, and runs the visual suite with
`--update-snapshots` in `mcr.microsoft.com/playwright:v1.60.0-noble`, writing the `-linux.png` files into the
working tree. Commit them alongside the `-win32.png` set.

> **Version lockstep:** `@playwright/test` is pinned to an **exact** version (no caret) so it matches the
> Playwright Docker image tag used in CI and in `scripts/update-linux-snapshots.sh`. The image ships only that
> version's browsers — a floating npm version would fail in CI with "browser not found". To upgrade, bump the
> exact version in `package.json`, the image tag in both places, **and** regenerate the baselines (a new
> browser build can shift rendering).

> The one shot that loads a live Google Maps iframe (`section-contact-with-map`) blackboxes it — the external
> requests are aborted and the map region is masked — so it stays deterministic across machines. Turnstile's
> network calls are blocked globally for the whole suite (`tests/fixtures.ts`), since the widget now loads
> unconditionally on every page. After changing the map test, refresh **both** its `-win32` and `-linux`
> baselines.

### Cross-engine coverage (WebKit / Firefox / iOS Safari)

Most visual tests run in Chromium only. The engine-divergent **blind spots** — the `<picture>`/`object-cover`
image system and the contact-form controls — additionally run in **Firefox** and **WebKit** (desktop) and
**iOS Safari** (WebKit mobile), so a regression that only manifests in those engines is caught. These tests
carry the `@xbrowser` tag (`tests/visual.spec.ts`), and the `desktop-firefox` / `desktop-webkit` /
`mobile-safari` projects (`playwright.config.ts`) `grep` for it so they run *only* that subset.

The pinned Playwright image ships all three engines, so there's nothing extra to install — these baselines are
generated and refreshed by the same `npm run update-linux-snapshots` command (they're suffixed by project,
e.g. `section-main-desktop-webkit-linux.png`).

The **functional** tests (assertion-based, no snapshots to maintain) run on *all* of these engines too, via the
`firefox-functional` / `webkit-functional` / `mobile-safari-functional` projects — so a behavioural bug that
only shows up in Safari/Firefox is caught without any extra baseline upkeep. Mobile-vs-desktop test gating keys
on the device's `isMobile` flag (not a project name), so iOS Safari correctly runs the mobile-only tests and
skips the desktop-only ones.

### View test report

```bash
npx playwright show-report
```

### Test configuration

- **Viewports**: desktop (1920x1080), laptop (1280x720), mobile (Pixel 5)
- **Engines**: Chromium everywhere; Firefox + WebKit + iOS Safari run the full *functional* suite and the `@xbrowser` *visual* blind-spot subset (see above)
- **Snapshots are platform-specific** — `-win32` baselines for local dev, `-linux` for CI (see above)
- **Functional and visual tests** run in CI after every push

### Email Lambda tests

The contact-form Lambda (`email-sender/`) has its own handler tests covering validation, the
Turnstile pass/fail branch, the SMTP message fields, and HTML escaping. They fake the SMTP send / SSM /
Turnstile, so they need no AWS access and run in a few seconds:

```bash
cd email-sender
npm test
```

These run in CI as the `email-sender-test` job on every push. (Live email delivery is verified manually on
the stage environment — there is no automated end-to-end email test.)

## Infrastructure

AWS resources are managed with Terraform in the `terraform/` directory.

### Architecture

- **CloudFront** distribution with S3 origin (static site hosting)
- **Lambda + API Gateway** for the contact form email endpoint (sends via SMTP / nodemailer)
- **ACM** certificate for the `api.` custom domain (the website itself is served over HTTPS by Vercel and
  CloudFront's default `*.cloudfront.net` certificate)

### Environments

| Environment | Trigger | Notes |
|-------------|---------|-------|
| stage | Every branch push | Automatic deployment |
| prod | Git tag `v*` | Uses custom domain |

## CI/CD Pipeline

```
build  ──>  publish  ──>  deploy-stage
       ──>  test (non-blocking)
       ──>  email-sender-test (non-blocking)
       ──>  trivy (non-blocking)

tag v* ──>  release-notes  ──>  deploy-prod  ──>  release
```

- **build**: compiles the Next.js site with tokenized env vars, downloads Terraform providers
- **publish**: uploads build artifacts to S3
- **test**: runs the full Playwright suite — functional **and** visual (against the `-linux` baselines) —
  inside the pinned Playwright container (parallel with publish, does not block deploy)
- **email-sender-test**: runs the contact-form Lambda handler tests
- **trivy**: scans the repo with [Trivy](https://trivy.dev/) for dependency CVEs (npm), Terraform IaC
  misconfigurations, and committed secrets; fails on `CRITICAL`/`HIGH` (with `--ignore-unfixed`). Like the
  other checks it shows a red check but does not block deploy — add `trivy` to a deploy job's `needs` to gate.
  The scan is defined in `.github/workflows/trivy.yml`, which also runs **every Monday on `master`** (and on
  demand from the Actions tab), so new advisories show up without a push. A failed scheduled run is emailed.
- **deploy-stage/prod**: runs Terraform, replaces env placeholders with real values, syncs to S3, invalidates CloudFront
- **release-notes** / **release**: on a tag, checks that `release-notes/<tag>.md` exists before prod is deployed,
  then publishes it as the GitHub release body. See [`release-notes/README.md`](release-notes/README.md).

The Playwright HTML report is uploaded as a workflow artifact on every run (including failures).

### Environment variables in CI/CD

Per-environment public values are **not** baked into the build. The `build` job compiles the site
once using placeholders, and the `deploy` job substitutes the real per-environment values into the
static output (`*.html` / `*.js`) before syncing to S3. This lets the exact same artifact be promoted
from stage to prod.

| Variable | Placeholder at build | Deploy substitutes with |
|----------|----------------------|-------------------------|
| `NEXT_PUBLIC_EMAIL_API_URL` | `__NEXT_PUBLIC_EMAIL_API_URL__` | API Gateway endpoint (Terraform output) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `__NEXT_PUBLIC_TURNSTILE_SITE_KEY__` | Turnstile site key (Terraform output — not a secret) |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | `__NEXT_PUBLIC_GOOGLE_MAPS_KEY__` | Google Maps key (secret) |
| `NEXT_PUBLIC_SITE_URL` | `https://site-url-placeholder.invalid` | Website URL (Terraform output) |

**Why `NEXT_PUBLIC_SITE_URL` uses a URL-shaped placeholder instead of a `__TOKEN__`:** Next.js parses
this value into `metadataBase` at build time, which must be a valid URL. The page metadata is authored
as **relative paths** (`/`, `/de`, `/images/...`) that Next resolves against `metadataBase`, so the host
appears in exactly one place and the deploy step swaps it for the real origin. (Authoring absolute URLs
from a bare `__TOKEN__` instead caused Next to treat them as relative and prepend the default
`http://localhost:3000`, which the deploy `sed` could not fix.)

**`GOOGLE_SITE_VERIFICATION`** is the Google Search Console token. It is read at build time
(server-side in `generateMetadata`, so it does **not** use the `NEXT_PUBLIC_` prefix) and is provided as
a **repo-level GitHub Actions variable** (Settings → Secrets and variables → Actions → Variables). If
unset, the verification `<meta>` tag is simply omitted.

**Cloudflare Turnstile (Terraform-managed widget).** Every environment that runs Terraform (`stage` **and**
`prod`) needs, in its GitHub Environment config:
- Secret `CLOUDFLARE_API_TOKEN` — a Cloudflare API token with **Turnstile: Edit** permission.
- Secret `CLOUDFLARE_ACCOUNT_ID` — the Cloudflare account ID that owns the widget.
- Variable `TURNSTILE_DOMAINS` (optional) — a JSON array of *extra* **bare hostnames** (no scheme/port —
  Turnstile matches on host only) the widget may render on, beyond what `domain_name` already derives.
  Formatted exactly like `ALLOWED_ORIGINS` and passed the same way (job-level `env:` block, so its quotes
  survive). When `domain_name` is set, the apex + `www` are added automatically, so **prod needs nothing
  here**. Stage has no `domain_name`, so set e.g. `["stage.website.montipallidi.it"]` (add `"localhost"` if
  you want to test against the real widget instead of a Turnstile test key). If unset, it defaults to `[]`.

Terraform (`terraform/turnstile.tf`) creates the widget, exposes the site key as the `turnstile_site_key`
output (substituted into the build like `api_endpoint` above), and writes the secret straight into SSM
(`/monti-pallidi/turnstile-secret-key`) for the Lambda to read — no manual key copying.

### CI/CD AWS access (GitHub OIDC)

CI/CD authenticates to AWS via GitHub OIDC (no static keys). The roles live in `terraform/bootstrap/`
(applied **manually**, not by the pipeline) across three accounts (shared / stage / prod):

- **`monti-pallidi-ci`** (shared) — used by `publish` and **stage** deploys. Trust is scoped to
  `ref:refs/heads/*` + `environment:stage`; it can read/write the artifacts bucket and assume **only** the
  stage deploy role.
- **`monti-pallidi-ci-prod`** (shared) — used by **prod** deploys only. Trust is scoped to
  `environment:prod`; it can assume only the prod deploy role. A branch push therefore cannot reach prod.
- **deploy roles** (stage / prod accounts) — assumed cross-account from the matching CI role; run Terraform.

GitHub variables: repo-level `AWS_CI_ROLE_ARN` = `ci_role_arn`; the **prod environment** overrides
`AWS_CI_ROLE_ARN` = `ci_prod_role_arn`. Per-environment `DEPLOY_ROLE_ARN` / `TF_STATE_BUCKET` come from the
matching Terraform outputs.

> **Recommended:** give the GitHub **`prod` Environment** a required-reviewer protection rule. Combined with
> the `environment:prod`-scoped trust, prod deploys then require both a tag push *and* a human approval, and
> are unreachable from any branch.
>
> **Rollout (when applying the bootstrap change that introduced `ci_prod`):** `terraform apply` the bootstrap,
> then immediately set the prod-environment `AWS_CI_ROLE_ARN` variable to the new `ci_prod_role_arn` output —
> otherwise the next prod (tag) deploy fails to assume the repointed prod deploy role. Stage and `publish` are
> unaffected and keep working throughout.

## Going live

The pipeline deploys to **stage** automatically, but the production cutover involves several steps that
are **not** in Terraform. Do them in this order; keep the old site running until the last step.

**Serving topology.** In prod the domain is fronted by **Vercel Edge Middleware** (`vercel/middleware.js`),
which transparently proxies to the CloudFront distribution. This is required, not cosmetic: the registrar
won't take a non-IP value in the apex `A` record (so CloudFront can't be aliased there), and the middleware
rewrites the origin's CSP `'self'` to also allow the CloudFront asset host — which is what lets the
asset-prefixed `_next` JS/CSS/images load. **Pointing DNS straight at CloudFront bypasses the middleware and
CSP-blocks every asset → blank page.** The `email` API is a separate `api.` subdomain that is *not* proxied.

**1. Email (SMTP) — required for the contact form.** The Lambda sends via **SMTP (nodemailer)**, not SES.
Terraform seeds an SSM `SecureString` at `/monti-pallidi/smtp-credentials` with a `"{}"` placeholder and
`ignore_changes = [value]`, so the real credentials are set **by hand, once, after the first apply**:
- After the first prod `terraform apply`, open **SSM → Parameter Store → `/monti-pallidi/smtp-credentials`**
  and set the value to the provider's JSON: `{"host":"…","port":"465","user":"…","password":"…"}`
  (port `465` = implicit TLS; `587`/`25` = STARTTLS). Until this is set, the form returns 500 and no mail sends.
- The from/to addresses come from the `SMTP_FROM` / `SMTP_TO` GitHub secrets (see step 2), injected as Lambda env vars.
- **Deliverability:** add **SPF**, **DKIM**, and **DMARC** DNS records for the SMTP provider's sending domain,
  or mail lands in spam / is rejected. (These are the *provider's* records, not SES.)

**2. Secrets & prod environment config (GitHub → Settings → Environments → `prod`).**
- **Variables:** `AWS_CI_ROLE_ARN` = the **`ci_prod`** role ARN (`terraform output ci_prod_role_arn` from
  bootstrap), `DEPLOY_ROLE_ARN`, `TF_STATE_BUCKET`, `DOMAIN_NAME=montipallidi.it`, `ALLOWED_ORIGINS`,
  `VERCEL_TEAM_ID` (team slug/ID that owns the proxy project). No `TURNSTILE_DOMAINS` needed — `domain_name`
  already derives the apex + `www` for the widget.
- **Secrets:** `SMTP_FROM`, `SMTP_TO`, `NEXT_PUBLIC_GOOGLE_MAPS_KEY`, `CLOUDFLARE_API_TOKEN`
  (Turnstile:Edit permission), `CLOUDFLARE_ACCOUNT_ID`, `VERCEL_API_TOKEN`.
- The **Turnstile widget** (site key + secret) is created by Terraform itself (`terraform/turnstile.tf`) and
  the secret is written straight into SSM (`/monti-pallidi/turnstile-secret-key`) — nothing to copy by hand.
- Give the `prod` Environment a deployment-tag rule (and/or required reviewers) — see [CI/CD AWS access](#cicd-aws-access-github-oidc).

**3. Third-party key restrictions.** The Google Maps key still needs an HTTP-referrer restriction added
manually in the Google Cloud console; Turnstile's allowed domains are already set from `domain_name`
(Terraform-managed, no dashboard step needed).

**4. TLS + DNS (manual — no Route53 in Terraform).** The first prod `terraform apply` **blocks on the ACM
certificate validation** until the validation record exists. Read the exact values from Terraform outputs and
add them at the registrar:
- **ACM validation** — `terraform output acm_validation_records` yields the CNAME for the `api.` certificate
  (the only ACM certificate; CloudFront carries no custom domain). The apply unblocks once it resolves.
- **Website (Vercel-fronted):** `terraform output vercel_dns_records`. In practice: apex `montipallidi.it`
  → **`A`** to Vercel's anycast IP; `www` → **CNAME** to Vercel's target. Use the values the Vercel project's
  Domains page shows (prod uses `A 216.198.79.1`). `www` is 301-redirected to the apex by the middleware.
- **The domain itself must be an `A` record, never a CNAME** (relevant when `domain_name` is a subdomain, as on
  stage). Vercel's CNAME targets publish CAA records that don't allow Amazon, and a CNAME there would put them
  above `api.<domain>` in the CAA lookup, so the `api.` certificate could not renew. For the same reason, if
  you ever add a CAA record to `montipallidi.it`, it must allow both `amazon.com` and `letsencrypt.org`.
- **API:** `api.montipallidi.it` → **CNAME** to `terraform output api_domain_cname` (the API Gateway custom
  domain target).

**5. Verify, then cut over.** Deploy and verify on the **CloudFront URL** first (assets, Maps, Turnstile all
render there). Then add the Vercel domains / flip DNS; on the real domain confirm: pages load over HTTPS, the
Maps embed and Turnstile render (CSP allows them, i.e. the proxy is in the path), and a **test form submission
actually arrives in the inbox** (not spam). Submit the Search Console property and sitemap.

**6. Decommission** the old .NET host only after prod is confirmed end-to-end.

> Non-prod stays out of search indexes: the deploy overwrites `robots.txt` with `Disallow: /` for any
> environment other than `prod` (the committed `robots.txt` — `Allow: /` + the real sitemap — ships to prod).

## Linting

```bash
npm run lint
```
