output "api_endpoint" {
  description = "API endpoint URL (custom domain if available, otherwise API Gateway default)"
  value       = var.domain_name != null ? "https://api.${var.domain_name}" : aws_apigatewayv2_api.email.api_endpoint
}

output "turnstile_site_key" {
  description = "Cloudflare Turnstile site key (public) for this environment's widget"
  # The provider's v4.x schema exposes the site key as the resource id, not a `sitekey`
  # attribute (that name only appears in v5+ — see terraform/main.tf for the version pin).
  value = cloudflare_turnstile_widget.contact.id
}

output "website_url" {
  description = "Website base URL (custom domain if available, otherwise CloudFront default)"
  value       = var.domain_name != null ? "https://${var.domain_name}" : "https://${aws_cloudfront_distribution.website.domain_name}"
}

output "website_cloudfront_domain" {
  description = "CloudFront distribution domain name"
  value       = aws_cloudfront_distribution.website.domain_name
}

output "website_cloudfront_distribution_id" {
  description = "CloudFront distribution ID (for cache invalidation)"
  value       = aws_cloudfront_distribution.website.id
}

output "website_s3_bucket" {
  description = "S3 bucket name for website static files"
  value       = aws_s3_bucket.website.id
}

output "acm_validation_records" {
  description = "DNS CNAME records to add for ACM certificate validation"
  value = var.domain_name != null ? merge(
    {
      for dvo in aws_acm_certificate.website[0].domain_validation_options : dvo.domain_name => {
        name  = dvo.resource_record_name
        type  = dvo.resource_record_type
        value = dvo.resource_record_value
      }
    },
    {
      for dvo in aws_acm_certificate.api[0].domain_validation_options : dvo.domain_name => {
        name  = dvo.resource_record_name
        type  = dvo.resource_record_type
        value = dvo.resource_record_value
      }
    }
  ) : {}
}

output "api_domain_cname" {
  description = "CNAME target for api.{domain} DNS record"
  value       = var.domain_name != null ? aws_apigatewayv2_domain_name.api[0].domain_name_configuration[0].target_domain_name : null
}

output "vercel_project_id" {
  description = "Vercel project ID for this environment (CI deploys the proxy middleware here)"
  value       = local.vercel_enabled ? vercel_project.website[0].id : null
}

output "vercel_dns_records" {
  description = "DNS records the registrar must hold for the Vercel-proxied domain(s). The apex needs an A record (Vercel doesn't support a non-IP value there either, but it publishes a stable anycast IP); www/subdomains use Vercel's CNAME target."
  value = {
    for domain in local.vercel_domains :
    domain => domain == var.domain_name ? { type = "A", value = "76.76.21.21" } : { type = "CNAME", value = "cname.vercel-dns.com" }
  }
}
