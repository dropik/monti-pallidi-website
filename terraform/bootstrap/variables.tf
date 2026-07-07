variable "shared_profile" {
  description = "AWS CLI profile for the shared account"
  type        = string
}

variable "stage_profile" {
  description = "AWS CLI profile for the stage account"
  type        = string
}

variable "prod_profile" {
  description = "AWS CLI profile for the prod account"
  type        = string
}

variable "aws_region" {
  description = "AWS region for all resources"
  type        = string
  default     = "eu-central-1"
}

variable "github_repository" {
  description = "GitHub repository in owner/repo format"
  type        = string
  default     = "dropik/monti-pallidi-website"
}
