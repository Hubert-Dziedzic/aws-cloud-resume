# js

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
`site.js` is a plain script loaded at the end of every page. There are no modules, libraries, or bundler.

## For AI Agents

### Working In This Directory
- It marks the current section in the header, runs the trains on the hero map, positions the years diagram, and shows the visit count. The first three do nothing on pages without those elements.
- `API_URL` must match the Terraform output `lambda_api_url`. Every page load calls it and counts as a visit.
- The `.views` element in the footer stays hidden unless the API returns a number.
- Animations must not run when the visitor prefers reduced motion.

## Dependencies

### Internal
- `terraform/api/lambda_function.py` - returns `{"visits": n}`

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
