terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }

  # Recommended: keep state in S3 with locking. Create the bucket once, then uncomment.
  # backend "s3" {
  #   bucket       = "redsparrow-terraform-state-<your-account-id>"
  #   key          = "website/terraform.tfstate"
  #   region       = "ap-south-1"
  #   encrypt      = true
  #   use_lockfile = true
  # }
}

provider "aws" {
  region = var.region

  default_tags {
    tags = {
      Project   = var.project
      ManagedBy = "terraform"
      Owner     = "Red Sparrow Cloud Computing"
    }
  }
}

data "aws_caller_identity" "current" {}
