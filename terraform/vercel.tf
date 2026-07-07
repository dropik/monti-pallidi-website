# Fronts the apex domain with Vercel: the registrar refuses a non-IP value in the apex A
# record, so CloudFront can't be aliased there directly. Vercel's anycast IPs are usable in an
# A record; a Vercel Edge Middleware (../vercel/middleware.js) then transparently streams the
# page from CloudFront. Only active when this environment has a custom domain at all — without
# one there's nothing for Vercel to front.
locals {
  vercel_enabled = var.domain_name != null
  # Same [apex, www] shape CloudFront uses for its own `aliases` (cloudfront.tf) and the ACM
  # cert's SANs (acm.tf) — one source of truth (var.domain_name) so these can't drift apart.
  vercel_domains = local.vercel_enabled ? [var.domain_name, "www.${var.domain_name}"] : []
}

resource "vercel_project" "website" {
  count = local.vercel_enabled ? 1 : 0

  name    = "${var.environment}-${local.prefix}-website"
  team_id = var.vercel_team_id

  # No git_repository: deployments are pushed by CI via the Vercel CLI (see
  # .github/workflows/deploy.yml), after this project's PROXY_ORIGIN below is known to be
  # current — a Git-linked auto-deploy could otherwise race the CloudFront output.
}

resource "vercel_project_environment_variable" "proxy_origin" {
  count = local.vercel_enabled ? 1 : 0

  project_id = vercel_project.website[0].id
  team_id    = var.vercel_team_id
  key        = "PROXY_ORIGIN"
  value      = "https://${aws_cloudfront_distribution.website.domain_name}"
  target     = ["production"]
  # Not a secret (it's the same CloudFront domain name exposed by the website_cloudfront_domain
  # output) — left readable so it's visible in the Vercel dashboard for debugging.
  sensitive = false
  comment   = "CloudFront distribution this environment's edge middleware proxies to"
}

resource "vercel_project_domain" "website" {
  for_each = toset(local.vercel_domains)

  project_id = vercel_project.website[0].id
  team_id    = var.vercel_team_id
  domain     = each.value
}
