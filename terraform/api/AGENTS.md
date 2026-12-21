# api

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
Source of the `UpdateVisitorCounter` Lambda (Python 3.10), the site's only backend code.

## Key Files

| File | Description |
|------|-------------|
| `lambda_function.py` | Atomically increments the counter, publishes an SNS alert unless the caller is the owner, returns `{"visits": n}` |

## For AI Agents

### Working In This Directory
- The archive packages only `lambda_function.py`. A second module or a third-party package needs a change to `archive_file` in `../lambda.tf`. `boto3` comes from the Lambda runtime.
- The handler name is `lambda_function.lambda_handler`; renaming the file or function means updating `../lambda.tf`.
- Every request increments the counter, whatever its method. There is no read-only path.
- Keep the DynamoDB `ADD` update: it is atomic, unlike a read followed by a write. The count is attribute `visits` on item `id = "views"`.
- An SNS failure is logged but must not fail the request. A DynamoDB failure returns 500.
- CORS headers come from the Function URL configuration. Do not add them in code, or they will be duplicated.
- The frontend reads `data.visits`; renaming that field breaks `website/assets/js/main.js`.

### Environment Variables

| Variable | Meaning |
|----------|---------|
| `TABLE_NAME` | DynamoDB table; the fallback `VisitorCount` is not the deployed name |
| `TOPIC_ARN` | SNS topic for alerts |
| `MY_IP` | Owner's IP, which suppresses alerts but still counts as a visit |

### Testing Requirements
There are no tests. The boto3 clients are created at import time, so patch `boto3` before importing the module and set a region. Do not test against the live URL: each call changes the real counter and may send an email.

## Dependencies

### Internal
- `../lambda.tf`, `../dynamodb.tf`, `../sns.tf`

### External
- `boto3`

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
