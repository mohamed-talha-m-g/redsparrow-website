variable "region" {
  description = "AWS region. ap-south-1 is Mumbai."
  type        = string
  default     = "ap-south-1"
}

variable "project" {
  description = "Name prefix for every resource."
  type        = string
  default     = "redsparrow"
}

variable "domain" {
  description = "Your domain (bought at GoDaddy). The site is served on this and on www.<domain>."
  type        = string
  default     = "redsparrowenterprise.in"
}

variable "vpc_cidr" {
  type    = string
  default = "10.30.0.0/16"
}

# ---------------- Website containers (ECS Fargate) ----------------

variable "image_tag" {
  description = "Image tag to start with: the 7-character commit id the pipeline pushed to ECR. After the first deploy, the pipeline manages the tag."
  type        = string
  default     = "set-me"
}

variable "desired_count" {
  description = "How many copies of the website run. 2 = one per Availability Zone (survives a zone failure). 1 = cheapest."
  type        = number
  default     = 2
}

variable "task_cpu" {
  description = "CPU units for one copy (both containers together). 256 = 0.25 vCPU."
  type        = number
  default     = 256
}

variable "task_memory" {
  description = "Memory in MiB for one copy (both containers together)."
  type        = number
  default     = 512
}

# ---------------- Database ----------------

variable "db_instance_class" {
  type    = string
  default = "db.t4g.micro"
}

variable "db_engine_version" {
  type    = string
  default = "17"
}

variable "db_multi_az" {
  description = "true adds a standby database in a second zone that takes over automatically (roughly doubles the database cost)."
  type        = bool
  default     = false
}

variable "db_backup_retention_days" {
  description = "Days of automatic daily backups with point-in-time restore."
  type        = number
  default     = 7
}

variable "db_deletion_protection" {
  description = "Set to false only when you really want terraform destroy to delete the database."
  type        = bool
  default     = true
}

# ---------------- Email ----------------

variable "notify_email" {
  description = "Inbox that receives an email for every assessment request (AWS sends it a verification link once)."
  type        = string
}

variable "alert_email" {
  description = "Inbox for alarms and budget warnings. Defaults to notify_email."
  type        = string
  default     = ""
}

variable "monthly_budget_usd" {
  description = "You get an email when this month's AWS bill is forecast to pass 80% and 100% of this amount."
  type        = number
  default     = 90
}

# ---------------- WAF ----------------

variable "waf_rate_limit" {
  description = "Requests allowed from one IP in any 5-minute window before WAF blocks it."
  type        = number
  default     = 300
}

# ---------------- CI/CD ----------------

variable "github_owner" {
  description = "Your GitHub user or organisation name."
  type        = string
}

variable "github_repo" {
  description = "The private repository that holds this code."
  type        = string
  default     = "redsparrow-platform"
}

variable "github_sub_prefix" {
  description = "The repo's OIDC subject prefix from GitHub (Settings > Actions > OIDC), e.g. repo:owner@123/repo@456. Leave empty for repos created before 15 July 2026."
  type        = string
  default     = ""
}

variable "log_retention_days" {
  type    = number
  default = 14
}
