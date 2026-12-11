# Route 53 hosts the DNS for your GoDaddy domain.
# After the first apply, copy the 4 name servers from the output "name_servers"
# into GoDaddy (My Products > Domain > DNS > Nameservers > Change > "I'll use my own").

resource "aws_route53_zone" "main" {
  name    = var.domain
  comment = "Red Sparrow website"
}

# Free public TLS certificate for the domain and www, validated through DNS.
resource "aws_acm_certificate" "site" {
  domain_name               = var.domain
  subject_alternative_names = ["www.${var.domain}"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_route53_record" "cert_validation" {
  # Keys are the two fixed domain names, so Terraform can plan before the certificate exists.
  for_each = toset([var.domain, "www.${var.domain}"])

  zone_id = aws_route53_zone.main.zone_id
  name    = one([for d in aws_acm_certificate.site.domain_validation_options : d.resource_record_name if d.domain_name == each.key])
  type    = one([for d in aws_acm_certificate.site.domain_validation_options : d.resource_record_type if d.domain_name == each.key])
  records = [one([for d in aws_acm_certificate.site.domain_validation_options : d.resource_record_value if d.domain_name == each.key])]
  ttl             = 300
  allow_overwrite = true
}

# Waits until the certificate is issued. This only succeeds after GoDaddy
# points to the Route 53 name servers (see README step 2).
resource "aws_acm_certificate_validation" "site" {
  certificate_arn         = aws_acm_certificate.site.arn
  validation_record_fqdns = [for r in aws_route53_record.cert_validation : r.fqdn]

  timeouts {
    create = "2h"
  }
}

# Tells certificate authorities that only Amazon may issue certificates for this domain.
resource "aws_route53_record" "caa" {
  zone_id = aws_route53_zone.main.zone_id
  name    = var.domain
  type    = "CAA"
  ttl     = 3600
  records = ["0 issue \"amazon.com\"", "0 issuewild \";\""]

  allow_overwrite = true # replaces a CAA record that may already exist in the zone
}

# The site's addresses: both the bare domain and www point at the load balancer.
resource "aws_route53_record" "site" {
  for_each = toset([var.domain, "www.${var.domain}"])
  zone_id  = aws_route53_zone.main.zone_id
  name     = each.value
  type     = "A"

  allow_overwrite = true # replaces old A records, e.g. ones pointing at a demo EC2 instance

  alias {
    name                   = aws_lb.main.dns_name
    zone_id                = aws_lb.main.zone_id
    evaluate_target_health = true
  }
}
