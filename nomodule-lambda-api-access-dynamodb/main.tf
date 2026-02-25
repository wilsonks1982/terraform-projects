/*
Terraform configuration file for Lambda function with Function URL accessing DynamoDB table.

Resources:
1. DynamoDB Table
2. IAM Role 
3. IAM Policy for Lambda Execution
4. IAM Role Policy Attachment
5. Lambda Function
6. Lambda Function URL
7. Lambda Permission for Function URL access
8. Lambda Permission for Invoke Action

Data Sources:
1. AWS Caller Identity - to get current AWS account details
2. AWS Region - to get current AWS region

*/

terraform {
  required_version = ">= 1.12.2"
  required_providers {
    aws = {
        source = "hashicorp/aws"
        version = ">= 6.17.0"
    }
  }
}

provider "aws" {
    region  = "ap-south-1"
    profile = "wilson-admin"
}

# Get current AWS account details
data "aws_caller_identity" "current" {}

# Get current AWS region
data "aws_region" "current" {}


/*
Creates a DynamoDB table named "Messages" with a primary key "id".

The following arguments are required:
    attribute - (Required) Set of nested attribute definitions. Only required for hash_key and range_key attributes. See below.
    hash_key - (Required, Forces new resource) Attribute to use as the hash (partition) key. Must also be defined as an attribute. See below.
    name - (Required) Unique within a region name of the table.

The following arguments are optional:
    region - (Optional) Region where this resource will be managed. Defaults to the Region set in the provider configuration.
    billing_mode - (Optional) Controls how you are charged for read and write throughput and how you manage capacity. The valid values are PROVISIONED and PAY_PER_REQUEST. Defaults to PROVISIONED.
    deletion_protection_enabled - (Optional) Enables deletion protection for table. Defaults to false.
    import_table - (Optional) Import Amazon S3 data into a new table. See below.
    global_secondary_index - (Optional) Describe a GSI for the table; subject to the normal limits on the number of GSIs, projected attributes, etc. See below.
    local_secondary_index - (Optional, Forces new resource) Describe an LSI on the table; these can only be allocated at creation so you cannot change this definition after you have created the resource. See below.
    on_demand_throughput - (Optional) Sets the maximum number of read and write units for the specified on-demand table. See below.
    point_in_time_recovery - (Optional) Enable point-in-time recovery options. See below.
    range_key - (Optional, Forces new resource) Attribute to use as the range (sort) key. Must also be defined as an attribute, see below.
    read_capacity - (Optional) Number of read units for this table. If the billing_mode is PROVISIONED, this field is required.
    replica - (Optional) Configuration block(s) with DynamoDB Global Tables V2 (version 2019.11.21) replication configurations. See below.
    restore_date_time - (Optional) Time of the point-in-time recovery point to restore.
    restore_source_name - (Optional) Name of the table to restore. Must match the name of an existing table.
    restore_source_table_arn - (Optional) ARN of the source table to restore. Must be supplied for cross-region restores.
    restore_to_latest_time - (Optional) If set, restores table to the most recent point-in-time recovery point.
    server_side_encryption - (Optional) Encryption at rest options. AWS DynamoDB tables are automatically encrypted at rest with an AWS-owned Customer Master Key if this argument isn't specified. Must be supplied for cross-region restores. See below.
    stream_enabled - (Optional) Whether Streams are enabled.
    stream_view_type - (Optional) When an item in the table is modified, StreamViewType determines what information is written to the table's stream. Valid values are KEYS_ONLY, NEW_IMAGE, OLD_IMAGE, NEW_AND_OLD_IMAGES.
    table_class - (Optional) Storage class of the table. Valid values are STANDARD and STANDARD_INFREQUENT_ACCESS. Default value is STANDARD.
    tags - (Optional) A map of tags to populate on the created table. If configured with a provider default_tags configuration block present, tags with matching keys will overwrite those defined at the provider-level.
    ttl - (Optional) Configuration block for TTL. See below.
    warm_throughput - (Optional) Sets the number of warm read and write units for the specified table. See below.
    write_capacity - (Optional) Number of write units for this table. If the billing_mode is PROVISIONED, this field is required.

attribute
    name - (Required) Name of the attribute
    type - (Required) Attribute type. Valid values are S (string), N (number), B (binary).

*/
resource "aws_dynamodb_table" "messages" {
  name         = "Messages"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"    
  }

  # billing_mode = "PAY_PER_REQUEST"

  tags = {
    Environment = "Study"
    Project     = "Lambda HTTP Function URL Tutorial"
  }
}

