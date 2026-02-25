
variable "region" {
  description = "The AWS region to create the S3 bucket in"
  type        = string
  default     = "ap-south-1"
}

variable "bucket_name" {
  description = "The name of the S3 bucket"
  type        = string
  default     = null
}

variable "force_destroy" {
  description = "A boolean that indicates all objects should be deleted from the bucket so that the bucket can be destroyed without error"
  type        = bool
  default     = false
}

variable "object_lock_enabled" {
  description = "Whether S3 bucket should have an Object Lock configuration enabled."
  type        = bool
  default     = false
}

variable "tags" {
  description = "A map of tags to assign to the bucket"
  type        = map(string)
  default     = {}
}

locals {
    bucket_creation_condition = var.bucket_name != null ? 1 : 0
}

resource "aws_s3_bucket" "this" {

  # Count is used to conditionally create the bucket only if a name is provided
  count = local.bucket_creation_condition == 1 ? 1 : 0

  # Bucket name
  bucket = var.bucket_name

  # Region
  region = var.region

  # Force destroy to true to allow deletion of non-empty buckets
  force_destroy = var.force_destroy

  # Whether S3 bucket should have an Object Lock configuration enabled.
  object_lock_enabled = var.object_lock_enabled

  # Tags
  tags = var.tags
}