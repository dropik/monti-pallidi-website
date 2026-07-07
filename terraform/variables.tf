variable "environment" {
  description = "Deployment environment (stage or prod)"
  type        = string
  validation {
    condition     = contains(["stage", "prod"], var.environment)
    error_message = "Environment must be 'stage' or 'prod'."
  }
}

variable "aws_region" {
  description = "AWS region for all resources"
  type        = string
  default     = "eu-central-1"
}

variable "cloudflare_account_id" {
  description = "Cloudflare account ID that owns the Turnstile widget"
  type        = string
}

variable "turnstile_domains" {
  description = "Extra bare hostnames (no scheme/port) the Turnstile widget may render on, beyond the apex/www derived from domain_name. E.g. [\"localhost\"] or [\"stage.cloudfront.net\", \"localhost\"]. Prod needs none of these, since domain_name already covers it."
  type        = list(string)
  default     = []
}

variable "smtp_credentials" {
  description = "Initial SMTP credentials JSON placeholder (value ignored after first apply; set real credentials in SSM console)"
  type        = string
  sensitive   = true
  default     = "{}"
}

variable "smtp_from" {
  description = "From address for outgoing emails"
  type        = string
}

variable "smtp_to" {
  description = "Destination email for contact form submissions"
  type        = string
}

variable "allowed_origins" {
  description = "CORS allowed origins (e.g. [\"https://montipallidi.it\"] or [\"http://localhost:3000\"])"
  type        = list(string)
}

variable "domain_name" {
  description = "Custom domain name for CloudFront (null to use default CloudFront domain)"
  type        = string
  default     = null
}

variable "vercel_team_id" {
  description = "Vercel team slug or ID that owns the proxy project (only used when domain_name is set)"
  type        = string
  default     = null
}
