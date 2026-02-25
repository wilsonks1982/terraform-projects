variable "bucket_name" {
  description = "Unique name for the S3 bucket"
  type        = string
  default     = "andarbahar-billboard-demo-app"
}

variable "website_dir" {
  description = "Path to your website content directory"
  type        = string
  default     = "website" # <-- Just the directory name, not interpolated
}

locals {
  website_path = "${path.module}/${var.website_dir}"
  website_files = fileset(local.website_path, "**/*")
}

resource "aws_s3_bucket" "static_site_bucket" {
  bucket = var.bucket_name

  tags = {
    Name = "StaticWebsiteBucket"
  }
}

resource "aws_s3_bucket_website_configuration" "static_site_bucket_config" {
  bucket = aws_s3_bucket.static_site_bucket.id

  index_document {
    suffix = "index.html"
  }

}

resource "aws_s3_bucket_public_access_block" "public_access" {
  bucket = aws_s3_bucket.static_site_bucket.id

  block_public_acls   = false
  block_public_policy = false
  ignore_public_acls  = false
  restrict_public_buckets = false
}

resource "null_resource" "wait_for_public_access" {
  provisioner "local-exec" {
    command = "sleep 10"
  }
  depends_on = [aws_s3_bucket_public_access_block.public_access]
}

resource "aws_s3_bucket_policy" "bucket_policy" {
  bucket = aws_s3_bucket.static_site_bucket.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect    = "Allow"
        Principal = "*"
        Action    = [
          "s3:GetObject"
        ]
        Resource  = "${aws_s3_bucket.static_site_bucket.arn}/*"
      }
    ]
  })

  depends_on = [ null_resource.wait_for_public_access ]
}


resource "aws_s3_object" "website_files" {
  for_each = { for file in local.website_files : file => file }

  bucket       = aws_s3_bucket.static_site_bucket.bucket
  key          = each.value
  source       = "${local.website_path}/${each.value}"
  content_type = lookup(
    {
      html = "text/html"
      css  = "text/css"
      js   = "application/javascript"
      png  = "image/png"
      jpg  = "image/jpeg"
      jpeg = "image/jpeg"
      svg  = "image/svg+xml"
      ico  = "image/x-icon"
      json = "application/json"
    },
    element(split(".", each.value), length(split(".", each.value)) - 1),
    "application/octet-stream"
  )

  depends_on = [ aws_s3_bucket_policy.bucket_policy ]
}


output "website_url" {
  value = aws_s3_bucket_website_configuration.static_site_bucket_config.website_endpoint

  description = "URL of the static website hosted on S3"

} 