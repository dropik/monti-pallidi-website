# Cloudflare Turnstile widget — replaces the old Google reCAPTCHA v2 checkbox.
# One widget per environment (stage/prod each get their own domains and state).
resource "cloudflare_turnstile_widget" "contact" {
  account_id = var.cloudflare_account_id
  name       = "${local.prefix}-${var.environment}"
  # "managed" is Cloudflare-recommended: adaptive, no visible challenge for the vast
  # majority of visitors. Switch to "invisible" for guaranteed zero-UI at the cost of
  # slightly weaker bot filtering.
  mode = "managed"
  # Same derivation as the API Gateway CORS origins (api_gateway.tf): when a custom
  # domain is set (prod), the apex + www are added automatically and turnstile_domains
  # can stay empty. Stage has no domain_name, so its extra domains (its CloudFront
  # hostname, "localhost" for local testing against the real widget, etc.) come
  # entirely from turnstile_domains.
  domains = var.domain_name != null ? concat(var.turnstile_domains, [var.domain_name, "www.${var.domain_name}"]) : var.turnstile_domains
  region  = "world"
}
