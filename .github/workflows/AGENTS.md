# workflows

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
Continuous deployment of the static site to S3 and CloudFront.

## Key Files

| File | Description |
|------|-------------|
| `front-end-cicd.yml` | On a push to `main` that touches `website/**`: assume the AWS role via OIDC, sync `website/` to S3, invalidate `/*` in CloudFront |

## For AI Agents

### Working In This Directory
- `aws s3 sync ./website ... --delete` excludes only `AGENTS.md` files. Every other file under `website/` becomes publicly reachable, and files removed from the repo are removed from the bucket.
- Files are uploaded with `Cache-Control: public, max-age=0, s-maxage=3600, must-revalidate`: browsers revalidate on every visit, and CloudFront keeps files for an hour or until the invalidation. Without it, returning visitors can get new HTML with an old stylesheet.
- Changing only this workflow does not trigger it: the path filter covers `website/**`, and there is no `workflow_dispatch`.
- Authentication is keyless. `id-token: write` is required; do not add static AWS keys.
- The role can only list the bucket, get/put/delete its objects, and create invalidations. A step that needs more also needs a policy change in `terraform/github_oidc.tf`, applied first.

### Testing Requirements
Preview a sync with `aws s3 sync ./website s3://<bucket>/ --delete --exclude "*AGENTS.md" --dryrun` (needs AWS credentials). After a deploy, check the Actions run and the live site.

## Dependencies

### Internal
- `terraform/github_oidc.tf` - OIDC provider, trust policy, and deploy permissions
- `terraform/s3.tf`, `terraform/cloudfront.tf` - deployment targets
- `website/` - deployed content

### External
- `actions/checkout@v7`, `aws-actions/configure-aws-credentials@v6`
- Repository secret `CLOUDFRONT_DISTRIBUTION_ID`

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
