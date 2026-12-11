# The website runs on ECS Fargate: no servers or Kubernetes cluster to pay for or patch.
# One "task" (copy of the site) holds both containers:
#   web - nginx serving the website on port 8080
#   api - the Node.js API on port 3000, which saves form requests and emails you
# With desired_count = 2, ECS keeps one copy in each Availability Zone. If a copy
# crashes or fails its health check, ECS replaces it automatically.

resource "aws_ecs_cluster" "main" {
  name = local.name

  setting {
    name  = "containerInsights"
    value = "disabled" # extra cost; basic CPU and memory metrics are still free
  }
}

resource "aws_cloudwatch_log_group" "web" {
  name              = "/ecs/${local.name}/web"
  retention_in_days = var.log_retention_days
}

resource "aws_cloudwatch_log_group" "api" {
  name              = "/ecs/${local.name}/api"
  retention_in_days = var.log_retention_days
}

# ---------------- Security group for the containers ----------------

resource "aws_security_group" "app" {
  name        = "${local.name}-app"
  description = "Website containers: inbound only from the load balancer"
  vpc_id      = aws_vpc.main.id
  tags        = { Name = "${local.name}-app" }
}

resource "aws_vpc_security_group_ingress_rule" "app_web" {
  security_group_id            = aws_security_group.app.id
  description                  = "Website from the load balancer"
  referenced_security_group_id = aws_security_group.alb.id
  ip_protocol                  = "tcp"
  from_port                    = 8080
  to_port                      = 8080
}

resource "aws_vpc_security_group_ingress_rule" "app_api" {
  security_group_id            = aws_security_group.app.id
  description                  = "API from the load balancer"
  referenced_security_group_id = aws_security_group.alb.id
  ip_protocol                  = "tcp"
  from_port                    = 3000
  to_port                      = 3000
}

resource "aws_vpc_security_group_egress_rule" "app_https" {
  security_group_id = aws_security_group.app.id
  description       = "HTTPS to AWS services (ECR, Secrets Manager, SES, CloudWatch)"
  cidr_ipv4         = "0.0.0.0/0"
  ip_protocol       = "tcp"
  from_port         = 443
  to_port           = 443
}

resource "aws_vpc_security_group_egress_rule" "app_db" {
  security_group_id            = aws_security_group.app.id
  description                  = "PostgreSQL"
  referenced_security_group_id = aws_security_group.db.id
  ip_protocol                  = "tcp"
  from_port                    = 5432
  to_port                      = 5432
}

# ---------------- IAM roles ----------------

data "aws_iam_policy_document" "ecs_assume" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["ecs-tasks.amazonaws.com"]
    }
    condition {
      test     = "StringEquals"
      variable = "aws:SourceAccount"
      values   = [data.aws_caller_identity.current.account_id]
    }
  }
}

# Used by ECS itself to pull the images and write logs.
resource "aws_iam_role" "execution" {
  name               = "${local.name}-ecs-execution"
  assume_role_policy = data.aws_iam_policy_document.ecs_assume.json
}

resource "aws_iam_role_policy_attachment" "execution" {
  role       = aws_iam_role.execution.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy"
}

# Used by the app: read the database password, send the notification email. Nothing else.
resource "aws_iam_role" "task" {
  name               = "${local.name}-ecs-task"
  assume_role_policy = data.aws_iam_policy_document.ecs_assume.json
}

resource "aws_iam_role_policy" "task" {
  name = "app-permissions"
  role = aws_iam_role.task.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid      = "ReadDatabasePassword"
        Effect   = "Allow"
        Action   = ["secretsmanager:GetSecretValue"]
        Resource = aws_db_instance.main.master_user_secret[0].secret_arn
      },
      {
        Sid      = "SendNotificationEmail"
        Effect   = "Allow"
        Action   = ["ses:SendEmail"]
        Resource = [aws_sesv2_email_identity.domain.arn, aws_sesv2_email_identity.notify.arn]
        Condition = {
          StringEquals = { "ses:FromAddress" = local.notify_from }
        }
      },
    ]
  })
}

