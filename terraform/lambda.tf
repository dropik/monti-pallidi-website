data "archive_file" "lambda_zip" {
  type        = "zip"
  source_dir  = "${path.module}/lambda-build"
  output_path = "${path.module}/.build/lambda.zip"
}

resource "aws_lambda_function" "email" {
  function_name    = "${local.prefix}-email"
  role             = aws_iam_role.lambda.arn
  handler          = "index.handler"
  runtime          = "nodejs22.x"
  timeout          = 15
  memory_size      = 256
  filename         = data.archive_file.lambda_zip.output_path
  source_code_hash = data.archive_file.lambda_zip.output_base64sha256

  environment {
    variables = {
      TURNSTILE_SECRET_SSM_PATH = aws_ssm_parameter.turnstile_secret.name
      SMTP_CREDENTIALS_SSM_PATH = aws_ssm_parameter.smtp_credentials.name
      SMTP_FROM                 = var.smtp_from
      SMTP_TO                   = var.smtp_to
    }
  }
}

resource "aws_cloudwatch_log_group" "lambda" {
  name              = "/aws/lambda/${local.prefix}-email"
  retention_in_days = 30
}

resource "aws_iam_role" "lambda" {
  name = "${local.prefix}-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "lambda.amazonaws.com"
      }
    }]
  })
}

resource "aws_iam_role_policy" "lambda" {
  name = "${local.prefix}-lambda-policy"
  role = aws_iam_role.lambda.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "logs:CreateLogStream",
          "logs:PutLogEvents",
        ]
        Resource = "${aws_cloudwatch_log_group.lambda.arn}:*"
      },
      {
        Effect = "Allow"
        Action = "ssm:GetParameter"
        Resource = [
          aws_ssm_parameter.turnstile_secret.arn,
          aws_ssm_parameter.smtp_credentials.arn,
        ]
      },
    ]
  })
}

resource "aws_ssm_parameter" "turnstile_secret" {
  name  = "/${local.prefix}/turnstile-secret-key"
  type  = "SecureString"
  value = cloudflare_turnstile_widget.contact.secret
}

resource "aws_ssm_parameter" "smtp_credentials" {
  name  = "/${local.prefix}/smtp-credentials"
  type  = "SecureString"
  value = var.smtp_credentials

  lifecycle {
    # Placeholder value seeded by Terraform; real value is set in the SSM console.
    # (The Turnstile secret above needs no such placeholder — Cloudflare generates it
    # and Terraform writes it straight into SSM.)
    ignore_changes = [value]
  }
}
