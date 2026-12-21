# js

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
Browser scripts, loaded with plain `<script>` tags at the end of each page. There are no modules and no bundler.

## Key Files

| File | Description |
|------|-------------|
| `main.js` | Template behavior (breakpoints, sidebar, scroll effects, spotlights) followed by the site's visitor counter |
| `util.js` | Template jQuery helpers: `navList`, `panel`, `placeholder`, `prioritize` |
| `jquery.min.js` | jQuery 3.6.0 |
| `jquery.scrollex.min.js` | Scroll enter/leave events, 0.2.1 |
| `jquery.scrolly.min.js` | Smooth scrolling for `.scrolly` links |
| `browser.min.js` | Browser detection, 1.0.1 |
| `breakpoints.min.js` | JavaScript breakpoint queries, 1.0 |

## For AI Agents

### Working In This Directory
- Do not edit the `*.min.js` files. Site code belongs at the end of `main.js`, outside the template's jQuery wrapper.
- The counter calls the Lambda URL hardcoded as `apiUrl`. It must match the Terraform output `lambda_api_url`.
- **Known issue:** only `index.html` has a `.counter-number` element, but every page loads `main.js`. Other pages still send the request, which counts a visit, and then throw because `counterElement` is null. Any change to the counter should handle the missing element.
- The scroll offset in `main.js` allows for the top bar: `#sidebar` at medium and large widths, `#mobile-nav` on small screens.
- `breakpoints({...})` in `main.js` repeats the CSS breakpoints; keep the two consistent.

### Testing Requirements
There are no tests or linter. Serve the site on port 3000 (see `website/AGENTS.md`), then check the console, sidebar highlighting, smooth scrolling, and the counter text.

## Dependencies

### Internal
- `terraform/api/lambda_function.py` - returns `{"visits": n}`

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
