---
title: "How to Apply SSL for HTTPS on a WebApp Hosted in AWS S3 Bucket"
description: "Enable HTTPS for your S3-hosted web application using Route 53, Certificate Manager, and CloudFront Distribution."
date: 2022-12-13
tags: ["AWS", "S3", "SSL", "CloudFront", "Route 53"]
mediumUrl: "https://jonathans199.medium.com/how-to-apply-ssl-for-https-on-a-webapp-hosted-in-aws-s3-bucket-3ef53565e51e"
image: "/img/writings/ssl-s3/01-overview-diagram.jpeg"
---

Have you ever hosted your web app on AWS S3 and noticed that it only serves over HTTP instead of HTTPS? This guide walks you through the full setup using Route 53, AWS Certificate Manager, and CloudFront to get that padlock in the address bar.

![Overview diagram](/img/writings/ssl-s3/01-overview-diagram.jpeg)

## Steps Overview

1. Register domain name using Route 53 (or point your nameservers to AWS)
2. Generate SSL certificate for your domain via AWS Certificate Manager
3. Create S3 bucket with **same name as your domain** (e.g. codewithdad.com)
4. Create CloudFront Distribution pointing to your S3 bucket using the HTTP link
5. Create an A record in Route 53 pointing to your CloudFront Distribution

## Step 1: Register Domain with Route 53

![Search for Route 53](/img/writings/ssl-s3/02-route53-search.png)

![Create hosted zone](/img/writings/ssl-s3/03-hosted-zone.png)

![Check domain availability](/img/writings/ssl-s3/04-domain-register.png)

![Domain nameservers pointing to Google](/img/writings/ssl-s3/05-domain-nameservers.png)

![Add AWS nameservers](/img/writings/ssl-s3/06-aws-nameservers.png)

- Access the Route 53 service in AWS
- Create a Hosted Zone named after your domain
- Either register the domain directly through Route 53, or point your existing domain's nameservers to the ones AWS provides

## Step 2: Generate SSL Certificate via Certificate Manager

![Certificate Manager - click Request](/img/writings/ssl-s3/07-cert-request.png)

![Certificate - click Next](/img/writings/ssl-s3/08-cert-next.png)

![Type domain name](/img/writings/ssl-s3/09-cert-domain.png)

- Navigate to AWS Certificate Manager
- Click "Request a certificate" and select "Request a public certificate"
- Enter your domain name and use the default validation settings
- **Note:** Processing can take approximately one hour — grab a coffee

## Step 3: Create S3 Bucket

**Critical:** The bucket name must match your desired domain exactly (e.g. `codewithdad.com`).

![S3 - Create Bucket](/img/writings/ssl-s3/10-s3-create.png)

![Name bucket same as domain](/img/writings/ssl-s3/11-s3-name.png)

![Uncheck Block Public Access](/img/writings/ssl-s3/12-s3-public-access.png)

![Click Create Bucket](/img/writings/ssl-s3/13-s3-create-button.png)

- Navigate to S3 and create a new bucket using your domain name
- Uncheck "Block all public access" and acknowledge the warning
- After creation, go to bucket **Properties** and enable **Static Website Hosting**
- Set `index.html` as the default for both the Index and Error document fields

![Select Properties](/img/writings/ssl-s3/14-s3-properties.png)

![Static Website Hosting - Edit](/img/writings/ssl-s3/15-static-hosting-edit.png)

![Set index.html for both fields](/img/writings/ssl-s3/16-static-hosting-index.png)

Apply this bucket policy to allow public read access (go to **Permissions → Bucket Policy**):

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name-here/*"
        }
    ]
}
```

![Bucket Policy - Edit under Permissions](/img/writings/ssl-s3/17-bucket-policy-edit.png)

![Bucket policy JSON](/img/writings/ssl-s3/18-bucket-policy.png)

- Upload your website content. **For React apps: upload the contents of the BUILD folder, not the folder itself**

![Build folder contents](/img/writings/ssl-s3/19-build-folder.png)

![S3 bucket URL at bottom](/img/writings/ssl-s3/20-s3-url.png)

![Web app showing on S3 link](/img/writings/ssl-s3/21-s3-webapp.png)

- Test by visiting the S3-provided static website URL to confirm everything loads

## Step 4: Create CloudFront Distribution

![CloudFront - Create Distribution](/img/writings/ssl-s3/22-cloudfront-create.png)

**Important warning:** When entering the Origin Domain, **paste the HTTP link directly from your S3 static website endpoint — do NOT select the bucket from the dropdown**. The dropdown option uses a different URL format that breaks routing.

![Paste S3 URL as origin (NOT dropdown)](/img/writings/ssl-s3/23-cloudfront-origin.png)

- Create a new CloudFront Distribution
- Paste your S3 bucket's static website URL as the Origin Domain (strip the `http://` prefix)
- Under Viewer Protocol Policy, select **"Redirect HTTP to HTTPS"**
- For Allowed HTTP Methods, select: GET, HEAD, OPTIONS, PUT, POST, PATCH, DELETE
- Under Alternate Domain Names (CNAMEs), add your domain — **this is not optional**
- Select your SSL certificate from the dropdown (the one you created in Step 2)
- Complete and create the distribution (it can take 10–20 minutes to deploy globally)

![Redirect HTTP to HTTPS + methods](/img/writings/ssl-s3/24-cloudfront-https.png)

![Add CNAME - NOT OPTIONAL](/img/writings/ssl-s3/25-cloudfront-cname.png)

![Click Create Distribution](/img/writings/ssl-s3/26-cloudfront-create-btn.png)

![Distribution Domain Name](/img/writings/ssl-s3/27-cloudfront-domain.png)

Once deployed, copy the **Distribution Domain Name** and open it in a browser to confirm your content loads over HTTPS.

## Step 5: Create an A Record in Route 53

![Route 53 - Create Hosting Zone](/img/writings/ssl-s3/28-route53-zone.png)

- Return to Route 53 and select your hosted zone
- Click "Create record"
- Set the record type to **A**
- Enable the **Alias** toggle
- For the route traffic target, select **"Alias to CloudFront distribution"**
- Select your CloudFront distribution from the list
- Save the record

![Define Simple Record - A type alias to CloudFront](/img/writings/ssl-s3/29-route53-record.png)

## Result

![Final result - HTTPS lock icon](/img/writings/ssl-s3/30-https-result.png)

Give DNS a few minutes to propagate, then visit your domain. You should see the padlock icon confirming HTTPS is active. Your S3-hosted web app is now served securely over the internet.