resource "aws_iam_role" "lambda_exec_role" {
  name = "lambda-api-access-dynamodb-exec-role"
  path = "/service-role/"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      }
    ]
  })
}

resource "aws_iam_policy" "lambda_exec_policy" {
  name = "lambda-api-access-dynamodb-exec-policy"
  path = "/service-role/"

  policy = jsonencode({
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": "logs:CreateLogGroup",
            "Resource": "arn:aws:logs:ap-south-1:474668423927:*"
        },
        {
            "Effect": "Allow",
            "Action": [
                "logs:CreateLogStream",
                "logs:PutLogEvents"
            ],
            "Resource": [
                "arn:aws:logs:ap-south-1:474668423927:log-group:/aws/lambda/api-access-dynamodb-function-url:*"
            ]
        },
        {
            Effect = "Allow",
            Action = [
                "dynamodb:PutItem",
                "dynamodb:Scan",
                "dynamodb:GetItem",
                "dynamodb:Query"
            ],
            Resource = [
                aws_dynamodb_table.messages.arn
            ]
        }
    ]
 })
 tags = {}
}

/*
Attaches a managed policy to an IAM role.
Using terraform import, import IAM Role Policy Attachments using the role_name/policy_arn. For example:
$ terraform import aws_iam_role_policy_attachment.lambda_exec_role_attachment api-access-dynamodb-function-url-role-49156mft/arn:aws:iam::474668423927:policy/service-role/AWSLambdaBasicExecutionRole-75ef9e1f-bd95-4bbf-a30a-96659bca6a1a

*/
resource "aws_iam_role_policy_attachment" "lambda_exec_role_attachment" {
  role       = aws_iam_role.lambda_exec_role.name
  policy_arn = aws_iam_policy.lambda_exec_policy.arn
}





data "archive_file" "lambda_zip" {
    type        = "zip"
    source_dir  = "${path.module}/src"
    output_path = "${path.module}/src/lambda_function_payload.zip"
}