# ---------------- Task definition ----------------

locals {
  read_only_container = {
    readonlyRootFilesystem = true
    privileged             = false
    linuxParameters        = { capabilities = { drop = ["ALL"] } }
  }
}

resource "aws_ecs_task_definition" "site" {
  family                   = "${local.name}-site"
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  cpu                      = var.task_cpu
  memory                   = var.task_memory
  execution_role_arn       = aws_iam_role.execution.arn
  task_role_arn            = aws_iam_role.task.arn

  runtime_platform {
    operating_system_family = "LINUX"
    cpu_architecture        = "X86_64"
  }

  # Writable scratch space, because the containers' own filesystems are read-only.
  volume { name = "web-tmp" }
  volume { name = "api-tmp" }

  container_definitions = jsonencode([
    merge(local.read_only_container, {
      name         = "web"
      image        = "${aws_ecr_repository.app["frontend"].repository_url}:${var.image_tag}"
      essential    = true
      user         = "101"
      portMappings = [{ containerPort = 8080, protocol = "tcp" }]
      mountPoints  = [{ sourceVolume = "web-tmp", containerPath = "/tmp" }]
      logConfiguration = {
        logDriver = "awslogs"
        options = {
          awslogs-group         = aws_cloudwatch_log_group.web.name
          awslogs-region        = var.region
          awslogs-stream-prefix = "web"
        }
      }
    }),
    merge(local.read_only_container, {
      name         = "api"
      image        = "${aws_ecr_repository.app["backend"].repository_url}:${var.image_tag}"
      essential    = true
      user         = "1000:1000"
      portMappings = [{ containerPort = 3000, protocol = "tcp" }]
      mountPoints  = [{ sourceVolume = "api-tmp", containerPath = "/tmp" }]
      stopTimeout  = 30
      environment = [
        { name = "PORT", value = "3000" },
        { name = "AWS_REGION", value = var.region },
        { name = "DB_HOST", value = aws_db_instance.main.address },
        { name = "DB_PORT", value = "5432" },
        { name = "DB_NAME", value = "redsparrow" },
        { name = "DB_SECRET_ARN", value = aws_db_instance.main.master_user_secret[0].secret_arn },
        { name = "NOTIFY_FROM", value = local.notify_from },
        { name = "NOTIFY_TO", value = var.notify_email },
      ]
      logConfiguration = {
        logDriver = "awslogs"
        options = {
          awslogs-group         = aws_cloudwatch_log_group.api.name
          awslogs-region        = var.region
          awslogs-stream-prefix = "api"
        }
      }
    }),
  ])
}

# ---------------- Service ----------------

resource "aws_ecs_service" "site" {
  name                              = "${local.name}-site"
  cluster                           = aws_ecs_cluster.main.id
  task_definition                   = aws_ecs_task_definition.site.arn
  desired_count                     = var.desired_count
  launch_type                       = "FARGATE"
  platform_version                  = "LATEST"
  health_check_grace_period_seconds = 60
  enable_execute_command            = false
  propagate_tags                    = "SERVICE"

  # Rolling update with no downtime; if the new version never becomes healthy,
  # ECS automatically rolls back to the previous one.
  deployment_minimum_healthy_percent = 100
  deployment_maximum_percent         = 200
  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }

  network_configuration {
    subnets          = aws_subnet.public[*].id
    security_groups  = [aws_security_group.app.id]
    assign_public_ip = true # outbound only; the security group blocks all inbound except the load balancer
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.web.arn
    container_name   = "web"
    container_port   = 8080
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.api.arn
    container_name   = "api"
    container_port   = 3000
  }

  depends_on = [aws_lb_listener_rule.api, aws_lb_listener_rule.web]

  lifecycle {
    # After the first deploy, the CI/CD pipeline registers new task definitions.
    # Terraform must not roll the site back to the image tag in terraform.tfvars.
    ignore_changes = [task_definition]

    precondition {
      condition     = var.image_tag != "set-me"
      error_message = "Set image_tag in terraform.tfvars to the commit id the pipeline pushed to ECR (README step 6)."
    }
  }
}
