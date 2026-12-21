# aws-cloud-resume

**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
Personal portfolio site (https://hubert-dziedzic.pl) and the AWS infrastructure behind it. A static HTML site is served from a private S3 bucket through CloudFront; a Python Lambda behind a Function URL counts visits in DynamoDB and sends an SNS email for each visit not from the owner's IP. Terraform defines the infrastructure; GitHub Actions deploys the site.

## Key Files

| File | Description |
|------|-------------|
| `Readme.md` | Public project overview and architecture description |
| `.gitignore` | Ignores Terraform state, `.terraform/`, and `*.tfvars`, among others |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `.github/` | GitHub Actions deploy workflow (see `.github/AGENTS.md`) |
| `terraform/` | All AWS infrastructure and the Lambda source (see `terraform/AGENTS.md`) |
| `website/` | Static site, deployed to S3 as is (see `website/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- **Pushing `website/**` to `main` deploys to production.** There is no staging environment and no test gate.
- **Terraform is applied by hand.** The workflow only syncs the site and invalidates the cache, although `Readme.md` says infrastructure updates are automated too.
- There is no package manager, bundler, or build step. Do not add one for a small change.
- The owner's CV, kept outside the repository, is the source of truth for the site's content. Do not add roles, skills, or numbers without checking them with the owner.
- Most existing files use CRLF line endings. Preserve them so diffs stay readable.

### Values Duplicated Across Files
Nothing links these copies, so change them together:

| Value | Locations |
|-------|-----------|
| S3 bucket name | `terraform/variables.tf`, `.github/workflows/front-end-cicd.yml` |
| Deploy role name | `terraform/github_oidc.tf`, `.github/workflows/front-end-cicd.yml` (full ARN) |
| Lambda Function URL | Terraform output `lambda_api_url`, `website/assets/js/site.js` |
| Site domains | `terraform/variables.tf`, CORS `allow_origins` in `terraform/lambda.tf` |
| CloudFront distribution ID | Terraform output `cloudfront_distribution_id`, GitHub secret `CLOUDFRONT_DISTRIBUTION_ID` |

### Testing Requirements
There are no automated tests. See `terraform/AGENTS.md` and `website/AGENTS.md` for the manual checks.

## Dependencies

### External
- AWS: S3, CloudFront, Route 53, ACM, Lambda, DynamoDB, SNS, IAM
- Terraform >= 1.10
- GitHub Actions with OIDC authentication to AWS
- National Park font (SIL OFL 1.1), self-hosted in `website/assets/fonts/`

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