/*
Use this resource to create serverless functions that run code in response to events without provisioning or managing servers.

Using terraform import, import Lambda Functions using the function_name. For example:
% terraform import aws_lambda_function.api_access_dynamodb_function_url api_access_dynamodb_function_url

Argument Reference:
    1. function_name - (Required) Unique name for your Lambda Function.
    2. role - (Required) ARN of the function's execution role. The role provides the function's identity and access to AWS services and resources.

The following arguments are optional:
    description - (Optional) Description of what your Lambda Function does.
    architectures - (Optional) Instruction set architecture for your Lambda function. Valid values are ["x86_64"] and ["arm64"]. Default is ["x86_64"]. Removing this attribute, function's architecture stays the same.
    memory_size - (Optional) Amount of memory in MB your Lambda Function can use at runtime. Valid value between 128 MB to 10,240 MB (10 GB), in 1 MB increments. Defaults to 128.
    timeout - (Optional) Amount of time your Lambda Function has to run in seconds. Defaults to 3. Valid between 1 and 900.
    reserved_concurrent_executions - (Optional) Amount of reserved concurrent executions for this lambda function. A value of 0 disables lambda from being triggered and -1 removes any concurrency limitations. Defaults to Unreserved Concurrency Limits -1.
    region - (Optional) Region where this resource will be managed. Defaults to the Region set in the provider configuration.
    publish - (Optional) Whether to publish creation/change as new Lambda Function Version. Defaults to false.
    code_signing_config_arn - (Optional) ARN of a code-signing configuration to enable code signing for this function.

    package_type - (Optional) Lambda deployment package type. Valid values are Zip and Image. Defaults to Zip.
    runtime - (Optional) Identifier of the function's runtime. Required if package_type is Zip. See Runtimes for valid values.
    handler - (Optional) Function entry point in your code. Required if package_type is Zip.
    filename - (Optional) File path of the function's deployment package within the local filesystem. Required if package_type is Zip. One of filename, image_uri, or s3_bucket must be specified.
    source_code_hash - (Optional) Base64-encoded SHA256 hash of the package file. Used to trigger updates when source code changes.
    source_kms_key_arn - (Optional) ARN of the AWS Key Management Service key used to encrypt the function's .zip deployment package. Conflicts with image_uri.

    image_uri - (Optional) ECR image URI containing the function's deployment package. Conflicts with filename and s3_bucket. One of filename, image_uri, or s3_bucket must be specified.
    
    s3_bucket - (Optional) S3 bucket location containing the function's deployment package. Conflicts with filename and image_uri. One of filename, image_uri, or s3_bucket must be specified.
    s3_key - (Optional) S3 key of an object containing the function's deployment package. Required if s3_bucket is set.
    s3_object_version - (Optional) Object version containing the function's deployment package. Conflicts with filename and image_uri.

    layers - (Optional) List of Lambda Layer Version ARNs (maximum of 5) to attach to your Lambda Function.
    skip_destroy - (Optional) Whether to retain the old version of a previously deployed Lambda Layer. Default is false.

    tags - (Optional) Key-value map of tags for the Lambda function. If configured with a provider default_tags configuration block present, tags with matching keys will overwrite those defined at the provider-level.


vpc_config - (Optional) Configuration block for VPC. See below.
vpc_config Configuration Block
    ipv6_allowed_for_dual_stack - (Optional) Whether to allow outbound IPv6 traffic on VPC functions connected to dual-stack subnets. Default: false.
    security_group_ids - (Required) List of security group IDs associated with the Lambda function.
    subnet_ids - (Required) List of subnet IDs associated with the Lambda function.
    
    replace_security_groups_on_destroy - (Optional) Whether to replace the security groups on the function's VPC configuration prior to destruction. Default is false.
    replacement_security_group_ids - (Optional) List of security group IDs to assign to the function's VPC configuration prior to destruction. Required if replace_security_groups_on_destroy is true.

logging_config - (Optional) Configuration block for advanced logging settings. See below.
logging_config Configuration Block
    application_log_level - (Optional) Detail level of application logs. Valid values: TRACE, DEBUG, INFO, WARN, ERROR, FATAL.
    log_format - (Required) Log format. Valid values: Text, JSON.
    log_group - (Optional) CloudWatch log group where logs are sent.
    system_log_level - (Optional) Detail level of Lambda platform logs. Valid values: DEBUG, INFO, WARN.

dead_letter_config - (Optional) Configuration block for dead letter queue. See below.
dead_letter_config Configuration Block
    target_arn - (Required) ARN of an SNS topic or SQS queue to notify when an invocation fails.

ephemeral_storage - (Optional) Amount of ephemeral storage (/tmp) to allocate for the Lambda Function. See below.
ephemeral_storage Configuration Block
    size - (Required) Amount of ephemeral storage (/tmp) in MB. Valid between 512 MB and 10,240 MB (10 GB).

file_system_config - (Optional) Configuration block for EFS file system. See below.
file_system_config Configuration Block
    arn - (Required) ARN of the Amazon EFS Access Point.
    local_mount_path - (Required) Path where the function can access the file system. Must start with /mnt/.

image_config - (Optional) Container image configuration values. See below.
image_config Configuration Block
    command - (Optional) Parameters to pass to the container image.
    entry_point - (Optional) Entry point to your application.
    working_directory - (Optional) Working directory for the container image.

snap_start - (Optional) Configuration block for snap start settings. See below.
snap_start Configuration Block
    apply_on - (Required) When to apply snap start optimization. Valid value: PublishedVersions.

tracing_config - (Optional) Configuration block for X-Ray tracing. See below.
tracing_config Configuration Block
    mode - (Required) X-Ray tracing mode. Valid values: Active, PassThrough.

environment - (Optional) Configuration block for environment variables. See below.
environment Configuration Block
    variables - (Optional) Map of environment variables available to your Lambda function during execution.
kms_key_arn - (Optional) ARN of the AWS Key Management Service key used to encrypt environment variables. If not provided when environment variables are in use, AWS Lambda uses a default service key. If provided when environment variables are not in use, the AWS Lambda API does not save this configuration.

*/


