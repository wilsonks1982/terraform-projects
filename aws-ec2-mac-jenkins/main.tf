provider "aws" {
  region  = "us-west-2"      # Change to a supported region!
  profile = "wilson-sam"
}

resource "aws_vpc" "jenkins_vpc" {
  cidr_block           = "11.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true
  tags = {
    Name = "jenkins-mac-vpc"
  }
}

resource "aws_subnet" "jenkins_subnet" {
  vpc_id                  = aws_vpc.jenkins_vpc.id
  cidr_block              = "11.0.1.0/24"
  availability_zone       = "us-west-2a"     # Change to match chosen region
  map_public_ip_on_launch = true
  tags = {
    Name = "jenkins-mac-subnet"
  }
}

resource "aws_security_group" "admin_sg" {

  # Security Group Name
  name   = "wildace-admin-allow-ssh-sg"

  # Description
  description = "Security Group for Admin Access"
  
  # VPC ID
  vpc_id = aws_vpc.jenkins_vpc.id

  # Allow SSH
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # SSH
  }

  # Allow Remote Desktop Protocol (RDP)
  ingress {
    from_port   = 3389
    to_port     = 3389
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # RDP
  }

  # Allow VNC Access
  ingress {
    from_port   = 5900
    to_port     = 5900
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # VNC
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_security_group" "devops_sg" {

  # Security Group Name
  name   = "wildace-devops-allow-jenkins-sg"

  # Description
  description = "Security Group for DevOps Access"

  # VPC ID
  vpc_id = aws_vpc.jenkins_vpc.id
  
  # 8080 for Jenkins
  ingress {
    from_port   = 8080
    to_port     = 8080
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # Jenkins
  }

  # Allow HTTP
  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # HTTP
  }
  # Allow HTTPS
  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # HTTPS
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_ec2_host" "mac_host" {

  # Instance Type
  instance_type      = "mac1.metal"

  # Availability Zone
  availability_zone  = "us-west-2a"         
  
  # Auto Placement - on or off
  auto_placement     = "off"

  # Host Recovery - on or off
  host_recovery     = "off"

  # Host Maintenance - on or off
 # host_maintenance  = "on"

  # Quantity of Dedicated Hosts to allocate
 # quantity           = 1

  tags = {
    Name = "mac1-dedicated-host"
  }
}


resource "aws_eip" "jenkins_eip" {

  tags = {
    Name = "elasticIp-jenkins-mac-server"
  }
}


resource "aws_instance" "jenkins_mac" {

  # Host ID
  host_id                      = aws_ec2_host.mac_host.id

  # AMI for macOS in us-west-2
  ami                         = "ami-0e0b0bfc53274e371"
  
  # Instance Type
  instance_type               = "mac1.metal"

  # Subnet ID
  subnet_id                   = aws_subnet.jenkins_subnet.id

  # Availability Zone
  availability_zone           = aws_ec2_host.mac_host.availability_zone

  # Security Groups
  # security_groups             = [aws_security_group.admin_sg.name, aws_security_group.devops_sg.name]

  # VPC security group IDs
  vpc_security_group_ids      = [aws_security_group.admin_sg.id, aws_security_group.devops_sg.id]

  # Key Pair Name
  key_name                    = "jenkins-mac-key"  # Change to your key pair name

  root_block_device {
    # Volume size in GB
    volume_size = 300

    # Volume type  
    volume_type = "gp3"

    # Delete on termination
    delete_on_termination = false

    # IOPS for gp3
    iops = 3000
  }

  # Associate Elastic IP
  associate_public_ip_address = true

  # Ensure EIP is created before associating
  depends_on                  = [ aws_eip.jenkins_eip ]

  # Use local-exec to associate the EIP after instance creation
  provisioner "local-exec" {
    command = "aws ec2 associate-address --instance-id ${self.id} --allocation-id ${aws_eip.jenkins_eip.id} --region us-west-2"
  } 

  # Replace instance if user_data changes
  # user_data_replace_on_change = false

  # User Data Script from a file
  user_data = file("./user-data/ansible-playbook.sh")

  tags = {
    Name = "jenkins-mac-server"
  }
}


# resource "aws_key_pair" "jenkins_key" {
#   key_name   = "aws-wildace-us-west-key"
#   public_key = file("~/.ssh/aws-wildace-us-west-key.pem")
# }

# output "jenkins_mac_public_ip" {
#   value       = aws_instance.jenkins_mac.public_ip
#   description = "Public IP of Jenkins Mac EC2 instance"
# }

# output "jenkins_mac_ssh" {
#   value       = "ssh -i ~/.ssh/aws-wildace-key.pem ec2-user@${aws_instance.jenkins_mac.public_ip}"
#   description = "SSH command to access Jenkins Mac EC2"
# }

# output "jenkins_url" {
#   value       = "http://${aws_instance.jenkins_mac.public_ip}:8080"
#   description = "Jenkins URL"
# }