---
title: "How to Apply SSL for HTTPS to Node Express API in AWS EC2"
description: "Secure your Node Express API on AWS EC2 with HTTPS using an Application Load Balancer, Route 53, and Certificate Manager."
date: 2022-09-19
tags: ["AWS", "EC2", "SSL", "Node.js", "Load Balancer"]
mediumUrl: "https://jonathans199.medium.com/how-to-apply-ssl-for-https-to-node-express-api-in-aws-ec2-instance-acd43dcbfd4"
image: "/img/writings/ssl-ec2-alb/01-diagram.jpeg"
---

You've deployed your Node Express API to an AWS EC2 instance and it's accessible over HTTP. Now you need HTTPS. This guide walks through adding SSL using an Application Load Balancer, Route 53, and AWS Certificate Manager.

![Architecture diagram](/img/writings/ssl-ec2-alb/01-diagram.jpeg)

**Pre-requisites:** You should already have a Node Express API running on an EC2 instance. If you don't, check out my guide on [deploying a Node API to EC2 Ubuntu](/blog/deploy-node-express-api-aws-ec2-ubuntu) first.

## Step 1: Register Domain Name Using Route 53

![Click Register domain](/img/writings/ssl-ec2-alb/02-register-domain.png)

- Navigate to the Route 53 service in AWS
- Click "Register domain"
- Search for an available domain (e.g., `mydomainjs.com`)
- Complete the purchase process
- **Wait for domain registration to finalize before moving on** — this can take a few minutes to an hour

![Search for available domain](/img/writings/ssl-ec2-alb/03-domain-search.png)

## Step 2: Generate SSL Certificate from Certificate Manager

![Request public certificate](/img/writings/ssl-ec2-alb/04-cert-request.png)

- Open AWS Certificate Manager
- Click "Request a certificate" → "Request a public certificate"
- Add domain variations to cover all cases:

```
yourdomain.com
*.yourdomain.com
www.yourdomain.com
```

![Add domain name variations](/img/writings/ssl-ec2-alb/05-cert-domains.png)

- Submit the request
- **Note:** Certificate generation typically takes around 30 minutes

## Step 3: Create Application Load Balancer (ALB)

### Initial Setup

![Click on Load Balancers](/img/writings/ssl-ec2-alb/06-load-balancers.png)

![Select ALB type](/img/writings/ssl-ec2-alb/07-alb-select.png)

![Create Load Balancer](/img/writings/ssl-ec2-alb/08-alb-create.png)

- Navigate to EC2 → Load Balancers
- Click "Create Load Balancer" and select **Application Load Balancer**

![ALB name and defaults](/img/writings/ssl-ec2-alb/09-alb-name.png)

- Assign a descriptive name
- Keep default settings

![Network mapping - select 2 zones](/img/writings/ssl-ec2-alb/10-network-mapping.png)

- Under Network Mapping, select **at least 2 availability zones**

### Target Group Configuration

![Target group HTTP port](/img/writings/ssl-ec2-alb/11-target-group-port.png)

![Target group defaults](/img/writings/ssl-ec2-alb/12-target-defaults.png)

- Create a new target group using **HTTP** protocol
- Specify the port your Node API listens on (e.g., `5001`)

![Select EC2 instance as target](/img/writings/ssl-ec2-alb/13-ec2-target.png)

- Select the EC2 instance running your API
- Click "Include as Pending below"
- Finish creating the target group

### Complete ALB Setup

![Select TG and SSL cert](/img/writings/ssl-ec2-alb/14-select-tg-cert.png)

- Return to the ALB creation form
- Refresh the target group dropdown and select your newly created group
- Under Listeners, add HTTPS (443) and attach your SSL certificate

![Click Create Load Balancer](/img/writings/ssl-ec2-alb/15-create-alb.png)

- Click "Create Load Balancer"

### Security Group Configuration

![Edit Security Groups](/img/writings/ssl-ec2-alb/16-edit-sg.png)

![Select same SG as EC2](/img/writings/ssl-ec2-alb/17-select-sg.png)

- After the ALB is created, click "Edit Security Groups"
- Select the **same security group** you configured for your EC2 instance
- This ensures the ALB and EC2 instance share the same port access rules

## Step 4: Configure Route 53 to Route Traffic to ALB

![Route 53 domain](/img/writings/ssl-ec2-alb/18-route53-domain.png)

- Select your registered domain in Route 53
- Click "Create Record" → choose "Simple Routing" → "Define Simple Record"
- Configure the A record:
  - Record type: **A**
  - Route traffic to: **Application and Classic Load Balancer**
  - Region: **same region as your EC2 and ALB**
  - Select your ALB from the dropdown
- Create an **AAAA record** with the same settings for IPv6 support

![Route 53 A and AAAA records](/img/writings/ssl-ec2-alb/19-route53-records.png)

## Result

![Final result - domain with HTTPS](/img/writings/ssl-ec2-alb/20-result.png)

Your domain now routes traffic through the Application Load Balancer to your EC2 instance over HTTPS. The ALB handles SSL termination, so your Express API continues running on HTTP internally — no changes needed to your Node code.
