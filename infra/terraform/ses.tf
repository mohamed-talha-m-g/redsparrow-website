# Amazon SES sends you an email for every assessment request.
# - Your domain is verified with DKIM records in Route 53, so the mail is signed and
#   lands in the inbox, not spam.
# - Your notification inbox is verified too: AWS emails it a link once; click it.
# A new SES account starts in "sandbox" mode, which only sends to verified addresses.
# That is all this site needs, because it only ever emails you.

locals {
  notify_from = "no-reply@${var.domain}"
  alert_to    = var.alert_email != "" ? var.alert_email : var.notify_email
}

resource "aws_sesv2_email_identity" "domain" {
  email_identity = var.domain
}

resource "aws_route53_record" "ses_dkim" {
  count   = 3
  zone_id = aws_route53_zone.main.zone_id
  name    = "${aws_sesv2_email_identity.domain.dkim_signing_attributes[0].tokens[count.index]}._domainkey.${var.domain}"
  type    = "CNAME"
  ttl     = 1800
  records = ["${aws_sesv2_email_identity.domain.dkim_signing_attributes[0].tokens[count.index]}.dkim.amazonses.com"]

  allow_overwrite = true
}

# Tells receiving mail servers what to do with mail that fails checks; reports go nowhere for now.
resource "aws_route53_record" "dmarc" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "_dmarc.${var.domain}"
  type    = "TXT"
  ttl     = 3600
  records = ["v=DMARC1; p=quarantine; adkim=r; aspf=r"]

  allow_overwrite = true
}

resource "aws_sesv2_email_identity" "notify" {
  email_identity = var.notify_email
}
