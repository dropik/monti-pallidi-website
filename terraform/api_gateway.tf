resource "aws_apigatewayv2_api" "email" {
  name          = "${local.prefix}-email-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = var.domain_name != null ? concat(var.allowed_origins, ["https://${var.domain_name}", "https://www.${var.domain_name}"]) : var.allowed_origins
    allow_methods = ["POST", "OPTIONS"]
    allow_headers = ["Content-Type"]
    max_age       = 86400
  }
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.email.id
  name        = "$default"
  auto_deploy = true

  default_route_settings {
    throttling_burst_limit = 20
    throttling_rate_limit  = 10
  }
}

resource "aws_apigatewayv2_integration" "email" {
  api_id                 = aws_apigatewayv2_api.email.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.email.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "email" {
  api_id    = aws_apigatewayv2_api.email.id
  route_key = "POST /email"
  target    = "integrations/${aws_apigatewayv2_integration.email.id}"
}

resource "aws_lambda_permission" "api_gateway" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.email.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.email.execution_arn}/*/*"
}

# --- Custom domain (conditional on domain_name) ---

resource "aws_acm_certificate" "api" {
  count             = var.domain_name != null ? 1 : 0
  domain_name       = "api.${var.domain_name}"
  validation_method = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_acm_certificate_validation" "api" {
  count           = var.domain_name != null ? 1 : 0
  certificate_arn = aws_acm_certificate.api[0].arn
}

resource "aws_apigatewayv2_domain_name" "api" {
  count       = var.domain_name != null ? 1 : 0
  domain_name = "api.${var.domain_name}"

  domain_name_configuration {
    certificate_arn = aws_acm_certificate_validation.api[0].certificate_arn
    endpoint_type   = "REGIONAL"
    security_policy = "TLS_1_2"
  }
}

resource "aws_apigatewayv2_api_mapping" "api" {
  count       = var.domain_name != null ? 1 : 0
  api_id      = aws_apigatewayv2_api.email.id
  domain_name = aws_apigatewayv2_domain_name.api[0].id
  stage       = aws_apigatewayv2_stage.default.id
}