resource "aws_lambda_function" "api_access_dynamodb_function_url" {
    function_name = "api-access-dynamodb-function-url"
    role          = aws_iam_role.lambda_exec_role.arn


    description = "A server-side rendered web page."
    architectures = ["x86_64"] # x86_64 | arm64
    memory_size = 128 # Amount of memory in MB your Lambda Function can use at runtime. Valid value between 128 MB to 10,240 MB (10 GB), in 1 MB increments. Defaults to 128.
    timeout     = 3  # Amount of time your Lambda Function has to run in seconds. Defaults to 3. Valid between 1 and 900.
    reserved_concurrent_executions = -1 # Amount of reserved concurrent executions for this lambda function. A value of 0 disables lambda from being triggered and -1 removes any concurrency limitations. Defaults to Unreserved Concurrency Limits -1.
    publish = false # Whether to publish creation/change as new Lambda Function Version. Defaults to false.
    code_signing_config_arn = "" # ARN of a code-signing configuration to enable code signing for this function.
    # region      = data.aws_region.current.name # Region where this resource will be managed. Defaults to the Region set in the provider configuration.

    package_type  = "Zip" # Zip | Image
    runtime       = "nodejs22.x" # Required if package_type is Zip.
    handler       = "index.handler" # Required if package_type is Zip.
    filename         = data.archive_file.lambda_zip.output_path # One of filename, image_uri, or s3_bucket must be specified.
    source_code_hash = data.archive_file.lambda_zip.output_base64sha256 # Base64-encoded SHA256 hash of the package file. Used to trigger updates when source code changes.  
    #source_kms_key_arn = "" # ARN of the AWS Key Management Service key used to encrypt the function's .zip deployment package. Conflicts with image_uri.

    #image_uri = "" # (Optional) URI of the container image to use for the function. Required if package_type is Image.
    
    #s3_bucket = "" # (Optional) S3 bucket location containing the function's deployment package. 
    #s3_key    = "" # (Optional) S3 key of an object containing the function's deployment package. Required if s3_bucket is set.
    #s3_object_version = "" # (Optional) Object version containing the function's deployment package

    #layers = [] # List of Lambda Layer Version ARNs (maximum of 5) to attach to your Lambda Function.
    #skip_destroy = false # Whether to retain the old version of a previously deployed Lambda Layer.

    
    environment {
        variables = {
        }
    }

    ephemeral_storage {
        size = 512 # Amount of ephemeral storage (/tmp) in MB. Valid between 512 MB and 10,240 MB (10 GB).
    }

    logging_config {
        # application_log_level = "" # TRACE | DEBUG | INFO | WARN | ERROR | FATAL
        log_format            = "Text" # Text | JSON
        log_group             = "/aws/lambda/api-access-dynamodb-function-url" # CloudWatch log group where logs are sent.
        # system_log_level      = "" # DEBUG | INFO | WARN
    }

    tracing_config {
        mode = "PassThrough" # Active | PassThrough
    }

    tags = {
        Environment = "Study"
        Project     = "Lambda API Access DynamoDB"
    }

    depends_on = [
        aws_iam_role_policy_attachment.lambda_exec_role_attachment, 
        aws_iam_policy.lambda_exec_policy, 
        aws_iam_role.lambda_exec_role, 
        data.archive_file.lambda_zip
    ]
}

