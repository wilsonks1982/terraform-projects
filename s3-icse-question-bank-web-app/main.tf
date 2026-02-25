terraform {
    required_providers {
        aws = {
        source  = "hashicorp/aws"
        version = "~> 5.0"
        }
    }
}

provider "aws" {
  region = "ap-south-1"
  profile = "wilson-admin"
}

module "s3_static_site" {
  source       = "../.modules/aws-s3-static-site"
  bucket_name  = "icse-question-bank-web-app"
  website_dir  = "../../s3-icse-question-bank-web-app/website"
}

output "s3_bucket_name" {
  description = "The name of the S3 bucket hosting the static website"
  value       = module.s3_static_site.website_url
}

