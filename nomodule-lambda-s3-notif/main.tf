terraform {
    required_version = ">= 1.3.0" # Specify the required Terraform version
    required_providers {
        aws = {
        source  = "hashicorp/aws"
        version = "~> 5.0" # Specify the required AWS provider version
        }
    }
}



variable "aws_region" {
  default = "ap-south-1" # Mumbai
}
variable "aws_profile" {
  default = "wilson-admin" # Specify the AWS profile to use
}

variable "aws_project" {
  default = "study-terraform-aws"
}

provider "aws" {
  region                   = var.aws_region
  shared_credentials_files = ["~/.aws/credentials"]
  shared_config_files      = ["~/.aws/config"]
  profile                  = var.aws_profile
  default_tags {
    tags = {
      Project     = var.aws_project
      Owner       = var.aws_profile
    }
  }
}




# IAM role for Lambda execution
resource "aws_iam_role" "lambda_exec_role" {
  name = "lambda_exec_role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "lambda.amazonaws.com"
      }
    }]
  })
}

# Attach policies to Lambda role
resource "aws_iam_role_policy_attachment" "lambda_basic_execution" {
  role       = aws_iam_role.lambda_exec_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_role_policy_attachment" "lambda_s3_read" {
  role       = aws_iam_role.lambda_exec_role.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonS3ReadOnlyAccess"
}

# Package lambda code into zip archive from local file using archive_file data source
data "archive_file" "lambda_zip" {
  type        = "zip"
  source_file = "${path.module}/lambda/index.js"  # path to your local lambda source file
  output_path = "${path.module}/lambda/lambda.zip"
}

# Lambda function resource using the generated zip file
resource "aws_lambda_function" "s3_event_lambda" {
  function_name = "s3EventLambdaStateless"
  role          = aws_iam_role.lambda_exec_role.arn
  handler       = "index.handler"  # adjust according to your runtime and file
  runtime       = "nodejs18.x"     # adjust for your runtime

  filename         = data.archive_file.lambda_zip.output_path
  source_code_hash = data.archive_file.lambda_zip.output_base64sha256

  memory_size = 128
  timeout     = 10

  # Execute only after archive is created
  depends_on = [data.archive_file.lambda_zip]

  environment {
    variables = {
      LOG_LEVEL = "INFO"
    }
  }
}

# Lambda permission to allow S3 to invoke function
resource "aws_lambda_permission" "allow_s3" {
  statement_id  = "AllowExecutionFromS3"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.s3_event_lambda.function_name
  principal     = "s3.amazonaws.com"
  source_arn    = aws_s3_bucket.nomodule_bucket.arn
}

# S3 bucket notification triggers Lambda on object create
resource "aws_s3_bucket_notification" "bucket_notification" {
  bucket = aws_s3_bucket.nomodule_bucket.id

  lambda_function {
    lambda_function_arn = aws_lambda_function.s3_event_lambda.arn
    events              = ["s3:ObjectCreated:*"]

    # Optional: filter for specific object types or prefixes
    filter_suffix = ".json"
  }

  depends_on = [aws_lambda_permission.allow_s3]
}

# S3 bucket resource
resource "aws_s3_bucket" "nomodule_bucket" {
  bucket = "nomodule-s3-event-lambda-bucket"
}




