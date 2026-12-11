output "name_servers" {
  description = "Put these 4 name servers into GoDaddy for your domain."
  value       = aws_route53_zone.main.name_servers
}

output "region" {
  value = var.region
}

output "site_url" {
  value = "https://www.${var.domain}"
}

output "ecr_frontend" {
  value = aws_ecr_repository.app["frontend"].repository_url
}

output "ecr_backend" {
  value = aws_ecr_repository.app["backend"].repository_url
}

output "ecs_cluster" {
  description = "GitHub variable ECS_CLUSTER."
  value       = aws_ecs_cluster.main.name
}

output "ecs_service" {
  description = "GitHub variable ECS_SERVICE."
  value       = aws_ecs_service.site.name
}

output "db_host" {
  value = aws_db_instance.main.address
}

output "db_secret_arn" {
  value = aws_db_instance.main.master_user_secret[0].secret_arn
}

output "github_actions_role_arn" {
  description = "Add this as the GitHub repository secret AWS_ROLE_ARN."
  value       = aws_iam_role.github_actions.arn
}
