variable "environment" {
  description = "Environment name (stage or prod)"
  type        = string
}

variable "ci_role_arn" {
  description = "ARN of the CI role in the shared account (trusted to assume the deploy role)"
  type        = string
}
