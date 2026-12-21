# hubert-dziedzic.pl

My portfolio site and the AWS infrastructure it runs on. The site is static HTML, served from a private S3 bucket through CloudFront. A Lambda function counts the visits. Terraform defines the AWS infrastructure, and GitHub Actions publishes the site.

**Live site:** https://hubert-dziedzic.pl

![Home page with a metro map that shows how the site is deployed, served, and counted](docs/screenshot.png)

## How it works

```mermaid
flowchart LR
    dev([git push to main]) --> gha[GitHub Actions]
    visitor([Visitor])
    subgraph aws [AWS, built with Terraform]
        r53[Route 53]
        cf[CloudFront + ACM certificate]
        s3[(Private S3 bucket)]
        fn[Lambda]
        db[(DynamoDB)]
        sns[SNS]
    end
    gha -- "sync files" --> s3
    gha -- "clear cache" --> cf
    visitor -. "DNS" .-> r53
    visitor -- "HTTPS" --> cf --> s3
    visitor -- "page script" --> fn --> db
    fn --> sns -- "email" --> owner([Me])
```

**When I change the site.** A push to `main` that touches `website/` starts the [workflow](.github/workflows/front-end-cicd.yml). It syncs the files to S3 and clears the CloudFront cache.

**When someone opens it.** Route 53 points the domain at CloudFront, which redirects HTTP to HTTPS and serves the files from S3.

**When a visit is counted.** The page calls a Lambda Function URL. The function adds one to a counter in DynamoDB and returns the new number, which appears in the footer. SNS sends me an email if the visit did not come from my own address.

## Details worth a look

| Topic | How it is done | Code |
|-------|----------------|------|
| No AWS keys in GitHub | The workflow gets temporary credentials through OIDC. Its role can only sync this bucket and clear this distribution's cache. | [`github_oidc.tf`](terraform/github_oidc.tf) |
| Private bucket | Public access is blocked. The bucket policy lets in only this CloudFront distribution, through Origin Access Control. | [`cloudfront.tf`](terraform/cloudfront.tf), [`s3.tf`](terraform/s3.tf) |
| Counting visits | One atomic `ADD` in DynamoDB, so simultaneous visits are not lost. | [`lambda_function.py`](terraform/api/lambda_function.py) |
| Fresh pages after a deploy | Browsers check for a new version on every visit, while CloudFront keeps files for an hour or until the next deploy. | [`front-end-cicd.yml`](.github/workflows/front-end-cicd.yml) |
| Terraform state | Kept in S3 with a lock file, so two runs cannot overwrite each other. | [`main.tf`](terraform/main.tf) |
| No frameworks | One HTML file per page, one stylesheet, and one script. There is no build step. | [`website/`](website) |

## Repository

```text
.github/workflows/   publishes the site
terraform/           AWS infrastructure
terraform/api/       Lambda function (Python)
website/             the site, published as is
```

## Run the site locally

```bash
python3 -m http.server 3000 --directory website
```

Open http://localhost:3000. Use port 3000: on any other port the browser blocks the counter's answer, so the number stays hidden. Each page view counts as a real visit, email included.

## Change the infrastructure

GitHub Actions publishes only the site. I apply Terraform by hand, with version 1.10 or newer and AWS credentials set up:

```bash
cd terraform
terraform init
terraform plan -var="my_ip=<your IP>"
terraform apply -var="my_ip=<your IP>"
```

### Run your own copy

1. Create an S3 bucket for the Terraform state and set its name in `main.tf`.
2. Set your own bucket, domain, and email in `variables.tf`, your repository in `github_oidc.tf`, and your addresses in the CORS list in `lambda.tf`.
3. Run `terraform apply`. It creates a new Route 53 zone. Point your domain at the name servers from the `route53_name_servers` output. CloudFront needs the validated certificate, so the first run may fail; run it again once the domain has switched over.
4. Confirm the SNS subscription from the email you receive.
5. Put your bucket name and role ARN in the workflow, and save the `cloudfront_distribution_id` output as the `CLOUDFRONT_DISTRIBUTION_ID` secret in GitHub.
6. In `website/`, replace the content with your own, the Lambda URL in `assets/js/site.js` with the `lambda_api_url` output, and the contact form address in `index.html`.
7. Push to `main`.

## Credits

The font is [National Park](https://github.com/benhoepner/National-Park), under the [SIL Open Font License](website/assets/fonts/national-park-LICENSE.txt).
