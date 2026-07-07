resource "aws_acm_certificate" "website" {
  count    = var.domain_name != null ? 1 : 0
  provider = aws.us_east_1

  domain_name               = var.domain_name
  subject_alternative_names = ["www.${var.domain_name}"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_acm_certificate_validation" "website" {
  count    = var.domain_name != null ? 1 : 0
  provider = aws.us_east_1

  certificate_arn = aws_acm_certificate.website[0].arn
}