/*
Creates a dedicated HTTP(S) endpoint for a Lambda function to enable direct invocation via HTTP requests.
% terraform import aws_lambda_function_url.api_access_dynamodb_function_url api-access-dynamodb-function-url

Argument Reference:
1. function_name - (Required) Name or ARN of the Lambda function.
2. authorization_type - (Required) Type of authentication that the function URL uses. Valid values are AWS_IAM and NONE.

The following arguments are optional:
1. cors - (Optional) Cross-origin resource sharing (CORS) settings for the function URL. See below.
2. invoke_mode - (Optional) How the Lambda function responds to an invocation. Valid values are BUFFERED (default) and RESPONSE_STREAM.
3. qualifier - (Optional) Alias name or $LATEST.
4. region - (Optional) Region where this resource will be managed. Defaults to the Region set in the provider configuration.

CORS
allow_credentials - (Optional) Whether to allow cookies or other credentials in requests to the function URL.
allow_headers - (Optional) HTTP headers that origins can include in requests to the function URL.
allow_methods - (Optional) HTTP methods that are allowed when calling the function URL.
allow_origins - (Optional) Origins that can access the function URL.
expose_headers - (Optional) HTTP headers in your function response that you want to expose to origins that call the function URL.
max_age - (Optional) Maximum amount of time, in seconds, that web browsers can cache results of a preflight request. Maximum value is 86400.

*/
resource "aws_lambda_function_url" "api_access_dynamodb_function_url" {

    function_name = aws_lambda_function.api_access_dynamodb_function_url.function_name
    authorization_type = "NONE" # Allow public (unauthenticated) access  "NONE" | "AWS_IAM" 
    
    # cors {
    #     allow_credentials = true # true | false
    #     allow_headers = ["*"] # [*] | ["header1", "header2"]
    #     allow_methods = ["GET", "POST", "OPTIONS"] # [*] | ["GET", "POST", "PUT", "DELETE", "HEAD", "OPTIONS", "PATCH"]
    #     allow_origins = ["*"] # [*] | ["http://example.com", "https://example.com"]
    #     expose_headers = ["*"] # [*] | ["header1", "header2"]
    #     max_age       = 3600 # in seconds, maximum value is 86400
    # } 

    invoke_mode = "BUFFERED" # BUFFERED | RESPONSE_STREAM
    # qualifier   = "$LATEST" # Alias name or $LATEST
    # region = data.aws_region.current.name # Region where this resource will be managed. Defaults to the Region set in the provider configuration.

    depends_on = [aws_lambda_function.api_access_dynamodb_function_url]
}

/*
Adds a permission to the resource policy associated with the specified Lambda function. 
You use this action to grant invoke permissions to AWS services, accounts, or anonymous users.

You can import Lambda Permissions using the lambda_function_name/permission_statement_id. For example:
terraform import aws_lambda_permission.function_url_allow_public_access api-access-dynamodb-function-url/FunctionURLAllowPublicAccess

*/
resource "aws_lambda_permission" "function_url_allow_public_access" {
  statement_id  = "FunctionURLAllowPublicAccess"
  action        = "lambda:InvokeFunctionUrl"
  function_name = "api-access-dynamodb-function-url"
  principal     = "*"

  function_url_auth_type = "NONE" # Allow public (unauthenticated) access

  depends_on = [aws_lambda_function_url.api_access_dynamodb_function_url]  
}

/*
Adds a permission to the resource policy associated with the specified Lambda function. 
You use this action to grant invoke permissions to AWS services, accounts, or anonymous users.
You can import Lambda Permissions using the lambda_function_name/permission_statement_id. For example:
terraform import aws_lambda_permission.function_url_allow_invoke_action api-access-dynamodb-function-url/FunctionURLAllowInvokeAction
*/
resource "aws_lambda_permission" "function_url_allow_invoke_action" {
  statement_id  = "FunctionURLAllowInvokeAction"
  action        = "lambda:InvokeFunction"
  function_name = "api-access-dynamodb-function-url"
  principal     = "*"

  depends_on = [aws_lambda_function_url.api_access_dynamodb_function_url]

}

output "dynamodb_table_name" {
  description = "DynamoDB table name for storing messages"
  value       = aws_dynamodb_table.messages.name
}

output "function_url" {
    description = "The HTTP(S) endpoint URL for the Lambda function."
    value       = aws_lambda_function_url.api_access_dynamodb_function_url.function_url
}