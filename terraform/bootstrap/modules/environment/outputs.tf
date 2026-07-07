output "deploy_role_arn" {
  description = "ARN of the deploy IAM role in this account"
  value       = aws_iam_role.deploy.arn
}

output "tf_state_bucket" {
  description = "Name of the Terraform state S3 bucket"
  value       = aws_s3_bucket.tf_state.id
}
