terraform {
  required_version = ">= 1.5.7"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 6.5"
    }
  }
}

variable "bucket" {
  description = "Name of S3 bucket to use"
  type        = string
  default     = ""
}


variable "create_lambda_permission" {
    description = "Whether to create the lambda permission for S3 to invoke the lambda function"
    type        = bool
    default     = true
}

variable "tags" {
  description = "A map of tags to assign to the resources"
  type        = map(string)
  default     = {}
}

# Map of S3 bucket notifications to Lambda function
# Example:
# lambda_notifications = {
#   notification1 = {
#     lambda_function_arn = "arn:aws:lambda:us-west-2:123456789012:function:my-function"
#     events              = ["s3:ObjectCreated:*"]
#     filter_prefix       = "images/"
#     filter_suffix       = ".jpg"
#   }
#   notification2 = {
#     lambda_function_arn = "arn:aws:lambda:us-west-2:123456789012:function:another-function"
#     events              = ["s3:ObjectRemoved:*"]
#   }
# }
variable "lambda_notifications" {
  description = "Map of S3 bucket notifications to Lambda function"
  type        = any
  default     = {}
}


# Retrieve current AWS partition
# This is used to construct ARNs that are partition-aware (e.g., aws, aws-cn, aws-us-gov)
data "aws_partition" "current" {}

locals {
  bucket_arn = "arn:${data.aws_partition.current.partition}:s3:::${var.bucket}"
}





# Create Lambda permission for S3 to invoke the Lambda function
resource "aws_lambda_permission" "s3_invoke" {
  for_each = { for k, v in var.lambda_notifications : k => v if var.create_lambda_permission }

  statement_id_prefix = "AllowLambdaS3BucketNotification-"
  action              = "lambda:InvokeFunction"
  function_name       = each.value.lambda_function_name
  qualifier           = try(each.value.qualifier, null)
  principal           = "s3.amazonaws.com"
  source_arn          = local.bucket_arn
  source_account      = try(each.value.source_account, null)

}

# Create S3 bucket notification resource
resource "aws_s3_bucket_notification" "this" {
  # bucket to attach the notification to
  bucket = var.bucket
  # dynamic block to create multiple lambda function notifications
  dynamic "lambda_function" {
    for_each = var.lambda_notifications
    content {
      lambda_function_arn = lambda_function.value.lambda_function_arn
      events              = lambda_function.value.events
      filter_prefix       = lookup(lambda_function.value, "filter_prefix", null)
      filter_suffix       = lookup(lambda_function.value, "filter_suffix", null)
    }
  }


  # Ensure the lambda permission is created before the notification
  depends_on = [
    aws_lambda_permission.s3_invoke
  ]
}