terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.92"
    }
  }
  required_version = ">= 1.5.7"
}

provider "aws" {
  region = "ap-south-1"
  profile = "wilson-admin"
}

data "aws_ami" "ubuntu" {
  most_recent = true

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }

  owners = ["099720109477"] # Canonical

}




resource "aws_instance" "web_server" {
  ami           = data.aws_ami.ubuntu.id
  instance_type = "t2.micro"
  key_name      = "aws-one-terraform-ec2-key" # Replace with your key pair name
  associate_public_ip_address = true
  subnet_id     = module.vpc.public_subnets[0]


  # Install Apache automatically
  user_data = <<-EOF
    #!/bin/bash
    sudo apt-get update -y
    sudo apt-get install apache2 -y
    sudo systemctl start apache2
    sudo systemctl enable apache2
  EOF

  # Security group allowing HTTP, SSH
  vpc_security_group_ids = [aws_security_group.web.id, aws_security_group.ssh.id]

  tags = {
    Name = "icse-question-bank-web-server"
  }

provisioner "remote-exec" {
  inline = [
    "rm -rf /tmp/ICSE-QBANK-FILES",
    "mkdir -p /tmp/ICSE-QBANK-FILES"
  ]
  connection {
    type        = "ssh"
    host        = self.public_ip
    user        = "ubuntu"
    private_key = file("~/.ssh/aws-one-terraform-ec2-key.pem")
  }
}

  # Provisioner to upload directory
  provisioner "file" {
    source      = "./website"
    destination = "/tmp/ICSE-QBANK-FILES"

    connection {
      type        = "ssh"
      host        = self.public_ip
      user        = "ubuntu"           
      private_key = file("~/.ssh/aws-one-terraform-ec2-key.pem") # Path to your private key
    }

  }


  # Move files to webroot using remote-exec
  provisioner "remote-exec" {
    inline = [
      "until systemctl is-active --quiet apache2; do sleep 2; done",
      "sudo mv /tmp/ICSE-QBANK-FILES/website/* /var/www/html/",
      "sudo chown -R www-data:www-data /var/www/html/"
    ]

    connection {
      type        = "ssh"
      host        = self.public_ip
      user        = "ubuntu"
      private_key = file("~/.ssh/aws-one-terraform-ec2-key.pem")
    }
  }
}


resource "aws_security_group" "web" {
  name        = "allow_http"
  description = "Allow HTTP inbound traffic"
  vpc_id      = module.vpc.vpc_id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
    }
    egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    }
    tags = {
    Name = "allow_http"
    }
}

resource "aws_security_group" "ssh" {
  name        = "allow_ssh"
  description = "Allow SSH inbound traffic"
  vpc_id      = module.vpc.vpc_id

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
  tags = {
    Name = "allow_ssh"
  }
}

module "vpc"  {
  source  = "terraform-aws-modules/vpc/aws"
  version = "4.0.2"

  name = "my-ap-south-vpc"
  cidr = "10.0.0.0/16"
  azs            = ["ap-south-1a", "ap-south-1b", "ap-south-1c"]
  public_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]

  enable_dns_hostnames = true
  enable_dns_support   = true
  
  tags = {
    Terraform   = "true"
    Environment = "development"
  }
}


output "instance_public_ip" {
  value = aws_instance.web_server.public_ip
}

output "instance_public_dns" {
  value = aws_instance.web_server.public_dns
}