terraform {
  required_version = ">= 1.5"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    # Pinned to the 4.x series deliberately: the Turnstile widget resource was
    # restructured in v5 and has open update-quirk issues there (see
    # cloudflare/terraform-provider-cloudflare#5336, #3093). Re-evaluate the pin only
    # after validating a v5 upgrade against a scratch apply.
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }
    vercel = {
      source  = "vercel/vercel"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    region       = "eu-central-1"
    key          = "terraform.tfstate"
    use_lockfile = true
    encrypt      = true
  }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = "monti-pallidi"
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }
}

provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"

  default_tags {
    tags = {
      Project     = "monti-pallidi"
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }
}

# Reads CLOUDFLARE_API_TOKEN from the environment; not set explicitly here.
provider "cloudflare" {}

# Reads VERCEL_API_TOKEN from the environment; not set explicitly here. `team` scopes every
# Vercel resource in this project to the team that owns it (accepts a team slug or ID).
provider "vercel" {
  team = var.vercel_team_id
}

locals {
  prefix = "monti-pallidi"
}
