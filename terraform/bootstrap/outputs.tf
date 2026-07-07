output "ci_role_arn" {
  description = "CI role ARN for the publish job + stage deploys (AWS_CI_ROLE_ARN: repo variable, and the stage GitHub environment)"
  value       = aws_iam_role.ci.arn
}

output "ci_prod_role_arn" {
  description = "CI role ARN for prod deploys (set as AWS_CI_ROLE_ARN in the GitHub prod environment)"
  value       = aws_iam_role.ci_prod.arn
}

output "artifacts_bucket" {
  description = "S3 bucket for CI artifacts"
  value       = aws_s3_bucket.ci_artifacts.id
}

output "stage_deploy_role_arn" {
  description = "Stage deploy role ARN (set as DEPLOY_ROLE_ARN in GitHub stage environment)"
  value       = module.stage.deploy_role_arn
}

output "stage_tf_state_bucket" {
  description = "Stage Terraform state bucket (set as TF_STATE_BUCKET in GitHub stage environment)"
  value       = module.stage.tf_state_bucket
}

output "prod_deploy_role_arn" {
  description = "Prod deploy role ARN (set as DEPLOY_ROLE_ARN in GitHub prod environment)"
  value       = module.prod.deploy_role_arn
}

output "prod_tf_state_bucket" {
  description = "Prod Terraform state bucket (set as TF_STATE_BUCKET in GitHub prod environment)"
  value       = module.prod.tf_state_bucket
}
