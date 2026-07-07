terraform {
  required_version = ">= 1.5"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket       = "monti-pallidi-bootstrap-tf-state"
    key          = "terraform.tfstate"
    region       = "eu-central-1"
    use_lockfile = true
    encrypt      = true
  }
}

provider "aws" {
  alias   = "shared"
  region  = var.aws_region
  profile = var.shared_profile
}

provider "aws" {
  alias   = "stage"
  region  = var.aws_region
  profile = var.stage_profile
}

provider "aws" {
  alias   = "prod"
  region  = var.aws_region
  profile = var.prod_profile
}

# --- Shared account resources ---

resource "aws_s3_bucket" "bootstrap_state" {
  provider = aws.shared
  bucket   = "monti-pallidi-bootstrap-tf-state"
}

resource "aws_s3_bucket_versioning" "bootstrap_state" {
  provider = aws.shared
  bucket   = aws_s3_bucket.bootstrap_state.id

  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_public_access_block" "bootstrap_state" {
  provider = aws.shared
  bucket   = aws_s3_bucket.bootstrap_state.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "bootstrap_state" {
  provider = aws.shared
  bucket   = aws_s3_bucket.bootstrap_state.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket" "ci_artifacts" {
  provider = aws.shared
  bucket   = "monti-pallidi-ci-artifacts"
}

resource "aws_s3_bucket_lifecycle_configuration" "ci_artifacts" {
  provider = aws.shared
  bucket   = aws_s3_bucket.ci_artifacts.id

  rule {
    id     = "expire-old-artifacts"
    status = "Enabled"
    filter {}

    expiration {
      days = 90
    }
  }
}

resource "aws_s3_bucket_public_access_block" "ci_artifacts" {
  provider = aws.shared
  bucket   = aws_s3_bucket.ci_artifacts.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "ci_artifacts" {
  provider = aws.shared
  bucket   = aws_s3_bucket.ci_artifacts.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_iam_openid_connect_provider" "github" {
  provider = aws.shared

  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = ["ffffffffffffffffffffffffffffffffffffffff"]
}

resource "aws_iam_role" "ci" {
  provider = aws.shared
  name     = "monti-pallidi-ci"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Principal = {
        Federated = aws_iam_openid_connect_provider.github.arn
      }
      Action = "sts:AssumeRoleWithWebIdentity"
      Condition = {
        StringEquals = {
          "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
        }
        # Scoped to the exact subjects we use: branch pushes (the `publish` job) and the
        # `stage` GitHub Environment. This excludes `pull_request` — so a fork PR can't assume
        # this role even if approved — and every other claim type. Prod is intentionally absent;
        # it uses the dedicated `ci_prod` role below, gated on the `prod` environment.
        StringLike = {
          "token.actions.githubusercontent.com:sub" = [
            "repo:${var.github_repository}:ref:refs/heads/*",
            "repo:${var.github_repository}:environment:stage",
          ]
        }
      }
    }]
  })
}

resource "aws_iam_role_policy" "ci" {
  provider = aws.shared
  name     = "monti-pallidi-ci-policy"
  role     = aws_iam_role.ci.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "ArtifactsBucket"
        Effect = "Allow"
        Action = [
          "s3:GetObject",
          "s3:PutObject",
          "s3:ListBucket",
        ]
        Resource = [
          aws_s3_bucket.ci_artifacts.arn,
          "${aws_s3_bucket.ci_artifacts.arn}/*",
        ]
      },
      {
        # Only the stage deploy role — prod is reachable solely via ci_prod (environment:prod).
        Sid    = "AssumeStageDeployRole"
        Effect = "Allow"
        Action = [
          "sts:AssumeRole",
          "sts:TagSession",
        ]
        Resource = [
          module.stage.deploy_role_arn,
        ]
      },
    ]
  })
}

# Dedicated entry point for production deploys. Assumable ONLY from the `prod` GitHub
# Environment (which should carry required-reviewer protection), so a branch push, the publish
# job, or the stage path can never chain into the prod deploy role.
resource "aws_iam_role" "ci_prod" {
  provider = aws.shared
  name     = "monti-pallidi-ci-prod"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Principal = {
        Federated = aws_iam_openid_connect_provider.github.arn
      }
      Action = "sts:AssumeRoleWithWebIdentity"
      Condition = {
        StringEquals = {
          "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
        }
        StringLike = {
          "token.actions.githubusercontent.com:sub" = "repo:${var.github_repository}:environment:prod"
        }
      }
    }]
  })
}

resource "aws_iam_role_policy" "ci_prod" {
  provider = aws.shared
  name     = "monti-pallidi-ci-prod-policy"
  role     = aws_iam_role.ci_prod.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "ArtifactsBucketRead"
        Effect = "Allow"
        Action = [
          "s3:GetObject",
          "s3:ListBucket",
        ]
        Resource = [
          aws_s3_bucket.ci_artifacts.arn,
          "${aws_s3_bucket.ci_artifacts.arn}/*",
        ]
      },
      {
        Sid    = "AssumeProdDeployRole"
        Effect = "Allow"
        Action = [
          "sts:AssumeRole",
          "sts:TagSession",
        ]
        Resource = [
          module.prod.deploy_role_arn,
        ]
      },
    ]
  })
}

# --- Per-environment resources ---

module "stage" {
  source = "./modules/environment"

  providers = {
    aws = aws.stage
  }

  environment = "stage"
  ci_role_arn = aws_iam_role.ci.arn
}

module "prod" {
  source = "./modules/environment"

  providers = {
    aws = aws.prod
  }

  environment = "prod"
  ci_role_arn = aws_iam_role.ci_prod.arn
}
