# terraform

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
A single flat root module that defines all AWS infrastructure: site hosting, DNS and TLS, the visitor counter backend, and the GitHub Actions deploy role. Files are split by AWS service.

## Key Files

| File | Description |
|------|-------------|
| `main.tf` | Provider constraint, S3 backend with native lockfile, default provider (`eu-west-3`) and `us_east_1` alias |
| `variables.tf` | Bucket name, domain list, alert email, and `my_ip` (sensitive, no default) |
| `outputs.tf` | CloudFront domain and ID, deploy role ARN, name servers, Lambda URL |
| `s3.tf` | Private site bucket and its public access block |
| `cloudfront.tf` | Origin Access Control, distribution, and the bucket policy that admits only this distribution |
| `acm.tf` | DNS-validated certificate, created in `us-east-1` |
| `route53.tf` | Hosted zone, certificate validation records, A/AAAA aliases for each domain |
| `lambda.tf` | Lambda role and permissions, zip packaging, function, public Function URL with CORS |
| `dynamodb.tf` | `portfolio-visitor-counter` table (on-demand billing, string key `id`) |
| `sns.tf` | Visitor alert topic and email subscription |
| `github_oidc.tf` | GitHub OIDC provider, `GitHubActionsDeployRole`, and its policy |
| `apigateway.tf` | Empty; the API is a Lambda Function URL, not API Gateway |
| `lambda_function.zip` | Build output of `data.archive_file.lambda_zip`, tracked in git |
| `.terraform.lock.hcl` | Provider lock file for `aws`, `archive`, and `tls` |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `api/` | Lambda source code (see `api/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- State is remote and describes live production. Never run `apply`, `destroy`, `import`, or `state` commands unless the user asks for it.
- `my_ip` comes from the gitignored `terraform.tfvars`. Do not commit that file or print its value.
- CloudFront certificates must stay in `us-east-1` through `provider = aws.us_east_1`.
- `var.domain_name` is positional: `[0]` is the apex and hosted zone name, `[1]` is the `www` name. ACM uses only these two, so a third entry would get an alias and DNS records but no certificate coverage.
- Do not edit `lambda_function.zip`. Terraform rebuilds it from `api/lambda_function.py` during plan or apply.
- Lambda permissions are declared twice from one policy document: inline (`lambda_policy_attach`, the one in effect) and as the managed policy `visitor_counter_policy`, which is attached to nothing.
- Replacing the Lambda Function URL resource changes the URL hardcoded in `website/assets/js/site.js`.

### Testing Requirements
Run from the repository root:

```bash
terraform -chdir=terraform init       # needs AWS access to the state bucket
terraform -chdir=terraform validate
terraform -chdir=terraform fmt -check
terraform -chdir=terraform plan       # review before any apply
```

To validate without credentials, use `init -backend=false`. As of 2026-12-21, `fmt -check` already reports `dynamodb.tf`, `lambda.tf`, and `outputs.tf`; keep unrelated reformatting out of functional changes.

### Common Patterns
- IAM policies are `aws_iam_policy_document` data sources, not inline JSON.
- Refer to resources by attribute instead of repeating names or ARNs.

## Dependencies

### Internal
- `api/lambda_function.py` - packaged into the Lambda
- `.github/workflows/front-end-cicd.yml` - uses the bucket, distribution, and deploy role

### External
- `hashicorp/aws` ~> 6.0
- `hashicorp/archive` and `hashicorp/tls`, which are pinned only by the lock file, not in `required_providers`

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
