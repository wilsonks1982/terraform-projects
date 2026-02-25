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
  source       = "../modules/s3-static-website" # Relative path to the module
  bucket_name  = "andarbahar-billboard-demo-app"
  website_dir  = "../static-site-andarbahar-billboard-demo-app/website" # Relative path to your website files from the module
}

output "s3_bucket_name" {
  description = "The name of the S3 bucket hosting the static website"
  value       = module.s3_static_site.website_url
}

