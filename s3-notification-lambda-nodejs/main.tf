terraform {
    required_version = ">= 1.5.7"

    required_providers {
        aws = {
            source = "hashicorp/aws"
            version = ">= 6.5"
        }
    }
}

provider "aws" {
    region  = "ap-south-1"
    profile = "wilson-admin"
}



/*
This setup takes care of packaging the Lambda source code from the local path 
into a deployment package, creating the Lambda function with the specified runtime 
and handler, and attaching basic metadata like tags. The module also manages IAM 
roles for execution under the hood unless customized.
*/
module "s3_lambda_function" {

    # Source of the Lambda module
    source = "terraform-aws-modules/lambda/aws"

    # A description for the Lambda function
    description    = "Lambda function to process S3 notifications"
    
    # A unique name for the Lambda function
    function_name = "my-s3-notification-lambda-function"
    
    # Lambda function entry pointpoint in your code
    handler       = "lambdaFunction.handler"

    # Lambda function runtime 
    runtime       = "nodejs18.x"  # Options include: nodejs18.x, python3.9, java11, go1.x, 

    # Path to the Lambda function source code
    source_path = "../s3-notification-lambda-nodejs/src"

    # IAM role for the Lambda function - Controls whether IAM role for Lambda Function should be created
    create_role = true

    tags = {
        Environment = "Dev"
        Project     = "S3 Notification Lambda Trigger Sample"
    }

    depends_on = [module.s3-bucket-core]
}


module "s3_notification_lambda" {
    source = "../.modules/s3-bucket-notification-lambda"

    bucket = "s3-notification-lambda-trigger-sample-bucket"

    lambda_notifications = {
        notify_lambda_on_object_created = {
            lambda_function_arn = module.s3_lambda_function.lambda_function_arn
            lambda_function_name = module.s3_lambda_function.lambda_function_name
            events              = ["s3:ObjectCreated:*"]
            # filter_prefix       = "uploads/"
            # filter_suffix       = ".txt"
        }
    }

    depends_on = [module.s3-bucket-core, module.s3_lambda_function]
}

module "s3-bucket-core" {
    source = "../.modules/aws-s3-bucket-core"

    bucket_name    = "s3-notification-lambda-trigger-sample-bucket"
    force_destroy  = true
    object_lock_enabled = false

    tags = {
        Environment = "Dev"
        Project     = "S3 Notification Lambda Trigger Sample"
    }
  
}
